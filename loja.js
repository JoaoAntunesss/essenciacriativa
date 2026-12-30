/* A loja organiza-se por tipo de produto. Este ficheiro é público: não pôr aqui nada sobre quem faz cada peça. */
const TIPOS = [
  { id: "termicos", cor: "#b9c5a5", des: "flor-ramo.webp", dw: 260, dh: 435, nome: "Sacos térmicos", texto: "Sacos de tecido para aquecer e usar onde sabe bem o calor. Há em formato de almofada e em formato comprido, para o pescoço e os ombros." },
  { id: "sabonetes", cor: "#efc6bf", des: "flor-rosa.webp", dw: 340, dh: 464, nome: "Sabonetes", texto: "Sabonetes artesanais, cortados e embrulhados à mão. Bons para a casa de banho e para lembranças." },
  /* só aparecem quando houver peças destes tipos */
  { id: "bijuteria", cor: "#f0e4c0", des: "flor-grande.webp", dw: 460, dh: 877, nome: "Bijuteria", texto: "Peças para usar no dia a dia ou para oferecer." },
  { id: "decorativos", cor: "#edd38f", des: "flor-ramo.webp", dw: 260, dh: 435, nome: "Artigos decorativos", texto: "Peças para dar um toque pessoal à casa." },
];
/* "b" diz onde o nome é bordado, em coordenadas de uma imagem de 1200 x 1200. */
const PRODUTOS = [
  { id: "termico-azevinho", bem: ["Relaxar as costas e os ombros", "Dar conforto à barriga em dias de período", "Descontrair depois de um dia de esforço", "Aquecer os pés em noites frias"], nome: "Saco térmico Azevinho", cat: "termicos", preco: 15, frase: "Formato almofada, 20 x 25 cm", texto: "Um saco térmico para a barriga, as costas ou os pés, em tecido estampado com azevinho. A costura ao meio mantém o enchimento no lugar e deixa-o dobrar.", ficha: { "Medida": "20 x 25 cm", "Enchimento": "Sementes e ervas aromáticas, como alfazema", "Tecido": "100% algodão", "Tempo a aquecer": "1 a 3 minutos no micro-ondas, nunca mais de 3", Cuidado: "Não molhar. Limpar com um pano húmido e deixar secar" } },
  { id: "termico-cervical", bem: ["Relaxar o pescoço e os ombros", "Descontrair depois de muitas horas ao computador ou ao volante", "Abrandar ao fim do dia, com um calor suave"], nome: "Saco térmico Dente-de-leão", cat: "termicos", preco: 10, frase: "Para pescoço e ombros, 42 x 12 cm", texto: "Um saco térmico comprido, em tecido cinzento com dentes-de-leão brancos. Pousa-se à volta do pescoço ou sobre os ombros.", ficha: { "Medida": "42 x 12 cm", "Enchimento": "Sementes e ervas aromáticas, como alfazema", "Tecido": "100% algodão", "Tempo a aquecer": "1 a 3 minutos no micro-ondas, nunca mais de 3", Cuidado: "Não molhar. Limpar com um pano húmido e deixar secar" } },
  { id: "termico-renas", novo: true, exemplo: true, bem: ["Relaxar as costas e os ombros", "Dar conforto à barriga em dias de período", "Aquecer os pés em noites frias"], nome: "Saco térmico Renas", cat: "termicos", preco: 15, frase: "Formato almofada, 20 x 25 cm", texto: "Um saco térmico para a barriga, as costas ou os pés, em tecido de inverno com renas, corações e xadrez vermelho. A costura ao meio deixa-o dobrar.", ficha: { "Medida": "20 x 25 cm", "Enchimento": "Sementes e ervas aromáticas, como alfazema", "Tecido": "100% algodão", "Tempo a aquecer": "1 a 3 minutos no micro-ondas, nunca mais de 3", Cuidado: "Não molhar. Limpar com um pano húmido e deixar secar" } },
  { id: "termico-comprido-azevinho", novo: true, exemplo: true, bem: ["Relaxar o pescoço e os ombros", "Descontrair depois de muitas horas ao computador ou ao volante", "Abrandar ao fim do dia, com um calor suave"], nome: "Saco térmico comprido Azevinho", cat: "termicos", preco: 10, frase: "Formato comprido, 42 x 12 cm", texto: "Um saco térmico comprido, em tecido estampado com azevinho. Pousa-se à volta do pescoço ou sobre os ombros.", ficha: { "Medida": "42 x 12 cm", "Enchimento": "Sementes e ervas aromáticas, como alfazema", "Tecido": "100% algodão", "Tempo a aquecer": "1 a 3 minutos no micro-ondas, nunca mais de 3", Cuidado: "Não molhar. Limpar com um pano húmido e deixar secar" } },
  { id: "termico-comprido-renas", novo: true, exemplo: true, bem: ["Relaxar o pescoço e os ombros", "Descontrair depois de muitas horas ao computador ou ao volante", "Abrandar ao fim do dia, com um calor suave"], nome: "Saco térmico comprido Renas", cat: "termicos", preco: 10, frase: "Formato comprido, 42 x 12 cm", texto: "Um saco térmico comprido, em tecido de inverno com renas, corações e xadrez vermelho. Pousa-se à volta do pescoço ou sobre os ombros.", ficha: { "Medida": "42 x 12 cm", "Enchimento": "Sementes e ervas aromáticas, como alfazema", "Tecido": "100% algodão", "Tempo a aquecer": "1 a 3 minutos no micro-ondas, nunca mais de 3", Cuidado: "Não molhar. Limpar com um pano húmido e deixar secar" } },
  { id: "sabonete-azeite", ilus: true, bem: ["Lavar a pele com suavidade, todos os dias", "Cuidar da pele sem perfume nem corantes", "Ter um só sabonete para mãos, corpo e rosto"], nome: "Sabonete de azeite", cat: "sabonetes", exemplo: true, preco: 5.5, frase: "Suave, sem corantes", texto: "Um sabonete simples, à base de azeite, sem perfume nem corantes. Cada barra é cortada à mão, por isso há pequenas diferenças entre elas.", ficha: {} },
  { id: "sabonete-laranja", ilus: true, bem: ["Começar o dia com um cheiro fresco a laranja", "Esfoliar levemente, com a casca moída", "Tirar os cheiros da cozinha das mãos"], nome: "Sabonete de laranja", cat: "sabonetes", exemplo: true, preco: 5.5, frase: "Com casca de laranja", texto: "Um sabonete de azeite com casca de laranja, de cheiro fresco. Cada barra é cortada à mão, por isso há pequenas diferenças entre elas.", ficha: {} },
  { id: "sabonete-aveia", ilus: true, bem: ["Lavar com suavidade a pele seca", "Esfoliar levemente, com os flocos de aveia", "Deixar a pele macia ao toque"], nome: "Sabonete de aveia e mel", cat: "sabonetes", exemplo: true, preco: 5.5, frase: "Com flocos de aveia", texto: "Um sabonete de azeite com flocos de aveia e mel. Cada barra é cortada à mão, por isso há pequenas diferenças entre elas.", ficha: {} },
];
{
const $ = (i) => document.getElementById(i), P = (id) => PRODUTOS.find((p) => p.id === id), eur = (n) => n.toLocaleString("pt-PT", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + "\u00a0€";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const TECIDOS = { natural: ["Linho natural", "#d8c7a6"], verde: ["Verde", "#4b5e46"], barro: ["Barro", "#b5542f"] };
const FIOS = { verde: ["Verde", "#384a38"], barro: ["Barro", "#b5502f"], mostarda: ["Mostarda", "#cf9232"], azul: ["Azul", "#2f4f78"], creme: ["Creme", "#f3e8d0"] };
const LETRAS = { manuscrita: "Manuscrita", classica: "Clássica" }, CHAVE = "ec-cesto2";
let EXTRA = 6, PORTES = 4.5, GRATIS = 60, OFERTA = 3.5, LOJA = null;
let filtro = "tudo", saco = [];
const FOTOS = {}, VAZIA = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'/%3E";
const foto = (p, t, n = 480) => p.fv ? FOTOS[p.id] || VAZIA : `img/${p.id}${p.tec ? "-" + t : ""}-${n}.webp`, esgotado = (p) => typeof p.stock === "number" && p.stock <= 0, cor = (p) => TIPOS.find((t) => t.id === p.cat).cor;
const im = (p, t, tam, x = "") => p.fv ? `<img class="ft" data-f="${esc(p.id)}" src="${foto(p)}" width="480" height="480" ${x}>` : `<img src="${foto(p, t)}" srcset="${foto(p, t)} 480w, ${foto(p, t, 960)} 960w" sizes="${tam}" width="480" height="480" ${x}>`;
try { const l = JSON.parse(localStorage.getItem(CHAVE) || "[]"); saco = l.filter((i) => (!P(i.id) || !P(i.id).exemplo) && PRODUTOS.some((p) => p.id === i.id) && (!P(i.id).tec || TECIDOS[i.tecido]) && i.q > 0); } catch {}
const preco = (i) => P(i.id).preco + (i.nome ? EXTRA : 0), soma = () => saco.reduce((s, i) => s + preco(i) * i.q, 0);
const limpa = (s) => s.replace(/\s+/g, " ").trimStart().slice(0, 14);
// linha que se lê bem no tecido escolhido
const fioPara = (t, f) => (t !== "natural" && ["verde", "azul", "barro"].includes(f) ? "creme" : t === "natural" && f === "creme" ? "verde" : f);
// o tamanho distingue peças com o mesmo nome: vem da ficha ou da frase; sem medida, vale o formato
const tam = (p) => { const m = [p.ficha?.Medida, p.ficha?.["Medida e enchimento"], p.frase].join(" ").match(/(\d+(?:,\d+)?)\s*[x×]\s*(\d+(?:,\d+)?)\s*cm/i); return m ? `${m[1]} x ${m[2]} cm` : /comprido/i.test(p.frase || "") ? "Comprido" : ""; };
const tamH = (p) => tam(p) ? ` <span class="tm">${esc(tam(p))}</span>` : "", nomeT = (p) => p.nome + (tam(p) ? `, ${tam(p)}` : "");
const semTam = (p) => { const f = String(p.frase || "").replace(/,?\s*\d+(?:,\d+)?\s*[x×]\s*\d+(?:,\d+)?\s*cm/i, "").trim(); return tam(p) === "Comprido" ? f.replace(/^Formato comprido,?\s*/i, "").replace(/^./, (c) => c.toUpperCase()) || f : f; };
let agulha; // o código e as letras do bordado só se carregam quando se abre uma peça que leva nome
const bordado = () => (agulha ||= Promise.all([window.Bordado ? 0 : new Promise((ok, mau) => { const e = document.createElement("script"); e.src = "bordado.js"; e.onload = ok; e.onerror = mau; document.head.append(e); }), document.fonts.load('400 60px "Parisienne"', "Aç"), document.fonts.load('400 60px "Young Serif"', "Aç")]).catch(() => { agulha = null; }));
async function pinta(cv, p, o) { const vez = (cv.vez = (cv.vez || 0) + 1); if (o.nome.trim()) await bordado(); if (vez !== cv.vez) return; const c = cv.getContext("2d"), e = cv.width / 1200; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(e, 0, 0, e, 0, 0);
  if (o.nome.trim() && window.Bordado) Bordado.nome(o.nome.trim(), { ...p.b, cor: FIOS[o.fio][1], letra: o.letra }).forEach((q) => Bordado.ponto(c, q)); }
const fiosHTML = (at, l = Object.keys(FIOS)) => l.map((k) => `<button type="button" data-fio="${k}" aria-pressed="${k === at}" aria-label="Linha ${FIOS[k][0].toLowerCase()}"><i style="--c:${FIOS[k][1]}"></i></button>`).join("") + `<span>${FIOS[at][0]}</span>`;

const tec = (p) => (p.tec ? { manta: "barro", saco: "verde" }[p.id] || "natural" : ""), EXEMPLO = "Leonor";
function grelha() {
  $("filtros").innerHTML = [{ id: "tudo", nome: "Tudo" }, ...TIPOS.filter((t) => PRODUTOS.some((p) => p.cat === t.id))].map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === filtro}">${esc(c.nome)}</button>`).join("");
  $("grelha").innerHTML = TIPOS.filter((t) => (filtro === "tudo" || t.id === filtro) && PRODUTOS.some((p) => p.cat === t.id)).map((t) => { const td = PRODUTOS.filter((p) => p.cat === t.id), l = td.filter((p) => !p.exemplo), br = td.filter((p) => p.exemplo); return `<section class="gp" style="--c:${t.cor}"><header><h3>${esc(t.nome)}</h3><p>${esc(t.texto)}</p><img src="img/${t.des}" width="${t.dw}" height="${t.dh}" alt="" loading="lazy"></header><div class="gr n${l.length}">` + l.map((p) => `<article class="ct-b"><a class="ct" href="#p-${p.id}"><div class="peca">${im(p, tec(p), l.length === 2 ? "(max-width:820px) 46vw, 430px" : "(max-width:560px) 46vw, 290px", `loading="lazy" decoding="async" alt="${esc(p.nome)}"`)}${esgotado(p) ? `<span class="ex">Esgotado</span>` : p.exemplo ? `<span class="ex">Em breve</span>` : ""}</div><h4>${esc(p.nome)}${tamH(p)}</h4><p><span>${esc(semTam(p))}</span><b>${p.preco ? eur(p.preco) : ""}</b></p></a>${p.exemplo ? `<a class="bt c" href="#p-${p.id}">Ver a peça</a>` : p.b ? `<a class="bt c" href="#p-${p.id}">Escolher</a>` : `<button class="bt" type="button" data-junta="${p.id}" aria-label="Pôr ${esc(nomeT(p))} no cesto" ${esgotado(p) ? "disabled" : ""}>${esgotado(p) ? "Esgotado" : "Pôr no cesto"}</button>`}</article>`).join("") + (br.length ? `<div class="br"><h4>${l.length ? "A chegar" : "Chegam em breve"}</h4><ul>` + br.map((p) => `<li><a href="#p-${p.id}"><div class="peca">${im(p, tec(p), "74px", `loading="lazy" decoding="async" alt=""`)}</div><span>${esc(p.nome)}</span></a></li>`).join("") + `</ul></div>` : "") + `</div></section>`; }).join(""); fotos();
}
$("filtros").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { filtro = b.dataset.cat; grelha(); $("filtros").querySelector(`[data-cat="${filtro}"]`).focus(); } });

