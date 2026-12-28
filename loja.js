/* A loja organiza-se por tipo de produto. Este ficheiro é público: não pôr aqui nada sobre quem faz cada peça. */
const TIPOS = [
  { id: "termicos", cor: "#dfa94f", des: "ramo2.svg", dw: 366, dh: 612, nome: "Sacos térmicos", texto: "Sacos de tecido para aquecer e usar onde sabe bem o calor. Há em formato de almofada e em formato comprido, para o pescoço e os ombros." },
  { id: "sabonetes", cor: "#edc7a1", des: "papoila.svg", dw: 495, dh: 675, nome: "Sabonetes", texto: "Sabonetes artesanais, cortados e embrulhados à mão. Bons para a casa de banho e para lembranças." },
  { id: "texteis", cor: "#c9d2b8", des: "flores.svg", dw: 585, dh: 1116, nome: "Têxteis bordados", texto: "Peças para a casa, para o bebé e para o dia a dia, que podem levar um nome bordado." },
];
/* "b" diz onde o nome é bordado, em coordenadas de uma imagem de 1200 x 1200. */
const PRODUTOS = [
  { id: "termico-azevinho", bem: ["Ajuda a", "Relaxar os músculos das costas e dos ombros", "Dar conforto em dias de cólicas menstruais", "Soltar o corpo depois de um dia de esforço", "Aquecer os pés e a barriga em noites frias"], nome: "Saco térmico Azevinho", cat: "termicos", preco: 17, frase: "Formato almofada, com costura ao meio", texto: "Um saco térmico para a barriga, as costas ou os pés, em tecido estampado com azevinho. A costura ao meio mantém o enchimento no lugar e deixa-o dobrar.", ficha: { Medida: "30 × 25 cm", Tecido: "Algodão", Enchimento: "Sementes de trigo", "Tempo a aquecer": "1 a 2 minutos, entre 600 e 900 W", "Também a frio": "30 minutos no congelador, dentro de um saco fechado", Cuidado: "Não molhar. Limpar com um pano húmido e deixar secar" } },
  { id: "termico-cervical", bem: ["Ajuda a", "Relaxar o pescoço e os ombros, por exemplo depois de muitas horas ao computador", "Aliviar a rigidez de uma má posição", "Abrandar ao fim do dia, com um calor suave"], nome: "Saco térmico Dente-de-leão", cat: "termicos", preco: 16, frase: "Formato comprido, para pescoço e ombros", texto: "Um saco térmico comprido, em tecido cinzento com dentes-de-leão brancos. Pousa-se à volta do pescoço ou sobre os ombros.", ficha: { Medida: "50 × 13 cm", Peso: "Cerca de 600 g", Tecido: "Algodão", Enchimento: "Sementes de trigo", "Tempo a aquecer": "1 a 2 minutos, entre 600 e 900 W", "Também a frio": "30 minutos no congelador, dentro de um saco fechado", Cuidado: "Não molhar. Limpar com um pano húmido e deixar secar" } },
  { id: "sabonete-azeite", bem: ["Bom para", "Lavar a pele com suavidade, todos os dias", "Quem prefere sabonetes sem perfume", "Mãos, corpo e rosto"], nome: "Sabonete de azeite", cat: "sabonetes", exemplo: true, preco: 5.5, frase: "Suave, sem corantes", texto: "Um sabonete simples, à base de azeite, sem perfume nem corantes. Cada barra é cortada à mão, por isso há pequenas diferenças entre elas.", ficha: { Peso: "Cerca de 100 g", Ingredientes: "Azeite, água, óleo de coco, hidróxido de sódio", Conservar: "Num prato que escorra, para secar entre banhos" } },
  { id: "sabonete-laranja", bem: ["Bom para", "Um duche fresco, com cheiro a laranja", "Esfoliar levemente, com a casca moída", "Mãos e corpo"], nome: "Sabonete de laranja", cat: "sabonetes", exemplo: true, preco: 5.5, frase: "Com casca de laranja", texto: "Um sabonete de azeite com casca de laranja, de cheiro fresco. Cada barra é cortada à mão, por isso há pequenas diferenças entre elas.", ficha: { Peso: "Cerca de 100 g", Ingredientes: "Azeite, água, óleo de coco, hidróxido de sódio, casca e óleo essencial de laranja", Conservar: "Num prato que escorra, para secar entre banhos" } },
  { id: "sabonete-aveia", bem: ["Bom para", "Pele seca, que pede um sabonete mais suave", "Esfoliar levemente, com os flocos de aveia", "Deixar a pele macia ao toque"], nome: "Sabonete de aveia e mel", cat: "sabonetes", exemplo: true, preco: 5.5, frase: "Com flocos de aveia", texto: "Um sabonete de azeite com flocos de aveia e mel. Cada barra é cortada à mão, por isso há pequenas diferenças entre elas.", ficha: { Peso: "Cerca de 100 g", Ingredientes: "Azeite, água, óleo de coco, hidróxido de sódio, aveia, mel", Conservar: "Num prato que escorra, para secar entre banhos" } },
  { id: "almofada", bem: ["Ideal para", "Dar um toque pessoal à sala ou ao quarto", "Oferecer num casamento, num aniversário ou numa casa nova"], nome: "Almofada Ramo", cat: "texteis", exemplo: true, tec: true, preco: 42, frase: "Capa de linho com ramo bordado", texto: "Capa de almofada em linho, com um ramo bordado e o nome por baixo. Fecha atrás com botões.", ficha: { Medida: "45 × 45 cm", Tecido: "Linho", Inclui: "Capa, sem enchimento", Lavar: "À máquina, a 30 °C, sem secadora" }, b: { x: 588, y: 832, larg: 540, alt: 168, rot: -0.045 } },
  { id: "manta", bem: ["Ideal para", "Aconchegar o bebé ao colo ou no carrinho", "Oferecer num nascimento ou num batizado"], nome: "Manta de bebé", cat: "texteis", exemplo: true, tec: true, preco: 48, frase: "Com o nome do bebé", texto: "Uma manta leve para o colo ou para o carrinho, com o nome entre dois ramos.", ficha: { Medida: "80 × 100 cm", Tecido: "Algodão", Lavar: "À máquina, a 30 °C, sem secadora" }, b: { x: 603, y: 712, larg: 600, alt: 190, rot: -0.03 } },
  { id: "saco", bem: ["Ideal para", "Compras, praia e trabalho, em vez de sacos de plástico", "Oferecer a uma professora, a uma amiga ou à mãe"], nome: "Saco Jardim", cat: "texteis", exemplo: true, tec: true, preco: 28, frase: "Saco de pano com alças", texto: "Um saco resistente para o dia a dia, com alças cosidas em cruz e bainha reforçada.", ficha: { Medida: "38 × 42 cm", Tecido: "Algodão grosso", Lavar: "À máquina, a 30 °C, sem secadora" }, b: { x: 600, y: 965, larg: 480, alt: 150 } },
];
{
const $ = (i) => document.getElementById(i), P = (id) => PRODUTOS.find((p) => p.id === id), eur = (n) => n.toLocaleString("pt-PT", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + "\u00a0€";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const TECIDOS = { natural: ["Linho natural", "#d8c7a6"], verde: ["Verde", "#4b5e46"], barro: ["Barro", "#b5542f"] };
const FIOS = { verde: ["Verde", "#384a38"], barro: ["Barro", "#b5502f"], mostarda: ["Mostarda", "#cf9232"], azul: ["Azul", "#2f4f78"], creme: ["Creme", "#f3e8d0"] };
const LETRAS = { manuscrita: "Manuscrita", classica: "Clássica" }, EXTRA = 6, PORTES = 4.5, GRATIS = 60, OFERTA = 3.5, CHAVE = "ec-cesto2";
let filtro = "tudo", saco = [];
const foto = (p, t, n = 480) => `img/${p.id}${p.tec ? "-" + t : ""}-${n}.webp`, cor = (p) => TIPOS.find((t) => t.id === p.cat).cor;
const im = (p, t, tam, x = "") => `<img src="${foto(p, t)}" srcset="${foto(p, t)} 480w, ${foto(p, t, 960)} 960w" sizes="${tam}" width="480" height="480" ${x}>`;
try { const l = JSON.parse(localStorage.getItem(CHAVE) || "[]"); saco = l.filter((i) => PRODUTOS.some((p) => p.id === i.id) && (!P(i.id).tec || TECIDOS[i.tecido]) && i.q > 0); } catch {}
const preco = (i) => P(i.id).preco + (i.nome ? EXTRA : 0), soma = () => saco.reduce((s, i) => s + preco(i) * i.q, 0);
const limpa = (s) => s.replace(/\s+/g, " ").trimStart().slice(0, 14);
// linha que se lê bem no tecido escolhido
const fioPara = (t, f) => (t !== "natural" && ["verde", "azul", "barro"].includes(f) ? "creme" : t === "natural" && f === "creme" ? "verde" : f);
let agulha; // o código e as letras do bordado só se carregam quando se abre uma peça que leva nome
const bordado = () => (agulha ||= Promise.all([window.Bordado ? 0 : new Promise((ok, mau) => { const e = document.createElement("script"); e.src = "bordado.js"; e.onload = ok; e.onerror = mau; document.head.append(e); }), document.fonts.load('400 60px "Parisienne"', "Aç"), document.fonts.load('400 60px "Young Serif"', "Aç")]).catch(() => { agulha = null; }));
async function pinta(cv, p, o) { const vez = (cv.vez = (cv.vez || 0) + 1); if (o.nome.trim()) await bordado(); if (vez !== cv.vez) return; const c = cv.getContext("2d"), e = cv.width / 1200; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(e, 0, 0, e, 0, 0);
  if (o.nome.trim() && window.Bordado) Bordado.nome(o.nome.trim(), { ...p.b, cor: FIOS[o.fio][1], letra: o.letra }).forEach((q) => Bordado.ponto(c, q)); }
const fiosHTML = (at, l = Object.keys(FIOS)) => l.map((k) => `<button type="button" data-fio="${k}" aria-pressed="${k === at}" aria-label="Linha ${FIOS[k][0].toLowerCase()}"><i style="--c:${FIOS[k][1]}"></i></button>`).join("") + `<span>${FIOS[at][0]}</span>`;

const tec = (p) => (p.tec ? { manta: "barro", saco: "verde" }[p.id] || "natural" : ""), EXEMPLO = "Leonor";
function grelha() {
  $("filtros").innerHTML = [{ id: "tudo", nome: "Tudo" }, ...TIPOS].map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === filtro}">${c.nome}</button>`).join("");
  $("grelha").innerHTML = TIPOS.filter((t) => filtro === "tudo" || t.id === filtro).map((t) => { const l = PRODUTOS.filter((p) => p.cat === t.id); return `<section class="gp" style="--c:${t.cor}"><header><h3>${t.nome}</h3><p>${t.texto}</p><img src="img/${t.des}" width="${t.dw}" height="${t.dh}" alt="" loading="lazy"></header><div class="gr n${l.length}">` + l.map((p) => `<article class="ct-b"><a class="ct" href="#p-${p.id}"><div class="peca">${im(p, tec(p), l.length === 2 ? "(max-width:820px) 46vw, 430px" : "(max-width:560px) 46vw, 290px", `loading="lazy" decoding="async" alt="${p.nome}"`)}${p.exemplo ? `<span class="ex">Exemplo</span>` : ""}</div><h4>${p.nome}</h4><p><span>${p.frase}</span><b>${eur(p.preco)}</b></p></a>${p.b ? `<a class="bt c" href="#p-${p.id}">Escolher</a>` : `<button class="bt c" type="button" data-junta="${p.id}" aria-label="Pôr ${p.nome} no cesto">Pôr no cesto</button>`}</article>`).join("") + `</div></section>`; }).join("");
}
$("filtros").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { filtro = b.dataset.cat; grelha(); $("filtros").querySelector(`[data-cat="${filtro}"]`).focus(); } });

