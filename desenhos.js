/* Desenhos dos produtos. Regra: desenho fiel ao produto; sem desenho fiel, mostra a inicial do nome. */
(()=>{
const s=c=>'<svg viewBox="0 0 48 48" width="1.15em" height="1.15em" aria-hidden="true">'+c+'</svg>';
const tora=(y,x,w)=>`<rect x="${x}" y="${y}" width="${w}" height="10" rx="5" fill="#9a6a3c"/><circle cx="${x+w-5}" cy="${y+5}" r="4.6" fill="#e6c08a" stroke="#7a4f28" stroke-width="1.2"/><circle cx="${x+w-5}" cy="${y+5}" r="1.8" fill="none" stroke="#b98a55" stroke-width="1"/>`;
const folha=(x,y,r,c='#3f8f3a')=>`<path d="M0 0C8-10 20-9 25 0C20 9 8 10 0 0Z" transform="translate(${x} ${y}) rotate(${r})" fill="${c}"/><path d="M2 0H21" transform="translate(${x} ${y}) rotate(${r})" stroke="#fff" stroke-width="1" opacity=".6"/>`;
const bolas=(l,r,c)=>l.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join('');
const espiga=c=>`<path d="M24 46V18" stroke="#b08a2e" stroke-width="2.5"/>`+[10,17,24,31].map(y=>`<ellipse cx="18.5" cy="${y}" rx="4" ry="6" transform="rotate(-35 18.5 ${y})" fill="${c}"/><ellipse cx="29.5" cy="${y}" rx="4" ry="6" transform="rotate(35 29.5 ${y})" fill="${c}"/>`).join('')+`<ellipse cx="24" cy="6" rx="3.5" ry="5.5" fill="${c}"/>`;
const D={
lenha:s(tora(30,3,22)+tora(30,24,22)+tora(19,13,23)+tora(8,18,13)),
tora:s(`<rect x="4" y="14" width="34" height="22" rx="10" fill="#8a5a30"/><path d="M10 20h16M8 27h20M12 32h12" stroke="#6b431f" stroke-width="1.5"/><ellipse cx="36" cy="25" rx="9" ry="11" fill="#e8c38d" stroke="#6b431f" stroke-width="2"/><ellipse cx="36" cy="25" rx="5" ry="6.5" fill="none" stroke="#b98a55" stroke-width="1.3"/><circle cx="36" cy="25" r="1.6" fill="#b98a55"/>`),
carvao:s('<path d="M4 38l5-13 11-2 6 9-4 9H9z" fill="#2b2b2b"/><path d="M23 40l3-17 12-4 7 13-6 9z" fill="#3b3b3b"/><path d="M15 23l5-13 11 1 3 10-9 6z" fill="#1d1d1d"/><path d="M9 26l8 3M28 24l9 3M21 11l6 7" stroke="#8d8d8d" stroke-width="1.5"/>'),
cana:s([[10,-6],[22,0],[34,7]].map(([x,r])=>`<g transform="rotate(${r} ${x+3} 40)"><rect x="${x}" y="8" width="6.5" height="38" rx="1.5" fill="#8fae3b"/>${[17,27,37].map(y=>`<rect x="${x-.5}" y="${y}" width="7.5" height="2" fill="#5d7a22"/>`).join('')}</g>`).join('')+folha(20,10,-150)+folha(27,9,-35)),
algodao:s(bolas([[17,20],[31,20],[24,13],[18,29],[30,29],[24,23]],8.5,'#fff')+'<g fill="none" stroke="#b9b9b0" stroke-width="1"><circle cx="17" cy="20" r="8.5"/><circle cx="31" cy="20" r="8.5"/><circle cx="24" cy="13" r="8.5"/></g><path d="M13 33l11 4 11-4-7 10h-8z" fill="#7a5530"/><path d="M24 42v5" stroke="#7a5530" stroke-width="2.5"/>'),
mandioca:s('<path d="M14 12C24 14 40 30 45 45C32 41 14 26 10 16Z" fill="#8b5a2b"/><path d="M10 14C16 24 22 36 23 46C12 40 5 26 5 17Z" fill="#a0693a"/><ellipse cx="8" cy="15" rx="4" ry="5" transform="rotate(-30 8 15)" fill="#f6efdc"/><path d="M20 20l6 1M26 29l6 1M10 26l5-1" stroke="#5f3b1a" stroke-width="1.3"/><path d="M10 12V3M10 9L4 4M12 10l8-6" stroke="#3f8f3a" stroke-width="2.5"/>'),
soja:s('<path d="M7 38C5 22 20 7 41 8C43 27 27 43 7 38Z" fill="#8a9a3a"/>'+bolas([[17,32],[25,25],[33,17]],5.5,'#e3cf7e')+'<path d="M41 8l4-5" stroke="#5d6b22" stroke-width="3"/>'),
trigo:s(espiga('#d9a62e')),
sorgo:s('<path d="M24 46V26" stroke="#6f8a2c" stroke-width="3"/>'+bolas([[24,6],[19,10],[29,10],[24,13],[16,16],[32,16],[21,18],[28,18],[18,23],[30,23],[24,23],[24,28]],4,'#a9471f')+folha(24,40,-35)),
cacau:s('<path d="M24 4C36 10 42 24 36 36C32 44 27 46 24 46C21 46 16 44 12 36C6 24 12 10 24 4Z" fill="#c8641e"/><path d="M24 5V45M17 9C13 20 15 33 20 44M31 9C35 20 33 33 28 44" fill="none" stroke="#8d3f12" stroke-width="1.8"/>'),
acai:s('<path d="M24 3C22 12 16 14 12 22M24 3C26 14 32 16 36 22M24 3V20" fill="none" stroke="#8a7a3a" stroke-width="2"/>'+bolas([[12,26],[21,24],[31,25],[37,28],[16,34],[26,32],[33,37],[21,42],[29,44]],5.5,'#3b1850')),
mamao:s('<path d="M24 3C32 8 40 24 38 33C36 42 30 46 24 46C18 46 12 42 10 33C8 24 16 8 24 3Z" fill="#f28c28" stroke="#6f9a2e" stroke-width="3"/><ellipse cx="24" cy="30" rx="7" ry="11" fill="#ffc163"/>'+bolas([[22,25],[26,27],[21,31],[25,33],[27,30],[23,37],[23,29]],1.9,'#26221c')),
borracha:s('<rect x="9" y="2" width="20" height="44" fill="#8a6340"/><path d="M9 8l20 9M9 16l20 9" stroke="#f4f1e8" stroke-width="3"/><path d="M29 25v6" stroke="#f4f1e8" stroke-width="3"/><path d="M22 34h15l-3 11h-9z" fill="#3d3d3d"/><path d="M29 27c3 3 3 6 0 6s-3-3 0-6z" fill="#fff" stroke="#999"/>'),
fumo:s('<path d="M24 3C38 10 42 27 24 41C6 27 10 10 24 3Z" fill="#9c7a2a"/><path d="M24 6V47M24 17l-9-6M24 17l9-6M24 26l-11-6M24 26l11-6M24 34l-8-4M24 34l8-4" stroke="#5f4712" stroke-width="1.6" fill="none"/>'),
caju:s('<path d="M15 14C22 10 28 10 34 14C42 26 36 38 24 38C12 38 7 26 15 14Z" fill="#e0492f"/><path d="M19 37C14 42 18 48 26 45C31 43 31 39 28 37C25 39 22 39 19 37Z" fill="#8c8a5a"/><path d="M24 12V5" stroke="#6a4a22" stroke-width="3"/>'+folha(25,7,-10)),
castanhaCaju:s('<path d="M13 8C28 4 42 16 40 30C38 42 25 47 18 39C12 32 26 31 24 24C22 17 8 22 8 16C8 12 10 9 13 8Z" fill="#d9a866" stroke="#8d6331" stroke-width="2"/>'),
castanhaPara:s('<path d="M24 3C36 14 39 30 33 41C28 49 18 46 13 38C8 27 12 12 24 3Z" fill="#6b3f22"/><path d="M24 7C27 20 26 34 22 44M14 24l10 6M32 20l-7 8" stroke="#b98a5c" stroke-width="1.5" fill="none"/>'),
pinhao:s('<path d="M16 4C27 6 34 24 30 45C20 40 10 20 16 4Z" fill="#a5582a"/><path d="M31 8C40 14 44 30 38 45C32 36 28 20 31 8Z" fill="#c2793f"/><path d="M16 4C21 7 23 10 22 13C17 13 15 9 16 4ZM31 8C35 11 37 14 36 17C32 17 30 13 31 8Z" fill="#e9c58c"/>'),
abobora:s('<ellipse cx="24" cy="29" rx="20" ry="15" fill="#e8862a"/><ellipse cx="24" cy="29" rx="9" ry="15" fill="none" stroke="#a9560f" stroke-width="1.8"/><path d="M24 14c-1-5 1-8 5-9" stroke="#4d7a2a" stroke-width="4" fill="none"/>'),
guarana:s('<path d="M24 4V16M24 10l-9 12M24 10l10 14" stroke="#4d7a2a" stroke-width="2" fill="none"/>'+[[24,21],[13,29],[34,31],[22,37]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7.5" fill="#d4391f"/><circle cx="${x}" cy="${y+1}" r="4.2" fill="#f7f3e6"/><circle cx="${x}" cy="${y+1.5}" r="2.6" fill="#1f1a14"/>`).join('')),
erva:s('<path d="M24 46V8" stroke="#5a6e2a" stroke-width="2.5"/>'+folha(24,38,-145,'#2f6b35')+folha(24,31,-35,'#3f8f3a')+folha(24,23,-145,'#3f8f3a')+folha(24,16,-35,'#2f6b35')+folha(24,11,-95,'#4ea046')),
pimenta:s('<path d="M24 3C25 14 22 30 24 45" stroke="#4d7a2a" stroke-width="2" fill="none"/>'+bolas([[20,13],[28,16],[19,21],[28,25],[20,30],[27,34],[22,39]],5,'#3a332a')+folha(24,8,-20)),
fibra:s('<path d="M24 34C10 30 4 20 4 8C14 14 21 22 24 34ZM24 34C38 30 44 20 44 8C34 14 27 22 24 34ZM24 34C18 24 19 11 24 2C29 11 30 24 24 34Z" fill="#5f8f78"/><path d="M14 36h20l-3 10H17z" fill="#8a6340"/>'),
couro:s('<path d="M16 6C19 10 29 10 32 6L42 10L36 17C39 22 39 26 36 31L43 41L33 42C29 38 19 38 15 42L5 41L12 31C9 26 9 22 12 17L6 10Z" fill="#b5793f" stroke="#7a4a22" stroke-width="2"/><path d="M19 18c4 3 6 3 10 0M17 30c5-3 9-3 14 0" stroke="#e0b184" stroke-width="1.5" fill="none"/>'),
casulo:s('<ellipse cx="24" cy="24" rx="12" ry="20" transform="rotate(35 24 24)" fill="#f5efd8" stroke="#b9a86f" stroke-width="2"/><path d="M14 18c8 2 16 8 20 14M18 11c8 3 15 10 18 16M12 27c6 2 12 6 15 12" stroke="#c9bb85" stroke-width="1.3" fill="none"/>'),
codorna:s('<path d="M11 30C11 19 22 17 28 20C29 12 41 12 41 20L46 23L40 25C40 36 31 41 23 41C15 41 11 37 11 30ZM11 30L3 26L10 38Z" fill="#a9855a"/><circle cx="36" cy="19" r="1.8" fill="#1b1206"/><path d="M35 13c0-5 5-7 7-4" stroke="#4e3318" stroke-width="2" fill="none"/><path d="M20 27c4 3 9 3 12 0M18 33c4 3 8 3 11 1" stroke="#6e5232" stroke-width="1.5" fill="none"/><path d="M20 40v6M28 40v6" stroke="#c9791f" stroke-width="2"/>'),
armazem:s('<path d="M4 44V20C4 8 20 8 20 20V44Z" fill="#b8c0c8" stroke="#6f7a85" stroke-width="2"/><path d="M4 26h16M4 34h16" stroke="#6f7a85" stroke-width="1.3"/><path d="M22 44V26l11-9 11 9v18Z" fill="#c9a26b" stroke="#7a5a30" stroke-width="2"/><rect x="29" y="32" width="8" height="12" fill="#6b4a25"/>'),

acerola:s('<path d="M15 24C18 12 24 8 30 6M33 24C32 16 31 10 30 6" stroke="#5a7a2a" stroke-width="2" fill="none"/>'+bolas([[15,31]],10,'#d62f2f')+bolas([[33,31]],10,'#e8502f')+folha(28,9,-15)),
alfafa:s('<path d="M24 46V10M24 40L12 18M24 40L36 18" stroke="#6f9a3a" stroke-width="2" fill="none"/>'+[[24,9],[12,17],[36,17],[18,29],[31,29]].map(([x,y])=>`<g fill="#4ea046"><ellipse cx="${x}" cy="${y-4}" rx="3" ry="4.5"/><ellipse cx="${x-4}" cy="${y+2}" rx="3" ry="4.5" transform="rotate(60 ${x-4} ${y+2})"/><ellipse cx="${x+4}" cy="${y+2}" rx="3" ry="4.5" transform="rotate(-60 ${x+4} ${y+2})"/></g>`).join('')),
canola:s('<path d="M24 46V20M24 36L13 22M24 32L36 20" stroke="#6f9a2e" stroke-width="2.5" fill="none"/>'+[[24,13],[11,20],[37,17]].map(([x,y])=>bolas([[x,y-6],[x-6,y],[x+6,y],[x,y+6]],4.5,'#f5cc0a')+bolas([[x,y]],3,'#c98a00')).join('')),
caqui:s('<ellipse cx="24" cy="29" rx="18" ry="16" fill="#f0781e"/><path d="M24 15c-4-5-10-4-12 0 4 2 8 2 12 2 4 0 8 0 12-2-2-4-8-5-12 0zM24 17c-3 3-3 6 0 7 3-1 3-4 0-7z" fill="#5f7a2a"/><path d="M24 14V7" stroke="#6a4a22" stroke-width="3"/>'),
chuchu:s('<path d="M24 6C32 8 33 16 36 24C40 34 36 45 24 45C12 45 8 34 12 24C15 16 16 8 24 6Z" fill="#a9cf6a" stroke="#6f9a3a" stroke-width="2"/><path d="M24 12C22 24 23 34 24 43M17 20C15 30 17 38 20 42M31 20C33 30 31 38 28 42" stroke="#7fab4a" stroke-width="1.5" fill="none"/>'),
cupuacu:s('<ellipse cx="24" cy="27" rx="13" ry="19" transform="rotate(30 24 27)" fill="#8a5f36" stroke="#5f3d1e" stroke-width="2"/><path d="M16 30l3 2M24 20l3 1M22 36l3 1M30 26l2 3" stroke="#c79a68" stroke-width="2"/><path d="M33 11l5-7" stroke="#5a6e2a" stroke-width="3"/>'),
figo:s('<path d="M24 8C27 16 42 22 40 34C38 45 10 45 8 34C6 22 21 16 24 8Z" fill="#6b3a63"/><path d="M24 14C20 24 16 30 17 40M24 14c4 10 8 16 7 26" stroke="#8f5a86" stroke-width="1.5" fill="none"/><path d="M24 9V3" stroke="#5a7a2a" stroke-width="3"/>'),
gergelim:s([[14,16,-30],[28,11,25],[37,22,70],[18,30,15],[31,32,-40],[13,42,60],[26,43,10]].map(([x,y,a])=>`<path d="M0-7C5-3 5 6 0 8C-5 6-5-3 0-7Z" transform="translate(${x} ${y}) rotate(${a})" fill="#ecd9a8" stroke="#a9894a" stroke-width="1.3"/>`).join('')),
goiaba:s('<circle cx="24" cy="26" r="19" fill="#8fb93a"/><circle cx="24" cy="26" r="15" fill="#f07c8a"/><circle cx="24" cy="26" r="8" fill="#f7a0a6"/>'+bolas([[24,19],[30,23],[29,30],[22,33],[18,27],[20,21],[25,26]],1.5,'#fbe8c0')),
inhame:s('<path d="M14 12C24 6 36 12 38 22C42 34 32 45 22 42C10 40 6 20 14 12Z" fill="#8a6038" stroke="#5f3f20" stroke-width="2"/><path d="M14 20l8 2M20 30l10 2M17 36l7 1M28 16l6 4" stroke="#c9a074" stroke-width="1.6"/><path d="M14 12L8 5M20 9l-1-6" stroke="#8a6038" stroke-width="2"/>'),
mamona:s([[16,18],[32,18],[24,32]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="10" fill="#7fa63a"/>`+[0,45,90,135,180,225,270,315].map(a=>`<path d="M0-10V-14" transform="translate(${x} ${y}) rotate(${a})" stroke="#a9471f" stroke-width="2"/>`).join('')).join('')+'<path d="M24 46V42" stroke="#6f8a2c" stroke-width="3"/>'),
maracuja:s('<circle cx="17" cy="25" r="15" fill="#f2c318"/><circle cx="31" cy="28" r="15" fill="#f2c318"/><circle cx="31" cy="28" r="12" fill="#fbeeb4"/><circle cx="31" cy="28" r="9" fill="#f29a14"/>'+bolas([[28,24],[34,25],[31,29],[27,31],[35,31],[31,34]],2,'#3a2a14')),
noz:s('<ellipse cx="24" cy="25" rx="17" ry="19" fill="#b98a52" stroke="#7a5528" stroke-width="2"/><path d="M24 6V44M15 14c6 3 2 8 7 11-6 3-1 8-7 11M33 14c-6 3-2 8-7 11 6 3 1 8 7 11" stroke="#7a5528" stroke-width="1.8" fill="none"/>'),
repolho:s('<circle cx="24" cy="26" r="20" fill="#7fae4a"/><circle cx="24" cy="24" r="14" fill="#b5d67c"/><path d="M5 22C12 26 16 34 24 46C32 34 36 26 43 22M24 10C16 16 16 28 24 34C32 28 32 16 24 10M24 14V44" stroke="#5f8c2f" stroke-width="1.6" fill="none"/>'),
urucum:s('<path d="M22 6C34 14 38 28 28 42C16 38 8 22 22 6Z" fill="#c8321e"/><path d="M14 14l-4-3M12 24H6M16 34l-5 3M32 14l5-3M36 24h6M32 36l5 3" stroke="#c8321e" stroke-width="2"/><path d="M22 14C28 20 29 30 27 36C22 30 20 22 22 14Z" fill="#f2a08a"/>'+bolas([[23,20],[26,26],[25,32]],2.2,'#8d1f10')),
pequi:s('<circle cx="24" cy="25" r="20" fill="#7f9a3a"/><circle cx="24" cy="25" r="15" fill="#efe7c8"/><circle cx="18" cy="22" r="7.5" fill="#f5b50a"/><circle cx="30" cy="22" r="7.5" fill="#f5b50a"/><circle cx="24" cy="32" r="7.5" fill="#f5b50a"/>'),
marmelo:s('<path d="M24 10C34 8 40 18 40 28C40 40 32 44 24 43C16 44 8 40 8 28C8 18 14 8 24 10Z" fill="#e6c32a"/><path d="M24 11V4" stroke="#6a4a22" stroke-width="3"/>'+folha(25,7,-10)),
graviola:s('<ellipse cx="24" cy="27" rx="15" ry="19" transform="rotate(20 24 27)" fill="#6f9a3a"/><path d="M16 18l3-2M26 16l3-1M14 28l3-2M24 27l3-2M33 25l3-2M18 37l3-2M28 36l3-2" stroke="#2f4f18" stroke-width="2.5"/><path d="M31 9l4-5" stroke="#5a6e2a" stroke-width="3"/>'),
resina:s('<rect x="12" y="2" width="24" height="44" fill="#8a6340"/><path d="M12 10l12 8 12-8M12 18l12 8 12-8" stroke="#e8c99a" stroke-width="3" fill="none"/><path d="M24 26c6 9 7 13 0 16-7-3-6-7 0-16z" fill="#e8a11e"/>'),
caja:s('<path d="M24 4V14M24 8L12 18M24 8l12 10" stroke="#5a7a2a" stroke-width="2" fill="none"/><ellipse cx="12" cy="28" rx="7" ry="10" fill="#f5a814"/><ellipse cx="36" cy="28" rx="7" ry="10" fill="#f5a814"/><ellipse cx="24" cy="33" rx="7.5" ry="11" fill="#f7bb2a"/>'),
umbu:s('<path d="M24 4V12M24 8l-9 8M24 8l9 8" stroke="#6a5a32" stroke-width="2" fill="none"/>'+bolas([[14,25],[34,25]],9,'#a9b83a')+bolas([[24,36]],10,'#c2cc4a')),
mangaba:s('<circle cx="24" cy="27" r="17" fill="#e8c84a"/><path d="M14 20c5-3 6 4 2 6M30 34c5-1 7-5 5-8M26 15c3 1 6 3 7 6" stroke="#c8432a" stroke-width="3" fill="none"/><path d="M24 10V4" stroke="#6a4a22" stroke-width="3"/>'),
andiroba:s([[15,17,-20],[33,19,35],[23,34,8]].map(([x,y,a])=>`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M-11-3L-3-11L9-8L12 3L3 11L-9 8Z" fill="#8a4a2a" stroke="#5a2c14" stroke-width="2" stroke-linejoin="round"/><path d="M-3-11L1 0L12 3M1 0L-9 8" stroke="#5a2c14" stroke-width="1.3" fill="none"/><ellipse cx="-4" cy="-2" rx="3" ry="2" fill="#d9a878"/></g>`).join('')),
amendoa:s('<path d="M24 4C38 18 40 34 24 45C8 34 10 18 24 4Z" fill="#c08a52" stroke="#7a5128" stroke-width="2"/><path d="M24 10V40M19 18c-4 8-3 14 1 20M29 18c4 8 3 14-1 20" stroke="#8d6231" stroke-width="1.3" fill="none"/>'),
oleo:s('<path d="M19 4h10v8l6 8v22q0 4-4 4H17q-4 0-4-4V20l6-8Z" fill="#f4f1e4" stroke="#6f7a5a" stroke-width="2"/><path d="M15 26h18v16q0 2-2 2H17q-2 0-2-2Z" fill="#c98a1b"/><rect x="18" y="2" width="12" height="5" fill="#6a4a22"/>'),
casca:s('<path d="M10 8C20 4 30 6 36 10L40 42C30 46 20 44 14 40Z" fill="#8a5a30"/><path d="M14 12C22 9 29 11 33 13L36 38C29 40 22 39 18 36Z" fill="#c99a66"/><path d="M20 14l3 22M27 14l3 23" stroke="#8a5a30" stroke-width="1.5"/>'),
raiz:s('<path d="M24 4v12" stroke="#4d7a2a" stroke-width="3"/>'+folha(24,9,-160)+folha(24,9,-20)+'<path d="M24 16C27 24 20 28 24 36C27 41 23 44 22 46M24 24L12 34L9 44M24 28l13 7 3 9M14 33l-6-1M35 35l8-2" stroke="#8a6038" stroke-width="3" fill="none"/>'),
folhas:s(folha(8,40,-60,'#2f6b35')+folha(20,42,-90,'#4ea046')+folha(34,40,-120,'#3f8f3a')),
cesta:s('<path d="M6 22h36l-5 22H11Z" fill="#b5864a" stroke="#7a5528" stroke-width="2"/><path d="M12 22C12 4 36 4 36 22" stroke="#7a5528" stroke-width="3" fill="none"/><path d="M10 30h28M12 37h24M18 22l2 22M30 22l-2 22" stroke="#7a5528" stroke-width="1.3"/>'),
};
/* ordem importa: o primeiro que casar vale */
const R=[
[/acerola/,D.acerola],[/alfafa/,D.alfafa],[/canola/,D.canola],[/caqui/,D.caqui],[/chuchu/,D.chuchu],[/cupuacu/,D.cupuacu],[/\bfigo\b/,D.figo],[/gergelim/,D.gergelim],[/goiaba/,D.goiaba],[/inhame/,D.inhame],[/mamona/,D.mamona],[/maracuja/,D.maracuja],[/\bnoz\b/,D.noz],[/repolho/,D.repolho],[/urucum/,D.urucum],[/pequi.*amendoa/,D.amendoa],[/pequi/,D.pequi],[/marmelo/,D.marmelo],[/graviola/,D.graviola],[/resina/,D.resina],[/\bcaja\b/,D.caja],[/\bumbu\b/,D.umbu],[/mangaba\b/,D.mangaba],
[/andiroba/,D.andiroba],[/copaiba|oleo/,D.oleo],[/angico|barbatimao|\(casca\)/,D.casca],[/ipecacuanha|raiz/,D.raiz],[/jaborandi|folha\)/,D.folhas],[/baru|cumaru|oiticica|tungue|linho|amendoa\)|semente\)/,D.amendoa],[/balata|macaranduba|sorva/,D.borracha],[/cera|carnauba/,'🌴'],[/^outr/,D.cesta],
[/carvao/,D.carvao],[/lenha/,D.lenha],[/madeira|arvores abatidas/,D.tora],
[/borracha|latex|caucho|mangabeira/,D.borracha],
[/castanha.de.caju/,D.castanhaCaju],[/castanha.do.para/,D.castanhaPara],[/\bcaju\b/,D.caju],
[/pinhao/,D.pinhao],[/pinheiro/,'🌲'],
[/cafe/,'☕'],[/dende/,'🌴'],[/algodao/,D.algodao],
[/cana.de.acucar|cana para/,D.cana],[/mandioca/,D.mandioca],[/soja/,D.soja],
[/trigo|aveia|centeio|cevada|triticale|cereais|graos/,D.trigo],[/sorgo/,D.sorgo],[/arroz/,'🍚'],[/milho/,'🌽'],
[/feijao|\bfava\b|ervilha/,'🫘'],[/amendoim/,'🥜'],[/girassol/,'🌻'],
[/cacau/,D.cacau],[/acai|jucara/,D.acai],[/mamao/,D.mamao],[/fumo/,D.fumo],[/abobora/,D.abobora],[/guarana/,D.guarana],[/erva.mate|cha.da.india/,D.erva],[/pimenta.do.reino/,D.pimenta],
[/sisal|juta|malva|\brami\b|piacava|fibra/,D.fibra],
[/ovos/,'🥚'],[/leite/,'🥛'],[/\bmel\b/,'🍯'],[/couro/,D.couro],[/casulo/,D.casulo],[/codorna/,D.codorna],[/^la$/,'🧶'],
[/bovino/,'🐄'],[/bubalino/,'🐃'],[/equino/,'🐎'],[/suino/,'🐖'],[/caprino/,'🐐'],[/ovino/,'🐑'],[/galin/,'🐓'],
[/camarao/,'🦐'],[/ostra|molusco/,'🦪'],
[/peixe|carpa|curimata|dourado|jatuarana|lambari|matrinxa|pacu|piau\b|pintado|pirapitinga|pirarucu|tambac|tambaqui|tilapia|traira|truta|tucunare|alevino/,'🐟'],
[/abacaxi/,'🍍'],[/abacate/,'🥑'],[/banana/,'🍌'],[/laranja|tangerina/,'🍊'],[/limao/,'🍋'],[/\bmaca\b/,'🍎'],[/\bmanga\b/,'🥭'],[/melancia/,'🍉'],[/melao/,'🍈'],[/morango/,'🍓'],[/\bpera\b/,'🍐'],[/pessego/,'🍑'],[/\buva\b/,'🍇'],[/azeitona/,'🫒'],[/coco.da.baia/,'🥥'],
[/batata.doce/,'🍠'],[/batata/,'🥔'],[/cebola/,'🧅'],[/\balho\b/,'🧄'],[/cenoura/,'🥕'],[/alface/,'🥬'],[/tomate/,'🍅'],[/pimentao/,'🫑'],
[/capacidade|armazen/,D.armazem],[/^total/,'📦'],
[/carnauba|babacu|buriti|licuri|palmito|pupunha|tucum|macauba|murumuru/,'🌴']];
const limpa=n=>String(n).replace(/^[\d./]+\s*-?\s*/,'').replace(/\*/g,'');
window.desenho=n=>{const t=limpa(n),k=t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 if(/^outr/.test(k))return D.cesta;
 const m=R.find(r=>r[0].test(k));if(m)return m[1];
 return s(`<text x="24" y="34" text-anchor="middle" font-size="30" font-weight="700" font-family="system-ui,sans-serif" fill="#3d4a42">${(t[0]||'?').toUpperCase()}</text>`)};
})();
