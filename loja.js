/* A loja organiza-se por tipo de produto. Este ficheiro é público: não pôr aqui nada sobre quem faz cada peça. */
const TIPOS = [
  { id: "termicos", nome: "Sacos térmicos", texto: "Sacos de tecido para aquecer e usar onde sabe bem o calor. Há em formato de almofada e em formato comprido, para o pescoço e os ombros." },
  { id: "sabonetes", nome: "Sabonetes", texto: "Sabonetes artesanais, cortados e embrulhados à mão. Bons para a casa de banho e para lembranças." },
  { id: "texteis", nome: "Têxteis bordados", texto: "Peças para a casa, para o bebé e para o dia a dia, que podem levar um nome bordado." },
];
/* "b" diz onde o nome é bordado, em coordenadas de uma imagem de 1200 x 1200. */
const PRODUTOS = [
  { id: "termico-azevinho", nome: "Saco térmico Azevinho", cat: "termicos", preco: 15, frase: "Formato almofada, com costura ao meio", texto: "Saco térmico em tecido estampado com azevinho. A costura ao meio mantém o enchimento no lugar e deixa-o dobrar.", ficha: { Formato: "Almofada, dividida em duas partes", Padrão: "Azevinho", Medida: "Por confirmar", Enchimento: "Por confirmar", "Como aquecer": "Por confirmar" } },
  { id: "termico-cervical", nome: "Saco térmico Dente-de-leão", cat: "termicos", preco: 18, frase: "Formato comprido, para pescoço e ombros", texto: "Saco térmico comprido, em tecido cinzento com dentes-de-leão brancos. Pousa-se à volta do pescoço ou sobre os ombros.", ficha: { Formato: "Comprido, dividido ao meio", Padrão: "Dentes-de-leão", Medida: "Por confirmar", Enchimento: "Por confirmar", "Como aquecer": "Por confirmar" } },
  { id: "sabonete-azeite", nome: "Sabonete de azeite", cat: "sabonetes", exemplo: true, preco: 5, frase: "Suave, sem corantes", texto: "Sabonete de exemplo, para mostrar como fica a página. A fotografia, os ingredientes e o peso entram quando chegarem.", ficha: { Peso: "Por confirmar", Ingredientes: "Por confirmar" } },
  { id: "sabonete-alfazema", nome: "Sabonete de alfazema", cat: "sabonetes", exemplo: true, preco: 5, frase: "Com flor de alfazema", texto: "Sabonete de exemplo, para mostrar como fica a página. A fotografia, os ingredientes e o peso entram quando chegarem.", ficha: { Peso: "Por confirmar", Ingredientes: "Por confirmar" } },
  { id: "sabonete-aveia", nome: "Sabonete de aveia e mel", cat: "sabonetes", exemplo: true, preco: 5, frase: "Com flocos de aveia", texto: "Sabonete de exemplo, para mostrar como fica a página. A fotografia, os ingredientes e o peso entram quando chegarem.", ficha: { Peso: "Por confirmar", Ingredientes: "Por confirmar" } },
  { id: "almofada", nome: "Almofada Ramo", cat: "texteis", exemplo: true, tec: true, preco: 42, frase: "Capa de linho com ramo bordado", texto: "Capa de almofada em linho, com um ramo bordado e o nome por baixo. Fecha atrás com botões.", ficha: { Medida: "45 × 45 cm", Tecido: "Linho", Inclui: "Capa, sem enchimento" }, b: { x: 588, y: 832, larg: 540, alt: 168, rot: -0.045 } },
  { id: "manta", nome: "Manta de bebé", cat: "texteis", exemplo: true, tec: true, preco: 48, frase: "Com o nome do bebé", texto: "Uma manta leve para o berço ou para o carrinho, com o nome entre dois ramos.", ficha: { Medida: "80 × 100 cm", Tecido: "Linho e algodão", Inclui: "Manta dobrada em caixa" }, b: { x: 603, y: 712, larg: 600, alt: 190, rot: -0.03 } },
  { id: "guardanapos", nome: "Guardanapos de linho", cat: "texteis", exemplo: true, tec: true, preco: 32, frase: "Conjunto de quatro", texto: "Quatro guardanapos com pesponto à volta e um ramo no canto. Ficam bem com o nome de família.", ficha: { Medida: "40 × 40 cm", Tecido: "Linho", Inclui: "4 guardanapos" }, b: { x: 560, y: 430, larg: 420, alt: 130, rot: 0.12 } },
  { id: "saco", nome: "Saco Jardim", cat: "texteis", exemplo: true, tec: true, preco: 28, frase: "Saco de pano com alças", texto: "Um saco resistente para o dia a dia, com alças cosidas em cruz e bainha reforçada.", ficha: { Medida: "38 × 42 cm", Tecido: "Linho grosso", Inclui: "Bolso interior" }, b: { x: 600, y: 965, larg: 480, alt: 150 } },
];
{
const $ = (i) => document.getElementById(i), P = (id) => PRODUTOS.find((p) => p.id === id), eur = (n) => n.toLocaleString("pt-PT", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + " €";
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const TECIDOS = { natural: ["Linho natural", "#cdbd9f"], verde: ["Verde", "#25493a"], branco: ["Branco", "#ece8df"] };
const FIOS = { verde: ["Verde", "#234a37"], dourado: ["Dourado", "#b98a3e"], bordo: ["Bordô", "#7c2536"], azul: ["Azul", "#2f4f78"], creme: ["Creme", "#f0e6cf"] };
const LETRAS = { manuscrita: "Manuscrita", classica: "Clássica" }, EXTRA = 6, PORTES = 4.5, GRATIS = 60, OFERTA = 3.5, CHAVE = "ec-cesto";
const calmo = matchMedia("(prefers-reduced-motion: reduce)").matches;
let filtro = "tudo", saco = [];
const foto = (p, t) => `img/${p.id}${p.tec ? "-" + t : ""}.webp`;
try { const l = JSON.parse(localStorage.getItem(CHAVE) || "[]"); saco = l.filter((i) => PRODUTOS.some((p) => p.id === i.id) && (!P(i.id).tec || TECIDOS[i.tecido]) && i.q > 0); } catch {}
const preco = (i) => P(i.id).preco + (i.nome ? EXTRA : 0), soma = () => saco.reduce((s, i) => s + preco(i) * i.q, 0);
const limpa = (s) => s.replace(/\s+/g, " ").trimStart().slice(0, 14);
// linha que se lê bem no tecido escolhido
const fioPara = (t, f) => (t === "verde" && ["verde", "azul", "bordo"].includes(f) ? "creme" : t !== "verde" && f === "creme" ? "dourado" : f);
function pinta(cv, p, o) { const c = cv.getContext("2d"), e = cv.width / 1200; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(e, 0, 0, e, 0, 0);
  if (o.nome.trim()) Bordado.nome(o.nome.trim(), { ...p.b, cor: FIOS[o.fio][1], letra: o.letra }).forEach((q) => Bordado.ponto(c, q)); }
const fiosHTML = (at, l = Object.keys(FIOS)) => l.map((k) => `<button type="button" data-fio="${k}" aria-pressed="${k === at}" aria-label="Linha ${FIOS[k][0].toLowerCase()}"><i style="--c:${FIOS[k][1]}"></i></button>`).join("") + `<span>${FIOS[at][0]}</span>`;

// bastidor da entrada: a frase é bordada ponto a ponto, com a agulha à frente
function heroi() {
  const cv = $("cvHeroi"), c = cv.getContext("2d"), ag = $("agulha"); c.clearRect(0, 0, 1200, 1200);
  const l = [["feito", 480, 250, 205], ["à mão", 720, 520, 250]].flatMap(([t, y, larg, alt]) => Bordado.nome(t, { x: 600, y, larg: larg + 120, alt, cor: FIOS.verde[1] }));
  if (calmo) { l.forEach((q) => Bordado.ponto(c, q)); return; }
  const dur = 3000; let t0 = 0, n = 0, X = l[0].x1, Y = l[0].y1; ag.style.opacity = 1;
  const f = (t) => { t0 = t0 || t; const at = Math.min(l.length, Math.ceil((l.length * (t - t0)) / dur)); for (; n < at; n++) Bordado.ponto(c, l[n]);
    const q = l[Math.max(0, n - 1)]; X += (q.x2 - X) * 0.35; Y += (q.y2 - Y) * 0.35; const e = cv.clientWidth / 1200, s = ag.clientWidth; ag.style.transform = `translate(${X * e}px,${Y * e - s - Math.abs(Math.sin(t / 90)) * 12}px)`;
    if (n < l.length) requestAnimationFrame(f); else ag.style.opacity = 0; };
  requestAnimationFrame(f);
}
const tec = (p) => (p.tec ? { manta: "branco", guardanapos: "branco", saco: "verde" }[p.id] || "natural" : ""), EXEMPLO = "Leonor";
function grelha() {
  $("filtros").innerHTML = [{ id: "tudo", nome: "Tudo" }, ...TIPOS].map((c) => `<button type="button" data-cat="${c.id}" aria-pressed="${c.id === filtro}">${c.nome}</button>`).join("");
  $("grelha").innerHTML = TIPOS.filter((t) => filtro === "tudo" || t.id === filtro).map((t) => { const l = PRODUTOS.filter((p) => p.cat === t.id); return `<section class="gp"><header><h3>${t.nome}</h3><p>${t.texto}</p></header><div class="gr n${Math.min(4, Math.max(2, l.length))}">` + l.map((p) => `<a class="ct" href="#p-${p.id}"><div class="peca"><img src="${foto(p, tec(p))}" width="1200" height="1200" loading="lazy" alt="${p.nome}">${p.b ? `<canvas width="640" height="640" data-p="${p.id}"></canvas>` : ""}${p.exemplo ? `<span class="ex">Exemplo</span>` : ""}</div><h3>${p.nome}</h3><p><span>${p.frase}</span><b>${eur(p.preco)}</b></p></a>`).join("") + `</div></section>`; }).join("");
  nomesGrelha();
}
function nomesGrelha() { document.querySelectorAll("#grelha canvas").forEach((cv) => { const p = P(cv.dataset.p); pinta(cv, p, { nome: EXEMPLO, fio: fioPara(tec(p), "verde"), letra: "manuscrita" }); }); }
$("filtros").addEventListener("click", (e) => { const b = e.target.closest("[data-cat]"); if (b) { filtro = b.dataset.cat; grelha(); $("filtros").querySelector(`[data-cat="${filtro}"]`).focus(); } });

// página do produto
let o = null;
function produto(id) {
  const p = P(id); o = { id, tecido: tec(p), nome: "", com: !!p.b, letra: "manuscrita", fio: fioPara(tec(p), "verde"), q: 1 };
  $("vProduto").innerHTML = `<a class="vt" href="#loja">Voltar à loja</a><div class="g"><div class="ga"><div class="peca" id="foto" style="--zx:${p.b ? (p.b.x / 12).toFixed(1) : 50}%;--zy:${p.b ? (p.b.y / 12).toFixed(1) : 55}%"><img id="fotoI" width="1200" height="1200" alt="${p.nome}"><canvas id="fotoC" width="1200" height="1200" role="img"></canvas></div>
  <div class="mi"><button type="button" class="peca" data-z="0" aria-pressed="true" aria-label="Ver a peça inteira"><img alt=""></button><button type="button" class="peca zm" data-z="1" aria-pressed="false" aria-label="Ver de perto" style="--zx:50%;--zy:50%"><img alt=""></button></div></div>
  <div class="if"><h1>${p.nome}</h1><p class="pr" id="preco"></p><p>${p.texto}</p>
  ${p.tec ? `<fieldset><legend>Tecido</legend><div class="op" id="oT">${Object.entries(TECIDOS).map(([k, t]) => `<button type="button" data-t="${k}"><i style="--c:${t[1]}"></i>${t[0]}</button>`).join("")}</div></fieldset>` : ""}
  ${p.b ? `<div class="no"><fieldset><legend>Personalização</legend><div class="op" id="oC"><button type="button" data-c="1">Com nome (+${eur(EXTRA)})</button><button type="button" data-c="0">Sem nome</button></div></fieldset>
  <div id="cxN"><fieldset><legend><label for="nomeP">Nome a bordar</label></legend><input class="cp" id="nomeP" maxlength="14" autocomplete="off" spellcheck="false" value="" placeholder="${EXEMPLO}"><p class="aj">Até 14 letras. Confirme os acentos: é assim que fica bordado.</p></fieldset>
  <fieldset><legend>Letra</legend><div class="op" id="oL">${Object.entries(LETRAS).map(([k, t]) => `<button type="button" data-l="${k}">${t}</button>`).join("")}</div></fieldset><fieldset><legend>Linha</legend><div class="fi" id="oF"></div></fieldset></div></div>` : ""}
  <div class="cr"><div class="qt"><button type="button" data-q="-1" aria-label="Menos uma">−</button><output id="oQ">1</output><button type="button" data-q="1" aria-label="Mais uma">+</button></div><button class="bt" id="junta" type="button"></button></div>
  <dl class="fc">${Object.entries({ ...p.ficha, Prazo: p.b ? "5 a 8 dias úteis" : "2 dias úteis" }).map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join("")}</dl></div></div>`;
  $("nomeP")?.addEventListener("input", (e) => { o.nome = limpa(e.target.value); atual(1); }); atual();
}
function atual() {
  const p = P(o.id), src = foto(p, o.tecido), m = (s, f) => document.querySelectorAll(s).forEach((b) => b.setAttribute("aria-pressed", String(f(b.dataset))));
  if ($("fotoI").getAttribute("src") !== src) document.querySelectorAll("#vProduto img").forEach((i) => (i.src = src));
  if (p.b) { pinta($("fotoC"), p, { ...o, nome: o.com ? o.nome || EXEMPLO : "" }); $("fotoC").setAttribute("aria-label", o.com && o.nome ? `Nome ${o.nome} bordado na peça` : "");
  m("#oT button", (d) => d.t === o.tecido); m("#oC button", (d) => !!+d.c === o.com); m("#oL button", (d) => d.l === o.letra); $("cxN").hidden = !o.com;
  $("oF").innerHTML = fiosHTML(o.fio); }
  $("oQ").textContent = o.q; const v = p.preco + (o.com ? EXTRA : 0);
  $("preco").innerHTML = eur(v) + (v > p.preco ? ` <small>já com o nome bordado</small>` : ""); $("junta").textContent = `Pôr no cesto, ${eur(v * o.q)}`;
}
$("vProduto").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const d = b.dataset;
  if (d.t) { o.tecido = d.t; o.fio = fioPara(d.t, o.fio); } else if (d.c) o.com = !!+d.c; else if (d.l) o.letra = d.l; else if (d.fio) o.fio = d.fio; else if (d.q) o.q = Math.max(1, Math.min(20, o.q + +d.q));
  else if (d.z) { $("foto").classList.toggle("zm", d.z === "1"); document.querySelectorAll(".mi button").forEach((x) => x.setAttribute("aria-pressed", String(x === b))); return; }
  else if (b.id === "junta") { if (o.com && !o.nome.trim()) { $("nomeP").focus(); $("junta").textContent = "Escreva o nome a bordar"; return; } const n = o.com ? o.nome.trim() : "", i = { id: o.id, tecido: o.tecido, nome: n, letra: n ? o.letra : "", fio: n ? o.fio : "", q: o.q }, k = (x) => [x.id, x.tecido, x.nome, x.letra, x.fio].join("|"), j = saco.find((x) => k(x) === k(i)); if (j) j.q += i.q; else saco.push(i); guarda(); $("saco").showModal(); return; }
  atual(); if (d.fio) $("oF").querySelector(`[data-fio=${d.fio}]`).focus(); });