// página do produto
let o = null;
function produto(id) {
  const p = P(id); o = { id, tecido: tec(p), nome: "", com: !!p.b, letra: "manuscrita", fio: fioPara(tec(p), "verde"), q: 1 };
  $("vProduto").innerHTML = `<a class="vt" href="#loja">Voltar à loja</a><div class="g"><div class="ga"><div class="peca" id="foto" style="--c:${cor(p)};--zx:${p.b ? (p.b.x / 12).toFixed(1) : 50}%;--zy:${p.b ? (p.b.y / 12).toFixed(1) : 55}%"><img id="fotoI" width="960" height="960" ${p.fv ? `class="ft" data-f="${esc(id)}"` : ""} alt="${esc(p.nome)}">${p.b && !p.fv ? `<canvas id="fotoC" width="1200" height="1200" role="img"></canvas>` : ""}</div><button class="bt c zb" type="button" data-z="1" aria-pressed="false">Ver de perto</button>${p.ilus && !p.fv ? `<p class="aj">Imagem ilustrativa. As fotografias dos sabonetes chegam em breve.</p>` : ""}</div>
  <div class="if"><h1>${esc(p.nome)}</h1>${tam(p) ? `<p class="tg">Tamanho${tamH(p)}</p>` : ""}<p class="pr" id="preco"></p><p>${esc(p.texto)}</p>
  ${p.tec ? `<fieldset><legend>Tecido</legend><div class="op" id="oT">${Object.entries(TECIDOS).map(([k, t]) => `<button type="button" data-t="${k}"><i style="--c:${t[1]}"></i>${t[0]}</button>`).join("")}</div></fieldset>` : ""}
  ${p.b ? `<div class="no"><fieldset><legend>Personalização</legend><div class="op" id="oC"><button type="button" data-c="1">Com nome (+${eur(EXTRA)})</button><button type="button" data-c="0">Sem nome</button></div></fieldset>
  <div id="cxN"><fieldset><legend><label for="nomeP">Nome a bordar</label></legend><input class="cp" id="nomeP" maxlength="14" autocomplete="off" spellcheck="false" value="" placeholder="${EXEMPLO}"><p class="aj">Até 14 letras. Confirme os acentos: é assim que fica bordado.</p></fieldset>
  <fieldset><legend>Letra</legend><div class="op" id="oL">${Object.entries(LETRAS).map(([k, t]) => `<button type="button" data-l="${k}">${t}</button>`).join("")}</div></fieldset><fieldset><legend>Linha</legend><div class="fi" id="oF"></div></fieldset></div></div>` : ""}
  <div class="cr"><div class="qt"><button type="button" data-q="-1" aria-label="Menos uma">−</button><output id="oQ">1</output><button type="button" data-q="1" aria-label="Mais uma">+</button></div><button class="bt" id="junta" type="button"></button></div>${p.exemplo ? "" : `<p class="aj" style="margin-top:12px">Não paga nada agora. Falamos consigo antes, para confirmar a peça e o prazo.</p>`}
  ${p.bem.length ? `<div class="be"><h2>Em que ajuda</h2><ul>${p.bem.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>${p.cat === "termicos" ? `<p class="aj">Não use calor numa lesão recente nem em pele ferida.</p>` : p.cat === "sabonetes" ? `<p class="aj">Veja os ingredientes se tiver alergias e pare de usar se a pele ficar irritada.</p>` : ""}</div>` : ""}
  <dl class="fc">${Object.entries({ Prazo: p.exemplo ? "Disponível em breve" : "Indicamos na mensagem, antes de pagar", ...p.ficha }).map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join("")}</dl></div></div>`;
  $("nomeP")?.addEventListener("input", (e) => { o.nome = limpa(e.target.value); atual(1); }); atual(); fotos();
}
function atual() {
  const p = P(o.id), src = foto(p, o.tecido, 960), m = (s, f) => document.querySelectorAll(s).forEach((b) => b.setAttribute("aria-pressed", String(f(b.dataset))));
  if ($("fotoI").getAttribute("src") !== src) $("fotoI").src = src;
  if (p.b) { if ($("fotoC")) pinta($("fotoC"), p, { ...o, nome: o.com ? o.nome || EXEMPLO : "" }); $("fotoC")?.setAttribute("aria-label", o.com && o.nome ? `Nome ${o.nome} bordado na peça` : "");
  m("#oT button", (d) => d.t === o.tecido); m("#oC button", (d) => !!+d.c === o.com); m("#oL button", (d) => d.l === o.letra); $("cxN").hidden = !o.com;
  $("oF").innerHTML = fiosHTML(o.fio); }
  $("oQ").textContent = o.q; const v = p.preco + (o.com ? EXTRA : 0);
  $("barraP").textContent = p.preco ? eur(v * o.q) : ""; $("preco").innerHTML = !p.preco ? "Preço em breve" : eur(v) + (v > p.preco ? ` <small>já com o nome bordado</small>` : ""); $("junta").disabled = esgotado(p) || !!p.exemplo; $("junta").textContent = p.exemplo ? "Em breve" : esgotado(p) ? "Esgotado" : `Pôr no cesto, ${eur(v * o.q)}`;
}
$("vProduto").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.t) { o.tecido = d.t; o.fio = fioPara(d.t, o.fio); } else if (d.c) o.com = !!+d.c; else if (d.l) o.letra = d.l; else if (d.fio) o.fio = d.fio; else if (d.q) o.q = Math.max(1, Math.min(20, P(o.id).stock ?? 20, o.q + +d.q));
  else if (d.z) { const z = $("foto").classList.toggle("zm"); b.setAttribute("aria-pressed", String(z)); b.textContent = z ? "Ver a peça inteira" : "Ver de perto"; return; }
  else if (b.id === "junta") { if (o.com && !o.nome.trim()) { $("nomeP").focus(); $("junta").textContent = "Escreva o nome a bordar"; return; } const n = o.com ? o.nome.trim() : "", i = { id: o.id, tecido: o.tecido, nome: n, letra: n ? o.letra : "", fio: n ? o.fio : "", q: o.q }; mete(i); return; }
  atual(); if (d.fio) $("oF").querySelector(`[data-fio=${d.fio}]`).focus(); });

