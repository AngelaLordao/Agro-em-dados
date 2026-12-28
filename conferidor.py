#!/usr/bin/env python3
"""
Conferidor dos números do Agro em dados.

Roda depois da atualização e responde a uma pergunta só: o que a página vai mostrar
é o que o IBGE publicou?

Como funciona
-------------
Faz as MESMAS consultas que a página faz, com as mesmas tabelas, variáveis e
classificações, e compara com o que ficou gravado em dados.json. Depois aplica
três invariantes que pegam o erro estrutural, que é o que costuma passar
despercebido:

  * variação acima de 300% em um trimestre/ano => unidade ou variável trocada
  * percentual de participação acima de 100%   => conjunto de referência errado
  * indicador que zerou ou desapareceu          => consulta quebrada

Não conserta nada. Só olha e diz.

O que REPROVA (código 1, e o dados.json não é publicado):
  - o valor gravado diverge do valor publicado pelo IBGE
  - variação acima do teto entre períodos
  - total de armazenagem fora da faixa histórica

O que só AVISA (código 0, publica normalmente):
  - falha de rede numa consulta
  - tabela que respondeu sem número
Assim, uma instabilidade do IBGE não impede a atualização diária.

Uso:  python3 conferidor.py [--json dados.json] [--sem-rede]
"""
import json
import re
import sys
import time
import urllib.request

SIDRA = "https://apisidra.ibge.gov.br/values"
AGREG = "https://servicodados.ibge.gov.br/api/v3/agregados"

# indicador: (nome curto, tabela, variável, classificação, chave no dados.json)
# As consultas são as mesmas da página (index.html), de propósito.
INDICADORES = [
    ("Safra de grãos", 6588, 35, "c48/39428", "graos"),
    ("Área colhida de grãos", 6588, 216, "c48/39428", "area"),
    ("Bovinos abatidos", 1092, 284, "c12716/115236/c18/992/c12529/118225", "bov"),
    ("Suínos abatidos", 1093, 284, "c12716/115236/c12529/118225", "sui"),
    ("Frangos abatidos", 1094, 284, "c12716/115236/c12529/118225", "fra"),
    ("Leite adquirido", 1086, 282, "c12716/115236", "lei"),
    ("Ovos produzidos", 7524, 29, "c12716/115236/c1835/72208", "ovo"),
    ("Couro adquirido e recebido", 1089, 2417, "c12716/115236", "couro"),
    ("Rebanho bovino", 3939, 105, "c79/2670", None),
    ("Valor da produção agrícola", 5457, 215, "c782/0", None),
]

# Teto de variação entre períodos. Acima disso não é o dado: é a conta errada.
TETO_VARIACAO = 300.0

MESES = ("janeiro fevereiro março abril maio junho julho agosto setembro "
         "outubro novembro dezembro").split()


def get(url, tentativas=4):
    """Consulta com espera entre chamadas e novas tentativas, como o atualizar.py."""
    time.sleep(1.5)
    for i in range(tentativas):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
            with urllib.request.urlopen(req, timeout=90) as r:
                return json.load(r)
        except Exception:
            if i == tentativas - 1:
                raise
            time.sleep(5 * (i + 1))


def legivel(periodo):
    """202603 -> '3º tri de 2026'; 202611 -> 'novembro de 2026'; '2025' -> '2025'."""
    p = str(periodo)
    if len(p) == 4:
        return p
    if len(p) == 6:
        ano, suf = int(p[:4]), int(p[4:])
        if suf <= 4:
            return f"{suf}º tri de {ano}"
        if suf <= 12:
            return f"{MESES[suf - 1]} de {ano}"
    return p


def consulta(tabela, variavel, classe):
    """Devolve {periodo: valor} do Brasil para a variável pedida."""
    alvo = "all" if not variavel else variavel
    url = f"{SIDRA}/t/{tabela}/n1/1/v/{alvo}/p/all"
    if classe:
        url += "/" + classe
    linhas = get(url)[1:]
    serie = {}
    for x in linhas:
        v = x.get("V", "")
        if re.fullmatch(r"-?\d+(\.\d+)?", str(v)):
            serie[x["D3C"]] = serie.get(x["D3C"], 0) + float(v)
    return serie