// página do produto
let o = null;
function produto(id) {
  const p = P(id); o = { id, tecido: tec(p), nome: "", com: !!p.b, letra: "manuscrita", fio: fioPara(tec(p), "verde"), q: 1 };
  $("vProduto").innerHTML = `<a class="vt" href="#loja">Voltar à loja</a><div class="g"><div class="ga"><div class="peca" id="foto" style="--c:${cor(p)};--zx:${p.b ? (p.b.x / 12).toFixed(1) : 50}%;--zy:${p.b ? (p.b.y / 12).toFixed(1) : 55}%"><img id="fotoI" width="960" height="960" alt="${p.nome}">${p.b ? `<canvas id="fotoC" width="1200" height="1200" role="img"></canvas>` : ""}</div><button class="bt c zb" type="button" data-z="1" aria-pressed="false">Ver de perto</button></div>
  <div class="if"><h1>${p.nome}</h1><p class="pr" id="preco"></p><p>${p.texto}</p>
  ${p.tec ? `<fieldset><legend>Tecido</legend><div class="op" id="oT">${Object.entries(TECIDOS).map(([k, t]) => `<button type="button" data-t="${k}"><i style="--c:${t[1]}"></i>${t[0]}</button>`).join("")}</div></fieldset>` : ""}
  ${p.b ? `<div class="no"><fieldset><legend>Personalização</legend><div class="op" id="oC"><button type="button" data-c="1">Com nome (+${eur(EXTRA)})</button><button type="button" data-c="0">Sem nome</button></div></fieldset>
  <div id="cxN"><fieldset><legend><label for="nomeP">Nome a bordar</label></legend><input class="cp" id="nomeP" maxlength="14" autocomplete="off" spellcheck="false" value="" placeholder="${EXEMPLO}"><p class="aj">Até 14 letras. Confirme os acentos: é assim que fica bordado.</p></fieldset>
  <fieldset><legend>Letra</legend><div class="op" id="oL">${Object.entries(LETRAS).map(([k, t]) => `<button type="button" data-l="${k}">${t}</button>`).join("")}</div></fieldset><fieldset><legend>Linha</legend><div class="fi" id="oF"></div></fieldset></div></div>` : ""}
  <div class="cr"><div class="qt"><button type="button" data-q="-1" aria-label="Menos uma">−</button><output id="oQ">1</output><button type="button" data-q="1" aria-label="Mais uma">+</button></div><button class="bt" id="junta" type="button"></button></div>
  <div class="be"><h2>${p.bem[0]}</h2><ul>${p.bem.slice(1).map((x) => `<li>${x}</li>`).join("")}</ul>${p.cat === "termicos" ? `<p class="aj">É um conforto, não substitui um tratamento médico. Não use calor numa lesão recente nem em pele ferida. Se a dor continuar, fale com o seu médico.</p>` : p.cat === "sabonetes" ? `<p class="aj">É um produto de higiene, não trata problemas de pele. Veja os ingredientes se tiver alergias e pare de usar se a pele ficar irritada.</p>` : ""}</div>
  <dl class="fc">${Object.entries({ ...p.ficha, Prazo: p.b ? "5 a 8 dias úteis" : "2 dias úteis" }).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl><p class="aj pv">Ficha provisória, com valores habituais neste tipo de peça. Confirmamos os dados certos consigo antes de pagar.</p></div></div>`;
  $("nomeP")?.addEventListener("input", (e) => { o.nome = limpa(e.target.value); atual(1); }); atual();
}
function atual() {
  const p = P(o.id), src = foto(p, o.tecido, 960), m = (s, f) => document.querySelectorAll(s).forEach((b) => b.setAttribute("aria-pressed", String(f(b.dataset))));
  if ($("fotoI").getAttribute("src") !== src) $("fotoI").src = src;
  if (p.b) { pinta($("fotoC"), p, { ...o, nome: o.com ? o.nome || EXEMPLO : "" }); $("fotoC").setAttribute("aria-label", o.com && o.nome ? `Nome ${o.nome} bordado na peça` : "");
  m("#oT button", (d) => d.t === o.tecido); m("#oC button", (d) => !!+d.c === o.com); m("#oL button", (d) => d.l === o.letra); $("cxN").hidden = !o.com;
  $("oF").innerHTML = fiosHTML(o.fio); }
  $("oQ").textContent = o.q; const v = p.preco + (o.com ? EXTRA : 0);
  $("preco").innerHTML = eur(v) + (v > p.preco ? ` <small>já com o nome bordado</small>` : ""); $("junta").textContent = `Pôr no cesto, ${eur(v * o.q)}`;
}
$("vProduto").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.t) { o.tecido = d.t; o.fio = fioPara(d.t, o.fio); } else if (d.c) o.com = !!+d.c; else if (d.l) o.letra = d.l; else if (d.fio) o.fio = d.fio; else if (d.q) o.q = Math.max(1, Math.min(20, o.q + +d.q));
  else if (d.z) { const z = $("foto").classList.toggle("zm"); b.setAttribute("aria-pressed", String(z)); b.textContent = z ? "Ver a peça inteira" : "Ver de perto"; return; }
  else if (b.id === "junta") { if (o.com && !o.nome.trim()) { $("nomeP").focus(); $("junta").textContent = "Escreva o nome a bordar"; return; } const n = o.com ? o.nome.trim() : "", i = { id: o.id, tecido: o.tecido, nome: n, letra: n ? o.letra : "", fio: n ? o.fio : "", q: o.q }; mete(i); return; }
  atual(); if (d.fio) $("oF").querySelector(`[data-fio=${d.fio}]`).focus(); });