// compra direta a partir da loja
function mete(i) { const k = (x) => [x.id, x.tecido, x.nome, x.letra, x.fio].join("|"), j = saco.find((x) => k(x) === k(i)); if (j) j.q = Math.min(20, j.q + i.q); else saco.push(i); guarda(); $("saco").showModal(); }
$("grelha").addEventListener("click", (e) => { const b = e.target.closest("[data-junta]"); if (b) mete({ id: b.dataset.junta, tecido: "", nome: "", letra: "", fio: "", q: 1 }); });
// saco
const totais = (of) => { const s = soma(), p = s >= GRATIS || !s ? 0 : PORTES, x = of ? OFERTA : 0; return { s, p, x, t: s + p + x }; };
const totHTML = (r) => `<div class="tt"><span>Peças</span><span>${eur(r.s)}</span></div>${r.x ? `<div class="tt"><span>Embrulho e cartão</span><span>${eur(r.x)}</span></div>` : ""}<div class="tt"><span>Portes</span><span>${r.p ? eur(r.p) : "Grátis"}</span></div><div class="tt f"><span>Total</span><span>${eur(r.t)}</span></div>`;
const desc = (i) => !TECIDOS[i.tecido] ? esc(semTam(P(i.id))) + (i.nome ? ` Bordar «${esc(i.nome)}»` : "") : TECIDOS[i.tecido][0] + (i.nome ? `, «${esc(i.nome)}» em ${FIOS[i.fio][0].toLowerCase()}` : ", sem nome");
function guarda() { try { localStorage.setItem(CHAVE, JSON.stringify(saco)); } catch {}
  $("nSaco").textContent = saco.reduce((s, i) => s + i.q, 0);
  $("linhas").innerHTML = saco.length ? saco.map((i, n) => `<div class="it"><div class="peca" style="--c:${cor(P(i.id))}"><img ${P(i.id).fv ? `class="ft" data-f="${esc(i.id)}"` : ""} src="${foto(P(i.id), i.tecido)}" width="480" height="480" alt=""><canvas width="240" height="240" data-n="${n}"></canvas></div><div><h3>${esc(P(i.id).nome)}${tamH(P(i.id))}</h3><p>${desc(i)}</p><div class="qt"><button type="button" data-n="${n}" data-q="-1" aria-label="Menos uma">−</button><output>${i.q}</output><button type="button" data-n="${n}" data-q="1" aria-label="Mais uma">+</button></div><button class="rm" type="button" data-n="${n}" data-r="1">Retirar</button></div><b>${eur(preco(i) * i.q)}</b></div>`).join("") : `<p class="vz0">Ainda não tem peças no cesto.</p>`;
  document.querySelectorAll("#linhas canvas").forEach((c) => { const i = saco[c.dataset.n]; if (i.nome && !P(i.id).fv) pinta(c, P(i.id), i); });
  const r = totais(false), falta = GRATIS - r.s; $("totais").innerHTML = saco.length ? totHTML(r) + (falta > 0 ? `<p class="aj">Faltam ${eur(falta)} para ter portes grátis.</p>` : "") + `<a class="bt" id="irFinal" href="#finalizar" style="width:100%;margin-top:14px">Fazer o pedido</a>` : `<a class="bt" id="irFinal" href="#loja" style="width:100%">Ver a loja</a>`; resumo(); fotos(); }