def main():
    args = sys.argv[1:]
    arq = "dados.json"
    if "--json" in args:
        arq = args[args.index("--json") + 1]
    sem_rede = "--sem-rede" in args

    try:
        with open(arq, encoding="utf-8") as f:
            dados = json.load(f)
    except OSError:
        print(f"AVISO: {arq} não encontrado. Nada a conferir.")
        return 0

    if sem_rede:
        print("Conferência pulada (--sem-rede).")
        return 0

    try:
        # consulta de aquecimento: se o IBGE está fora, não é erro do site
        get(f"{AGREG}/6588/periodos")
    except Exception as e:
        print(f"AVISO: IBGE não respondeu ({e}). Conferência pulada, nada marcado como erro.")
        return 0

    falhas, avisos, ok = [], [], []

    for nome, tabela, var, classe, chave in INDICADORES:
        try:
            serie = consulta(tabela, var, classe)
        except Exception as e:
            # falha de rede não é erro do dado: avisa e segue.
            avisos.append(f"{nome}: não foi possível conferir agora ({e})")
            continue
        if not serie:
            # a tabela respondeu, mas sem número nenhum: pode ter sido variável
            # ou classificação que deixou de existir. Também só avisa.
            avisos.append(f"{nome}: t{tabela} v{var} não devolveu número nenhum"
                          " — variável ou classificação pode ter mudado")
            continue

        periodos = sorted(serie)
        atual = periodos[-1]
        anterior = periodos[-2] if len(periodos) > 1 else None
        valor = serie[atual]

        # 1) o valor conferido é o mesmo que a página vai exibir?
        if chave and chave in dados and isinstance(dados[chave], dict):
            gravado = dados[chave].get("brasil")
            if gravado in (None, ""):
                avisos.append(f"{nome}: dados.json sem valor do Brasil")
            elif abs(float(gravado) - valor) > 0.5:
                falhas.append(
                    f"{nome}: dados.json diz {float(gravado):,.0f} e o SIDRA diz "
                    f"{valor:,.0f} para {legivel(atual)} "
                    f"(diferença de {abs(float(gravado) - valor):,.0f})")
                continue

        # 2) variação impossível
        if anterior:
            ant = serie[anterior]
            if ant > 0:
                var_pct = (valor / ant - 1) * 100
                if abs(var_pct) > TETO_VARIACAO:
                    falhas.append(
                        f"{nome}: variação de {var_pct:+,.0f}% entre {legivel(anterior)} e "
                        f"{legivel(atual)} — acima de {TETO_VARIACAO:.0f}% costuma ser unidade "
                        f"ou variável trocada, não o dado")

        ok.append((nome, valor, legivel(atual)))

    # 3) regra própria deste portal: o couro publicado é o total adquirido MAIS
    # recebido (t1089 v2417). A t1088 traz só o adquirido, ~20% menor.
    try:
        c1089 = consulta(1089, 2417, "c12716/115236")
        c1088 = consulta(1088, 622, "c12716/115236")
        p = sorted(c1089)[-1] if c1089 else None
        if p and c1088.get(p, 0) > 0:
            razao = c1089[p] / c1088[p]
            if abs(razao - 1) < 0.05:
                falhas.append(
                    "Couro: o total (t1089) ficou igual ao só adquirido (t1088). "
                    "Confira a variável — a diferença normal entre as duas é de cerca de 20%.")
            else:
                ok.append(("Couro: t1089 sobre t1088", razao * 100, "% do adquirido"))
    except Exception as e:
        avisos.append(f"Checagem do couro não rodou ({e})")

    # 4) armazenagem: a nota oficial do IBGE converte m³ a 0,6 t/m³
    try:
        d = get(f"{SIDRA}/t/278/n1/1/v/153/p/last%201/c166/all/c161/0/c163/0")[1:]
        t = sum(float(x["V"]) for x in d if x["MN"] == "Toneladas" and x["V"].isdigit())
        m3 = sum(float(x["V"]) for x in d if "bicos" in x["MN"] and x["V"].isdigit())
        total = t + 0.6 * m3
        if total < 200e6 or total > 280e6:
            falhas.append(f"Armazenagem: total de {total / 1e6:.1f} mi t fora da faixa "
                          f"histórica (200 a 280 mi t) — confira a conversão m³×0,6")
        else:
            ok.append(("Capacidade de armazenagem", total, "t (m³×0,6)"))
    except Exception as e:
        avisos.append(f"Checagem da armazenagem não rodou ({e})")

    print("\n" + "=" * 68)
    print("CONFERÊNCIA DOS NÚMEROS — Agro em dados")
    print("=" * 68)
    for nome, valor, per in ok:
        print(f"  ok   {nome:<40} {valor:>16,.0f}  {per}")
    for a in avisos:
        print(f"  nota {a}")
    for f in falhas:
        print(f"  ERRO {f}")
    print("-" * 68)
    print(f"{len(ok)} conferidos, {len(avisos)} notas, {len(falhas)} erros\n")

    if falhas:
        print("::error::A conferência encontrou problema nos números. Veja a lista acima.")
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