// compra direta a partir da loja
function mete(i) { const k = (x) => [x.id, x.tecido, x.nome, x.letra, x.fio].join("|"), j = saco.find((x) => k(x) === k(i)); if (j) j.q = Math.min(20, j.q + i.q); else saco.push(i); guarda(); $("saco").showModal(); }
$("grelha").addEventListener("click", (e) => { const b = e.target.closest("[data-junta]"); if (b) mete({ id: b.dataset.junta, tecido: "", nome: "", letra: "", fio: "", q: 1 }); });
// saco
const totais = (of) => { const s = soma(), p = s >= GRATIS || !s ? 0 : PORTES, x = of ? OFERTA : 0; return { s, p, x, t: s + p + x }; };
const totHTML = (r) => `<div class="tt"><span>Peças</span><span>${eur(r.s)}</span></div>${r.x ? `<div class="tt"><span>Embrulho e cartão</span><span>${eur(r.x)}</span></div>` : ""}<div class="tt"><span>Portes</span><span>${r.p ? eur(r.p) : "Grátis"}</span></div><div class="tt f"><span>Total</span><span>${eur(r.t)}</span></div>`;
const desc = (i) => !P(i.id).tec ? P(i.id).frase : TECIDOS[i.tecido][0] + (i.nome ? `, «${esc(i.nome)}» em ${FIOS[i.fio][0].toLowerCase()}` : ", sem nome");
function guarda() { try { localStorage.setItem(CHAVE, JSON.stringify(saco)); } catch {}
  $("nSaco").textContent = saco.reduce((s, i) => s + i.q, 0);
  $("linhas").innerHTML = saco.length ? saco.map((i, n) => `<div class="it"><div class="peca" style="--c:${cor(P(i.id))}"><img src="${foto(P(i.id), i.tecido)}" width="480" height="480" alt=""><canvas width="240" height="240" data-n="${n}"></canvas></div><div><h3>${P(i.id).nome}</h3><p>${desc(i)}</p><div class="qt"><button type="button" data-n="${n}" data-q="-1" aria-label="Menos uma">−</button><output>${i.q}</output><button type="button" data-n="${n}" data-q="1" aria-label="Mais uma">+</button></div><button class="rm" type="button" data-n="${n}" data-r="1">Retirar</button></div><b>${eur(preco(i) * i.q)}</b></div>`).join("") : `<p class="vz0">Ainda não tem peças no cesto.</p>`;
  document.querySelectorAll("#linhas canvas").forEach((c) => { const i = saco[c.dataset.n]; if (i.nome) pinta(c, P(i.id), i); });
  const r = totais(false), falta = GRATIS - r.s; $("totais").innerHTML = saco.length ? totHTML(r) + (falta > 0 ? `<p class="aj">Faltam ${eur(falta)} para ter portes grátis.</p>` : "") + `<a class="bt" id="irFinal" href="#finalizar" style="width:100%;margin-top:14px">Fazer o pedido</a>` : `<a class="bt" id="irFinal" href="#loja" style="width:100%">Ver a loja</a>`; resumo(); }
