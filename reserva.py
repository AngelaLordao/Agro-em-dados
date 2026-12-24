"""Abre a capa como um visitante e grava em reserva.js os números que ela buscou no IBGE.
Essa cópia só aparece se o IBGE não responder. Se alguma busca falhar, a cópia anterior é mantida."""
import functools, http.server, json, threading
from playwright.sync_api import sync_playwright

Handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=".")
Handler.log_message = lambda *a: None
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8765), Handler)
threading.Thread(target=srv.serve_forever, daemon=True).start()

LER = """() => ({
  data: new Date().toLocaleDateString('pt-BR', {timeZone: 'America/Sao_Paulo'}),
  live: LIVE, mapas: D.mapas, pec: PEC, rot: ROT, ano: ANO,
  estados: Object.fromEntries(Object.entries(E).map(([u, e]) => [u, Object.fromEntries(
    ['graos', 'graos_var', 'bovinos', 'bovinos_v', 'leite', 'leite_v', 'ovos', 'ovos_v'].map(k => [k, e[k]]))])),
  sp: Object.fromEntries(Object.entries(SP).map(([i, c]) => [i, {p: c.p, q: c.q, a: c.a}]))
})"""

for tentativa in range(3):
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        pg.route("**/reserva.js", lambda r: r.fulfill(body="", content_type="text/javascript"))
        pg.goto("http://127.0.0.1:8765/index.html")
        pg.wait_for_function("window.PRONTO", timeout=240000)
        ok = pg.evaluate("window.PRONTO.cartoes && window.PRONTO.mapas")
        dados = pg.evaluate(LER) if ok else None
        b.close()
    if ok:
        with open("reserva.js", "w", encoding="utf-8") as f:
            f.write("window.RESERVA=" + json.dumps(dados, ensure_ascii=False, sort_keys=True) + ";\n")
        print("reserva.js gravado em", dados["data"])
        break
    print("Alguma busca falhou; nova tentativa.")
else:
    raise SystemExit("IBGE não respondeu a todas as buscas: reserva anterior mantida.")
srv.shutdown()