function resumo() { $("resumo").innerHTML = saco.map((i) => `<div class="tt" style="gap:16px"><span>${i.q} × ${esc(P(i.id).nome)}${tamH(P(i.id))}<br><small>${desc(i)}</small></span><span>${eur(preco(i) * i.q)}</span></div>`).join("") + totHTML(totais($("fOferta").checked)); }
$("linhas").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const i = saco[b.dataset.n]; if (b.dataset.r || i.q + +b.dataset.q < 1) saco.splice(b.dataset.n, 1); else i.q += +b.dataset.q; guarda(); });
$("abreSaco").addEventListener("click", () => $("saco").showModal()); $("fechaSaco").addEventListener("click", () => $("saco").close());
$("saco").addEventListener("click", (e) => { if (e.target === $("saco") || e.target.id === "irFinal") $("saco").close(); });
$("fOferta").addEventListener("change", () => { $("cxMsg").hidden = !$("fOferta").checked; resumo(); });
$("form").addEventListener("submit", (e) => { e.preventDefault(); const mau = [...$("form").querySelectorAll("[required]")].find((i) => !i.value.trim() || !i.checkValidity()) || ($("fCP").value.trim() && !/^\d{4}-?\d{3}$/.test($("fCP").value.trim()) && $("fCP"));
  $("erro").hidden = !mau && saco.length > 0; if (!saco.length) { $("erro").textContent = "O cesto está vazio."; return; } if (mau) { $("erro").textContent = `Confirme o campo «${mau.closest("label").firstChild.textContent.trim()}».`; mau.focus(); return; }
  const tel = $("fTel").value.replace(/[\s().-]/g, ""), via = $("form").querySelector("[name=via]:checked").value, v = (i) => $(i).value.trim(), erro = (t) => { $("erro").textContent = t; $("erro").hidden = false; };
  if (!/^(\+|00)?\d{9,14}$/.test(tel)) { erro("Confirme o número de telemóvel: é por aí que o contactamos."); $("fTel").focus(); return; }
  const falta = saco.find((i) => esgotado(P(i.id)) || (typeof P(i.id).stock === "number" && saco.filter((x) => x.id === i.id).reduce((s, x) => s + x.q, 0) > P(i.id).stock)); if (falta) { erro(esgotado(P(falta.id)) ? `«${nomeT(P(falta.id))}» esgotou. Retire a peça do cesto.` : `Só temos ${P(falta.id).stock} de «${nomeT(P(falta.id))}». Mude a quantidade no cesto.`); return; }
  if (saco.length > 12) { erro("Cada pedido leva até 12 peças diferentes. Envie o resto noutro pedido."); return; }
  const b = $("form").querySelector("[type=submit]"); if (b.disabled) return; b.disabled = true; b.textContent = "A enviar…"; $("erro").hidden = true;
  const t = totais($("fOferta").checked).t, dados = { nome: v("fNome"), tel: v("fTel"), via, morada: v("fMorada"), cp: v("fCP"), loc: v("fLoc"), oferta: $("fOferta").checked, msg: $("fOferta").checked ? v("fMsg") : "", itens: saco.map((i) => ({ id: i.id, q: i.q, tec: i.tecido || "", nb: i.nome || "", letra: i.letra || "", fio: i.fio || "" })), visto: Math.round(t * 100) / 100, est: "novo" };
  envia(dados).then((num) => { saco = []; guarda(); $("form").reset(); $("cxMsg").hidden = true; $("form").hidden = true; const d = document.createElement("div"); d.className = "ok"; d.id = "feito"; d.innerHTML = `<h2>Pedido ${num} recebido</h2><p>Vamos contactá-lo por ${via}, para o ${esc(dados.tel)}, para confirmar as peças e dizer como pagar. O total é de <b>${eur(t)}</b>. Guarde o número do pedido: a nossa mensagem traz o mesmo número.</p><a class="bt" href="#loja">Voltar à loja</a>`; $("vFinal").querySelector("h1").hidden = $("vFinal").querySelector("h1+p").hidden = true; $("vFinal").append(d); scrollTo({ top: 0, behavior: "instant" }); },
    (x) => erro(x.message === "403" ? "Não foi possível enviar o pedido. Atualize a página e tente outra vez." : "Não foi possível enviar. Veja a ligação à internet e tente outra vez: o cesto fica guardado.")).finally(() => { b.disabled = false; b.textContent = "Enviar pedido"; }); });