function resumo() { $("resumo").innerHTML = saco.map((i) => `<div class="tt" style="gap:16px"><span>${i.q} × ${P(i.id).nome}<br><small>${desc(i)}</small></span><span>${eur(preco(i) * i.q)}</span></div>`).join("") + totHTML(totais($("fOferta").checked)); }
$("linhas").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const i = saco[b.dataset.n]; if (b.dataset.r || i.q + +b.dataset.q < 1) saco.splice(b.dataset.n, 1); else i.q += +b.dataset.q; guarda(); });
$("abreSaco").addEventListener("click", () => $("saco").showModal()); $("fechaSaco").addEventListener("click", () => $("saco").close());
$("saco").addEventListener("click", (e) => { if (e.target === $("saco") || e.target.id === "irFinal") $("saco").close(); });
$("fOferta").addEventListener("change", () => { $("cxMsg").hidden = !$("fOferta").checked; resumo(); });
$("form").addEventListener("submit", (e) => { e.preventDefault(); const mau = [...$("form").querySelectorAll("[required]")].find((i) => !i.value.trim() || !i.checkValidity()) || ($("fCP").value.trim() && !/^\d{4}-?\d{3}$/.test($("fCP").value.trim()) && $("fCP"));
  $("erro").hidden = !mau && saco.length > 0; if (!saco.length) { $("erro").textContent = "O cesto está vazio."; return; } if (mau) { $("erro").textContent = `Confirme o campo «${mau.closest("label").firstChild.textContent.trim()}».`; mau.focus(); return; }
  const tel = $("fTel").value.replace(/[\s().-]/g, ""), via = $("form").querySelector("[name=via]:checked").value, total = eur(totais($("fOferta").checked).t), num = "EC-" + String(Math.floor(1000 + Math.random() * 9000));
  if (!/^(\+|00)?\d{9,14}$/.test(tel)) { $("erro").textContent = "Confirme o número de telemóvel: é por aí que o contactamos."; $("erro").hidden = false; $("fTel").focus(); return; }
  const contacto = $("fTel").value.trim(); saco = []; guarda(); $("form").reset(); $("cxMsg").hidden = true; $("form").hidden = true; const d = document.createElement("div"); d.className = "ok"; d.id = "feito"; d.innerHTML = `<h2>Pedido ${num} recebido</h2><p>Vamos contactá-lo por ${via}, para o ${esc(contacto)}, para confirmar as peças e dizer como pagar. O total é de <b>${total}</b>. Guarde o número do pedido: a nossa mensagem traz o mesmo número e o mesmo total.</p><p class="aj">Demonstração: este pedido não foi enviado a ninguém.</p><a class="bt" href="#loja">Voltar à loja</a>`; $("vFinal").querySelector("h1").hidden = $("vFinal").querySelector("h1+p").hidden = true; $("vFinal").append(d); scrollTo(0, 0); });

function rota() { const h = location.hash.slice(1), id = h.startsWith("p-") && P(h.slice(2)) ? h.slice(2) : "", fim = h === "finalizar", ini = !id && !fim; $("vInicio").hidden = !ini; $("vProduto").hidden = !id; $("vUso").hidden = !id || P(id).cat !== "termicos"; $("vFinal").hidden = !fim;
  if (id) produto(id); if (fim) { $("feito")?.remove(); $("form").hidden = $("vFinal").querySelector("h1").hidden = $("vFinal").querySelector("h1+p").hidden = false; resumo(); }
  if (ini && h && $(h)) $(h).scrollIntoView({ behavior: "instant" }); else scrollTo({ top: 0, behavior: "instant" }); }
let convite = null; // o browser avisa quando a loja pode ser instalada; só aí aparece a ligação no rodapé
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); convite = e; $("instala").hidden = false; });
$("instala").addEventListener("click", (e) => { e.preventDefault(); $("instala").hidden = true; convite?.prompt(); convite = null; });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
addEventListener("hashchange", rota); grelha(); guarda(); rota();
}
