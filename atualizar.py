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

def coletar(chave, spec=None):
    titulo, tabela, padrao, atras = spec or IND[chave]
    meta = get(f"{API}/{tabela}/metadados")
    var = achar(meta["variaveis"], padrao, f"variável da tabela {tabela}")
    filtros = []
    for c in meta["classificacoes"]:
        alvo = r"cereais, leguminosas e oleaginosas" if chave == "graos" else r"^Total"
        cat = achar(c["categorias"], alvo, f"categoria da tabela {tabela}")
        filtros.append(f"{c['id']}[{cat['id']}]")
    url = f"{API}/{tabela}/periodos/-{max(atras + 1, 9 if atras == 4 else 13)}/variaveis/{var['id']}?localidades=N1[all]|N3[all]"
    if filtros:
        url += "&classificacao=" + "|".join(filtros)
    series = get(url)[0]["resultados"][0]["series"]
    br = next((x for x in series if x["localidade"]["id"] == "1"), None)
    series = [x for x in series if x is not br]
    periodos = sorted(series[0]["serie"])
    atual, antes = periodos[-1], periodos[-1 - atras]
    ufs = {}
    for s in series:
        v, a = s["serie"].get(atual, ""), s["serie"].get(antes, "")
        if not v.isdigit():
            continue  # sigilo ou dado inexistente
        var_pct = round((int(v) / int(a) - 1) * 100, 1) if a.isdigit() and int(a) else None
        ufs[s["localidade"]["id"]] = {"nome": s["localidade"]["nome"], "valor": int(v), "var": var_pct,
            "serie": [[p, int(s["serie"][p])] for p in periodos if s["serie"].get(p, "").isdigit()]}
    if len(ufs) < 10:
        raise SystemExit(f"{titulo}: dados incompletos ({len(ufs)} UFs)")
    nac = None
    if br and br["serie"].get(atual, "").isdigit():
        v, a = int(br["serie"][atual]), br["serie"].get(antes, "")
        nac = {"valor": v, "var": round((v / int(a) - 1) * 100, 1) if a.isdigit() and int(a) else None,
               "serie": [[p, int(br["serie"][p])] for p in periodos if br["serie"].get(p, "").isdigit()]}
    return {"br": nac, "titulo": titulo, "unidade": var.get("unidade", ""), "periodo": atual,
            "mensal": atras == 12, "brasil": int(br["serie"][atual]) if br and br["serie"].get(atual, "").isdigit() else None, "ufs": ufs}

def lavouras():
    meta = get(f"{API}/6588/metadados")
    var = achar(meta["variaveis"], r"^Produção", "produção")
    c = meta["classificacoes"][0]
    url = f"{API}/6588/periodos/-13/variaveis/{var['id']}?localidades=N1[all]|N3[all]&classificacao={c['id']}[all]"
    ufs = {}
    for r in get(url)[0]["resultados"]:
        nome = " ".join(r["classificacoes"][0]["categoria"].values())
        nome = re.sub(r"^[\d.]+\s*", "", nome)
        if re.search(r"cereais|safra|total", nome, re.I):
            continue
        val, br = {}, 0
        for s in r["series"]:
            p = sorted(s["serie"])
            v, a = s["serie"][p[-1]], s["serie"][p[0]]
            if not v.isdigit():
                continue
            if s["localidade"]["id"] == "1":
                br = int(v)
            elif int(v):
                val[s["localidade"]["id"]] = (int(v), int(a) if a.isdigit() else 0)
        for u, (v, a) in val.items():
            ufs.setdefault(u, []).append([nome, v, round((v / a - 1) * 100, 1) if a else None,
                round(v / br * 100, 1) if br else None, sum(x[0] > v for x in val.values()) + 1])
    return {u: sorted(l, key=lambda x: -x[1]) for u, l in ufs.items()}

dados = {k: coletar(k) for k in IND}
extras = {
    "couro": ("Couro cru adquirido", 1088, r"adquirid", 4),
    "area": ("Área colhida de grãos", 6588, r"^Área colhida", 12),
    "rend": ("Rendimento de grãos", 6588, r"^Rendimento", 12),
    "pbov": ("Peso das carcaças de bovinos", 1092, r"^Peso total", 4),
    "psui": ("Peso das carcaças de suínos", 1093, r"^Peso total", 4),
    "pfra": ("Peso das carcaças de frangos", 1094, r"^Peso total", 4),
}
for k, spec in extras.items():
    try:  # um item extra com problema não interrompe a atualização
        dados[k] = coletar("graos" if spec[1] == 6588 else k, spec)
    except (Exception, SystemExit) as e:
        print(f"::warning::{spec[0]}: {e}")
try:
    dados["lavouras"] = lavouras()
except (Exception, SystemExit) as e:
    print(f"::warning::lavouras: {e}")
with open("dados.json", "w", encoding="utf-8") as f:
    json.dump(dados, f, ensure_ascii=False, separators=(",", ":"), sort_keys=True)
print("itens gravados:", list(dados))
