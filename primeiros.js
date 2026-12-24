/* Primeiros resultados da pecuária trimestral (só Brasil, tabelas 6829 a 6832).
   A faixa só aparece enquanto o trimestre deles for mais novo que o dos resultados completos. */
(()=>{
 const API="https://apisidra.ibge.gov.br/values/t/",R="/c12716/115236";
 /* nome, tabela preliminar, filtro, variável, tabela completa, filtro, unidade no singular e plural */
 const L=[["Bovinos abatidos",6829,"/c79/41107",284,1092,"/c18/992/c12529/118225","cabeças",1],
  ["Suínos abatidos",6829,"/c79/41108",284,1093,"/c12529/118225","cabeças",1],
  ["Frangos abatidos",6829,"/c79/41109",284,1094,"/c12529/118225","cabeças",1],
  ["Leite adquirido",6830,"",282,1086,"/c12529/118225","litros",1000],
  ["Ovos de galinha produzidos",6832,"",29,7524,"/c1835/72208","dúzias",1000],
  ["Couro adquirido",6831,"",2417,1089,"","unidades",1]];
 const J=async u=>{const r=await fetch(u);if(!r.ok)throw new Error("HTTP "+r.status);return r.json()};
 const nf=(v,d)=>v.toLocaleString("pt-BR",{maximumFractionDigits:d});
 const num=v=>v>=1e9?[nf(v/1e9,2),v<2e9?"bilhão de":"bilhões de"]:v>=1e6?[nf(v/1e6,2),v<2e6?"milhão de":"milhões de"]:[nf(v,0),""];
 const tri=p=>+p.slice(4)+"º trimestre de "+p.slice(0,4);
 const ant=p=>p.slice(4)==="01"?(p.slice(0,4)-1)+"04":String(p-1);
 const dif=(v,a,p)=>{if(!a)return"";const x=(v/a-1)*100,q=" em relação ao "+tri(p);return Math.abs(x)<0.05?`<p>estável${q}</p>`:`<p><b class="${x>0?"s":"d"}">${x>0?"▲":"▼"} ${nf(Math.abs(x),1)}%</b>${q}</p>`};
 async function item([nome,tp,fp,v,tc,fc,un,mult]){
  const completos=await J(`https://servicodados.ibge.gov.br/api/v3/agregados/${tc}/periodos`),ultimo=completos.map(x=>String(x.id)).sort().pop();
  const r=(await J(`${API}${tp}/n1/all/v/${v}/p/last%201${R}${fp}`)).slice(1)[0];
  if(!r||!(+r.V>0)||r.D3C<=ultimo)return null;
  const p=r.D3C,a1=(p.slice(0,4)-1)+p.slice(4),a2=ant(p);
  const h=(await J(`${API}${tc}/n1/all/v/${v}/p/${a1},${a2}${R}${fc}`)).slice(1),de=c=>{const x=h.find(y=>y.D3C===c);return x&&+x.V};
  const [n,u]=num(+r.V*mult);
  return{p,html:`<div><h3>${nome}</h3><p class="n">${n} <small>${u} ${un}</small></p>${dif(+r.V,de(a1),a1)}${dif(+r.V,de(a2),a2)}</div>`};
 }
 window.primeiros=async el=>{
  const itens=(await Promise.all(L.map(x=>item(x).catch(()=>null)))).filter(Boolean);
  if(!itens.length)return false;
  const p=itens.map(x=>x.p).sort().pop();
  el.innerHTML=`<style>.prm{background:#fff;border-top:8px solid #6b4a2f;border-radius:18px;padding:22px 26px;margin:16px auto;text-align:left;color:#1d1d1d;max-width:1100px}.prm h2{font-size:26px;margin:0 0 4px;color:#6b4a2f}.prm>p{margin:0 0 16px;font-size:16px}.prm .g{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px 28px}.prm h3{font-size:17px;margin:0}.prm .n{font-size:36px;font-weight:800;margin:0;line-height:1.2}.prm .n small{font-size:15px;font-weight:600}.prm .g p{margin:0}.prm .g p:not(.n){font-size:15px}.prm .s{color:#14643f}.prm .d{color:#7a5a00}</style><section class="prm"><h2>Primeiros resultados do ${tri(p)}</h2><p>Pecuária trimestral, só para o Brasil. São dados preliminares: os resultados completos, com os estados, saem depois.</p><div class="g">${itens.filter(x=>x.p===p).map(x=>x.html).join("")}</div></section>`;
  return true;
 };
})();