// saco
const totais = (of) => { const s = soma(), p = s >= GRATIS || !s ? 0 : PORTES, x = of ? OFERTA : 0; return { s, p, x, t: s + p + x }; };
const totHTML = (r) => `<div class="tt"><span>Peças</span><span>${eur(r.s)}</span></div>${r.x ? `<div class="tt"><span>Embrulho e cartão</span><span>${eur(r.x)}</span></div>` : ""}<div class="tt"><span>Portes</span><span>${r.p ? eur(r.p) : "Grátis"}</span></div><div class="tt f"><span>Total</span><span>${eur(r.t)}</span></div>`;
const desc = (i) => !P(i.id).tec ? P(i.id).frase : TECIDOS[i.tecido][0] + (i.nome ? `, «${esc(i.nome)}» em ${FIOS[i.fio][0].toLowerCase()}` : ", sem nome");
function guarda() { try { localStorage.setItem(CHAVE, JSON.stringify(saco)); } catch {}
  $("nSaco").textContent = saco.reduce((s, i) => s + i.q, 0);
  $("linhas").innerHTML = saco.length ? saco.map((i, n) => `<div class="it"><div class="peca"><img src="${foto(P(i.id), i.tecido)}" alt=""><canvas width="240" height="240" data-n="${n}"></canvas></div><div><h3>${P(i.id).nome}</h3><p>${desc(i)}</p><div class="qt"><button type="button" data-n="${n}" data-q="-1" aria-label="Menos uma">−</button><output>${i.q}</output><button type="button" data-n="${n}" data-q="1" aria-label="Mais uma">+</button></div><button class="rm" type="button" data-n="${n}" data-r="1">Retirar</button></div><b>${eur(preco(i) * i.q)}</b></div>`).join("") : `<p class="vz0">Ainda não tem peças no cesto.</p>`;
  document.querySelectorAll("#linhas canvas").forEach((c) => { const i = saco[c.dataset.n]; if (i.nome) pinta(c, P(i.id), i); });
  const r = totais(false), falta = GRATIS - r.s; $("totais").innerHTML = saco.length ? totHTML(r) + (falta > 0 ? `<p class="aj">Faltam ${eur(falta)} para ter portes grátis.</p>` : "") + `<a class="bt" id="irFinal" href="#finalizar" style="width:100%;margin-top:14px">Fazer o pedido</a>` : `<a class="bt" id="irFinal" href="#loja" style="width:100%">Ver a loja</a>`; resumo(); }
