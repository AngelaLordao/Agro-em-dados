/* Duas listas: estado e depois município. */
(()=>{
const SG={11:'RO',12:'AC',13:'AM',14:'RR',15:'PA',16:'AP',17:'TO',21:'MA',22:'PI',23:'CE',24:'RN',25:'PB',26:'PE',27:'AL',28:'SE',29:'BA',31:'MG',32:'ES',33:'RJ',35:'SP',41:'PR',42:'SC',43:'RS',50:'MS',51:'MT',52:'GO',53:'DF'};
let lista;
const busca=()=>lista||(lista=fetch('https://servicodados.ibge.gov.br/api/v1/localidades/municipios').then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{lista=null;throw e}));
const op=(v,t)=>new Option(t,v);
window.seletor=(uf,mun,primeiro)=>{
 let vez=0;
 async function encher(sigla,codigo){
  const n=++vez;mun.disabled=true;
  if(!sigla||sigla==='BR'){mun.replaceChildren(op('',primeiro));return}
  mun.replaceChildren(op('','Carregando…'));
  try{const L=await busca();if(n!==vez)return;
   mun.replaceChildren(op('',primeiro),...L.filter(m=>SG[String(m.id).slice(0,2)]===sigla).sort((a,b)=>a.nome.localeCompare(b.nome,'pt-BR')).map(m=>op(String(m.id),m.nome)));
   mun.disabled=false;if(codigo)mun.value=codigo;
  }catch(e){if(n===vez){mun.replaceChildren(op('','A lista não carregou. Escolha o estado de novo.'));uf.selectedIndex=0}}
 }
 uf.addEventListener('change',()=>encher(uf.value));
 return{mostrar(c){const s=c?SG[c.slice(0,2)]:'';uf.value=s;return encher(s,c)}};
};
/* preenche a lista de estados das páginas do município */
window.estados=uf=>{const N={AC:'Acre',AL:'Alagoas',AP:'Amapá',AM:'Amazonas',BA:'Bahia',CE:'Ceará',DF:'Distrito Federal',ES:'Espírito Santo',GO:'Goiás',MA:'Maranhão',MT:'Mato Grosso',MS:'Mato Grosso do Sul',MG:'Minas Gerais',PA:'Pará',PB:'Paraíba',PR:'Paraná',PE:'Pernambuco',PI:'Piauí',RJ:'Rio de Janeiro',RN:'Rio Grande do Norte',RS:'Rio Grande do Sul',RO:'Rondônia',RR:'Roraima',SC:'Santa Catarina',SP:'São Paulo',SE:'Sergipe',TO:'Tocantins'};uf.replaceChildren(op('','Estado…'),...Object.entries(N).map(([k,v])=>op(k,v)))};
})();