// base de dados: preços, stock e peças vêm do painel. Se não responder, a loja usa a última cópia.
const NUV = "https://firestore.googleapis.com/v1/projects/essencia-criativa-loja/databases/(default)/documents", COPIA = "ec-loja1";
const le = (v) => "mapValue" in v ? leDoc(v.mapValue.fields) : "arrayValue" in v ? (v.arrayValue.values || []).map(le) : "integerValue" in v ? +v.integerValue : "nullValue" in v ? null : Object.values(v)[0], leDoc = (f = {}) => Object.fromEntries(Object.entries(f).map(([k, v]) => [k, le(v)]));
const poe = (x) => typeof x === "string" ? { stringValue: x } : typeof x === "boolean" ? { booleanValue: x } : typeof x === "number" ? (Number.isInteger(x) ? { integerValue: String(x) } : { doubleValue: x }) : Array.isArray(x) ? { arrayValue: { values: x.map(poe) } } : { mapValue: { fields: poeDoc(x) } }, poeDoc = (d) => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, poe(v)]));
async function envia(d) {
  for (let n = 0; n < 5; n++) { const num = "EC-" + (10000 + crypto.getRandomValues(new Uint32Array(1))[0] % 90000);
    const r = await fetch(NUV + ":commit", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ writes: [{ update: { name: `${NUV.slice(NUV.indexOf("projects/"))}/pedidos/${num}`, fields: poeDoc(d) }, updateTransforms: [{ fieldPath: "em", setToServerValue: "REQUEST_TIME" }], currentDocument: { exists: false } }] }) });
    if (r.ok) return num; if (r.status !== 409) throw Error(String(r.status)); }
  throw Error("409");
}
const pedida = {}; function fotos() { document.querySelectorAll("img[data-f]").forEach((e) => { const id = e.dataset.f, p = P(id); if (!p?.fv) return; if (FOTOS[id]) { if (e.getAttribute("src") !== FOTOS[id]) e.src = FOTOS[id]; return; } pedida[id] ||= fetch(`${NUV}/fotos/${encodeURIComponent(id)}`).then((r) => r.json()).then((j) => { const d = j.fields?.d?.stringValue || ""; if (/^data:image\/(jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(d)) { FOTOS[id] = d; fotos(); } }).catch(() => { delete pedida[id]; }); }); }
const TB = TIPOS.slice(), PB = PRODUTOS.slice();
/* medidas e peças que ainda não estão no painel. Quando lá estiverem, vale o que lá estiver. */
const completa = (p) => { const b = PB.find((x) => x.id === p.id); if (b && b.ficha.Medida && /^Indicamos/.test(p.ficha["Medida e enchimento"] || "")) { p.ficha = b.ficha; p.frase = b.frase; } };
function aplica(d) {
  const L = LOJA = d.loja.loja; EXTRA = L.bordar; PORTES = L.portes; GRATIS = L.gratis; OFERTA = L.oferta;
  const antes = o && JSON.stringify(P(o.id));
  TIPOS.splice(0, 9, ...d.loja.tipos.map((t, i) => ({ ...(TB.find((x) => x.id === t.id) || { ...TB[i % 3], texto: "" }), id: t.id, nome: t.nome })));
  PRODUTOS.splice(0, 999, ...d.produtos.filter((p) => p.vis && p.tipo !== "texteis").sort((a, b) => a.ord - b.ord).map((p) => { const b = PB.find((x) => x.id === p.id), fv = p.foto && p.foto[0] !== "@" ? p.foto : "", desc = p.desc.trim(); const novo = p.frase !== undefined, lin = (t) => String(t || "").split("\n").map((x) => x.trim()).filter(Boolean), r = { bem: [], ficha: {}, frase: b ? "" : desc.split(/[.\n]/)[0].slice(0, 60), ...b, id: p.id, nome: p.nome, cat: p.tipo, preco: p.preco, stock: p.stock, texto: desc || b?.texto || "", fv, ...(fv || !b ? { tec: false, exemplo: false, fv: fv || "0" } : {}) };
    if (novo) { r.frase = p.frase; r.texto = p.desc.trim(); r.bem = lin(p.bem); r.ficha = Object.fromEntries(lin(p.ficha).map((x) => { const k = x.indexOf(":"); return k > 0 ? [x.slice(0, k).trim(), x.slice(k + 1).trim()] : ["Nota", x]; })); r.exemplo = !!p.breve; r.b = p.bord ? b?.b || { x: 600, y: 660 } : undefined; }
    completa(r); return r; }));
  { const n = PB.filter((x) => x.novo && !d.produtos.some((p) => p.id === x.id)), u = PRODUTOS.findLastIndex((p) => p.cat === "termicos"); if (TIPOS.some((t) => t.id === "termicos")) PRODUTOS.splice(u + 1, 0, ...n); }
  saco = saco.filter((i) => P(i.id) && !P(i.id).exemplo); saco.forEach((i) => { if (i.tecido && !P(i.id).tec) i.tecido = ""; if (!i.tecido && P(i.id).tec) i.tecido = tec(P(i.id)); });
  const c = [L.tel && `<a href="tel:${esc(L.tel.replace(/[^+\d]/g, ""))}">${esc(L.tel)}</a>`, L.mail && `<a href="mailto:${esc(L.mail)}">${esc(L.mail)}</a>`, L.insta && `<a href="https://www.instagram.com/${encodeURIComponent(L.insta.replace(/^.*instagram\.com\/|^@|[/?].*$/g, ""))}" target="_blank" rel="noopener">${esc(L.insta)}</a>`].filter(Boolean).join(""); if (c) $("cont").innerHTML = c;
  $("tPortes").textContent = eur(PORTES); $("tGratis").textContent = eur(GRATIS); $("bOferta").textContent = $("gOferta").textContent = eur(OFERTA); $("gPortes").textContent = eur(PORTES); $("gGratis").textContent = eur(GRATIS); { const v = PRODUTOS.filter((p) => !p.exemplo && !esgotado(p) && p.preco).map((p) => p.preco); $("desde").textContent = v.length ? `, desde ${eur(Math.min(...v))}` : ""; }
  $("fecho").hidden = L.aberta; $("fecho").textContent = L.aviso; $("form").querySelector("[type=submit]").hidden = !L.aberta; $("fecho2").hidden = L.aberta; $("fecho2").textContent = L.aviso;
  grelha(); guarda(); const h = location.hash.slice(1); if (h.startsWith("p-")) { if (!P(h.slice(2))) rota(); else if (!o || o.id !== h.slice(2) || $("vProduto").hidden) rota(); else if (antes !== JSON.stringify(P(o.id)) && !o.nome && o.q === 1) produto(o.id); else { if (!P(o.id).tec) o.tecido = ""; atual(); } }
}
async function atualiza() {
  try { const [a, b] = await Promise.all([fetch(NUV + "/loja/publica"), fetch(NUV + "/produtos?pageSize=200")]); if (!a.ok || !b.ok) return; const d = { loja: leDoc((await a.json()).fields), produtos: ((await b.json()).documents || []).map((x) => ({ id: x.name.split("/").pop(), ...leDoc(x.fields) })) }; if (!d.loja.loja || !d.produtos.length) return;
    const t = JSON.stringify(d); let velho = ""; try { velho = localStorage.getItem(COPIA); localStorage.setItem(COPIA, t); } catch {} if (t !== velho || !LOJA) aplica(d); } catch {}
}

const olho = new IntersectionObserver((l) => l.forEach((x) => { $("barra").hidden = x.isIntersecting || $("vProduto").hidden || $("junta")?.disabled || x.target !== $("junta"); }));
$("barra").querySelector("button").addEventListener("click", () => $("junta")?.click());
if (location.hostname.endsWith("github.io")) $("gestao").href = "https://essencia-criativa-loja.web.app/painel/";
function rota() { olho.disconnect(); $("barra").hidden = true; const h = location.hash.slice(1), id = h.startsWith("p-") && P(h.slice(2)) ? h.slice(2) : "", fim = h === "finalizar", ini = !id && !fim; $("vInicio").hidden = !ini; $("vProduto").hidden = !id; $("vUso").hidden = !id || P(id).cat !== "termicos"; $("vFinal").hidden = !fim;
  if (id) { produto(id); olho.observe($("junta")); } if (fim) { $("feito")?.remove(); $("form").hidden = $("vFinal").querySelector("h1").hidden = $("vFinal").querySelector("h1+p").hidden = false; resumo(); }
  if (ini && h && $(h)) { if ($(h).matches("details")) $(h).open = true; $(h).scrollIntoView({ behavior: "instant" }); } else scrollTo({ top: 0, behavior: "instant" }); }
let convite = null; // o browser avisa quando a loja pode ser instalada; só aí aparece a ligação no rodapé
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); convite = e; $("instala").hidden = false; });
$("instala").addEventListener("click", (e) => { e.preventDefault(); $("instala").hidden = true; convite?.prompt(); convite = null; });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
addEventListener("hashchange", rota); { let d = null; try { d = JSON.parse(localStorage.getItem(COPIA)); } catch {} if (d) try { aplica(d); } catch { LOJA = null; } if (!LOJA) { grelha(); guarda(); } rota(); }
atualiza(); document.addEventListener("visibilitychange", () => { if (!document.hidden) atualiza(); });
}