function resumo() { $("resumo").innerHTML = saco.map((i) => `<div class="tt" style="gap:16px"><span>${i.q} × ${P(i.id).nome}<br><small>${desc(i)}</small></span><span>${eur(preco(i) * i.q)}</span></div>`).join("") + totHTML(totais($("fOferta").checked)); }
$("linhas").addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; const i = saco[b.dataset.n]; if (b.dataset.r || i.q + +b.dataset.q < 1) saco.splice(b.dataset.n, 1); else i.q += +b.dataset.q; guarda(); });
$("abreSaco").addEventListener("click", () => $("saco").showModal()); $("fechaSaco").addEventListener("click", () => $("saco").close());
$("saco").addEventListener("click", (e) => { if (e.target === $("saco") || e.target.id === "irFinal") $("saco").close(); });
$("fOferta").addEventListener("change", () => { $("cxMsg").hidden = !$("fOferta").checked; resumo(); });
$("form").addEventListener("submit", (e) => { e.preventDefault(); const mau = [...$("form").querySelectorAll("[required]")].find((i) => !i.value.trim() || !i.checkValidity()) || (!/^\d{4}-?\d{3}$/.test($("fCP").value.trim()) && $("fCP"));
  $("erro").hidden = !mau && saco.length > 0; if (!saco.length) { $("erro").textContent = "O cesto está vazio."; return; } if (mau) { $("erro").textContent = `Confirme o campo «${mau.closest("label").firstChild.textContent.trim()}».`; mau.focus(); return; }
  const tel = $("fTel").value.replace(/[\s().-]/g, ""), via = $("form").querySelector("[name=via]:checked").value, total = eur(totais($("fOferta").checked).t), num = "EC-" + String(Math.floor(1000 + Math.random() * 9000));
  if (!/^(\+|00)?\d{9,14}$/.test(tel)) { $("erro").textContent = "Confirme o número de telemóvel: é por aí que o contactamos."; $("erro").hidden = false; $("fTel").focus(); return; }
  const contacto = $("fTel").value.trim(); saco = []; guarda(); $("form").reset(); $("cxMsg").hidden = true; $("form").hidden = true; const d = document.createElement("div"); d.className = "ok"; d.id = "feito"; d.innerHTML = `<h2>Pedido ${num} recebido</h2><p>Vamos contactá-lo por ${via}, para o ${esc(contacto)}, para confirmar as peças e dizer como pagar. O total é de <b>${total}</b>. Guarde o número do pedido: a nossa mensagem traz o mesmo número e o mesmo total.</p><p class="aj">Demonstração: este pedido não foi enviado a ninguém.</p><a class="bt" href="#loja">Voltar à loja</a>`; $("vFinal").querySelector("h1").hidden = $("vFinal").querySelector("h1+p").hidden = true; $("vFinal").append(d); scrollTo(0, 0); });

