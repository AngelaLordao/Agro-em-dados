"""Consulta o SIDRA/IBGE e grava dados.json. Se algo falhar, o arquivo anterior é mantido."""
import json, re, time, urllib.request

API = "https://servicodados.ibge.gov.br/api/v3/agregados"
# chave: (título, tabela, regex da variável, períodos atrás para comparar)
IND = {
    "graos": ("Safra de grãos", 6588, r"^Produção", 12),
    "bov": ("Bovinos abatidos", 1092, r"^Animais abatidos", 4),
    "sui": ("Suínos abatidos", 1093, r"^Animais abatidos", 4),
    "fra": ("Frangos abatidos", 1094, r"^Animais abatidos", 4),
    "lei": ("Leite adquirido", 1086, r"leite.*adquirido", 4),
    "ovo": ("Ovos produzidos", 7524, r"(Produção de ovos|Ovos produzidos)", 4),
}

def get(url):
    for i in range(4):
        try:
            with urllib.request.urlopen(url, timeout=120) as r:
                return json.load(r)
        except Exception:
            if i == 3:
                raise
            time.sleep(10 * (i + 1))

def achar(itens, padrao, o_que):
    for x in itens:
        if re.search(padrao, x["nome"], re.I):
            return x
    raise SystemExit(f"Não encontrado: {o_que}. Opções: {[x['nome'] for x in itens]}")

def coletar(chave):
    titulo, tabela, padrao, atras = IND[chave]
    meta = get(f"{API}/{tabela}/metadados")
    var = achar(meta["variaveis"], padrao, f"variável da tabela {tabela}")
    filtros = []
    for c in meta["classificacoes"]:
        alvo = r"cereais, leguminosas e oleaginosas" if chave == "graos" else r"^Total"
        cat = achar(c["categorias"], alvo, f"categoria da tabela {tabela}")
        filtros.append(f"{c['id']}[{cat['id']}]")
    url = f"{API}/{tabela}/periodos/-{atras + 1}/variaveis/{var['id']}?localidades=N3[all]"
    if filtros:
        url += "&classificacao=" + "|".join(filtros)
    series = get(url)[0]["resultados"][0]["series"]
    periodos = sorted(series[0]["serie"])
    atual, antes = periodos[-1], periodos[-1 - atras]
    ufs = {}
    for s in series:
        v, a = s["serie"].get(atual, ""), s["serie"].get(antes, "")
        if not v.isdigit():
            continue  # sigilo ou dado inexistente
        var_pct = round((int(v) / int(a) - 1) * 100, 1) if a.isdigit() and int(a) else None
        ufs[s["localidade"]["id"]] = {"nome": s["localidade"]["nome"], "valor": int(v), "var": var_pct}
    if len(ufs) < 10:
        raise SystemExit(f"{titulo}: dados incompletos ({len(ufs)} UFs)")
    return {"titulo": titulo, "unidade": var.get("unidade", ""), "periodo": atual,
            "mensal": atras == 12, "ufs": ufs}

dados = {k: coletar(k) for k in IND}
with open("dados.json", "w", encoding="utf-8") as f:
    json.dump(dados, f, ensure_ascii=False, indent=1, sort_keys=True)
print({k: v["periodo"] for k, v in dados.items()})