function rota() { const h = location.hash.slice(1), id = h.startsWith("p-") && P(h.slice(2)) ? h.slice(2) : "", fim = h === "finalizar", ini = !id && !fim; $("vInicio").hidden = !ini; $("vProduto").hidden = !id; $("vFinal").hidden = !fim;
  if (id) produto(id); if (fim) { $("feito")?.remove(); $("form").hidden = $("vFinal").querySelector("h1").hidden = $("vFinal").querySelector("h1+p").hidden = false; resumo(); }
  if (ini && h && $(h)) $(h).scrollIntoView({ behavior: "instant" }); else scrollTo({ top: 0, behavior: "instant" }); }
let convite = null; // o browser avisa quando a loja pode ser instalada; só aí aparece a ligação no rodapé
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); convite = e; $("instala").hidden = false; });
$("instala").addEventListener("click", (e) => { e.preventDefault(); $("instala").hidden = true; convite?.prompt(); convite = null; });
if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});
addEventListener("hashchange", rota); grelha(); guarda(); rota();
Promise.all(['400 60px "Parisienne"', '400 60px "Gilda Display"'].map((f) => document.fonts.load(f, "Aç"))).catch(() => {}).then(() => { nomesGrelha(); if (o && !$("vProduto").hidden) atual(); guarda(); heroi(); });
}
