/* ==========================================================
   EDITE SÓ ESTE BLOCO. O resto do arquivo se ajusta sozinho.
   ========================================================== */
const CFG = {
  nome: "Bar Pizzaria BR 242",
  selo: ["BR", "242"],                      // logo em formato de placa; deixe [] para esconder
  slogan: "Pizza, espetinho e cerveja gelada.",
  descricao: "Escolha o tamanho, monte o pedido e finalize no WhatsApp.",
  destaque: "Rodízio de pizzas, só no local",   // faixa amarela; deixe "" para esconder
  whatsapp: "5575983745577",                // DDI + DDD + número, só dígitos
  tiposPedido: ["Retirar no local", "Entrega", "Comer no local"],
  tipoEntrega: "Entrega",                   // quando escolher este, pede rua, bairro e número
  endereco: "Seu endereço aqui",
  horario: "Ter a dom, 18h às 23h",
  instagram: "barpizzabr242",               // sem o @; deixe "" para esconder

  rodizio: {                                // só informação (não vai para o carrinho)
    ativo: true,
    titulo: "Rodízio completo",
    texto: "Servido somente no local. Não é vendido para entrega nem retirada.",
    preco: 45.00,
    texto: "valor por pessoa, com direito a todas as pizzas do cardápio, à vontade."
  },

  cores: {
    fundoTopo: "#3b2416",
    destaque: "#f2b705",
    botao: "#2f6b3f",
    adicionar: "#d7352b"
  },

  // Cada categoria vira uma seção e um link no menu.
  // Categoria com "tamanhos" mostra os botões P/M/G no topo da seção.
  // Item com tamanhos: ["Nome", "Descrição", [preço P, preço M, preço G]]
  // Item sem tamanhos: ["Nome", "Descrição", preço]
  categorias: [
    { titulo: "Pizzas", sub: "Escolha o tamanho nos botões e toque no preço para adicionar.", prefixo: "Pizza",
      tamanhos: [["P", "4 fatias"], ["M", "6 fatias"], ["G", "8 fatias"]],
      itens: [
        ["Mussarela", "Molho de tomate especial, mussarela e orégano", [35, 45, 55]],
        ["Calabresa", "Calabresa, mussarela, azeitonas verdes e pretas e orégano", [35, 45, 55]],
        ["Portuguesa", "Mussarela, presunto, ovos, cebola, azeitona e orégano", [35, 45, 55]],
        ["Quatro queijos", "Mussarela, parmesão, provolone, catupiry e orégano", [35, 45, 55]],
        ["Baiana", "Mussarela, calabresa moída picante, orégano e ovo", [35, 45, 55]],
        ["Frango", "Mussarela, frango desfiado e orégano", [35, 45, 55]],
        ["Frango com catupiry", "Pouca mussarela, frango desfiado, requeijão cremoso e orégano", [35, 45, 55]],
        ["Lombo", "Mussarela, lombinho defumado, requeijão cremoso e orégano", [35, 45, 55]],
        ["Peito de peru", "Mussarela, peito de peru, requeijão cremoso e orégano", [35, 45, 55]],
        ["Atum", "Mussarela, atum, cebola e orégano", [38, 48, 58]],
        ["Pizza de alho", "Mussarela, alho frito e orégano", [35, 45, 55]],
        ["Pesto de rúcula", "Mussarela, rúcula, tomate seco e orégano", [35, 45, 55]],
        ["Tomate seco", "Mussarela, tomate seco e orégano", [38, 48, 58]],
        ["Bacon", "Mussarela, requeijão cremoso e orégano", [35, 45, 55]],
        ["Napolitano", "Mussarela, tomate fatiado, queijo parmesão e orégano", [35, 45, 55]],
        ["Siciliana", "Palmito, champignon, bacon e orégano", [35, 45, 55]],
        ["Camarão", "Mussarela, requeijão cremoso, camarão e orégano", [50, 60, 70]],
        ["Abobrinha", "Mussarela, abobrinha fatiada e refogada, queijo parmesão e orégano", [35, 45, 55]],
        ["Berinjela", "Mussarela, berinjela fatiada, queijo parmesão e orégano", [35, 45, 55]],
        ["Marguerita", "Mussarela, tomate italiano, manjericão fresco, parmesão e orégano", [35, 45, 55]],
        ["Milho", "Mussarela, milho verde, requeijão cremoso e orégano", [35, 45, 55]],
        ["Alho poró", "Mussarela, alho poró refogado e orégano", [35, 45, 55]],
        ["Strogonoff", "Mussarela, estrogonofe, orégano e batata frita", [35, 45, 55]],
        ["Bauru", "Mussarela, tomate italiano fatiado, presunto e orégano", [35, 45, 55]],
        ["Frango à caipira", "Mussarela, frango desfiado, bacon, milho e orégano", [35, 45, 55]],
        ["Palmito", "Mussarela, palmito em cubo e orégano", [35, 45, 55]],
        ["Brócolis", "Mussarela, brócolis, alho frito, requeijão cremoso, bacon e orégano", [35, 45, 55]],
        ["Salame", "Mussarela, salame, catupiry, parmesão e orégano", [38, 45, 55]],
        ["Peperoni", "Mussarela, peperoni, parmesão, catupiry e orégano", [38, 48, 58]],
        ["Toscana", "Mussarela, calabresa, parmesão, catupiry e orégano", [35, 45, 55]],
        ["Carne seca", "Mussarela, carne seca desfiada, catupiry e orégano", [40, 50, 60]],
        ["Salmão", "Mussarela, salmão desfiado, catupiry e orégano", [45, 55, 65]],
        ["Filé mignon", "Mussarela, filé mignon ao molho branco, catupiry e orégano", [35, 45, 55]],
        ["A moda 242", "Mussarela, requeijão cremoso, lombinho, tomate seco, bacon, parmesão e orégano", [42, 52, 62]]
      ]},
    { titulo: "Pizzas doces", sub: "Escolha o tamanho nos botões e toque no preço para adicionar.", prefixo: "Pizza doce",
      tamanhos: [["P", "4 fatias"], ["M", "6 fatias"], ["G", "8 fatias"]],
      itens: [
        ["Chocolate com morango", "Chocolate cremoso e fatia de morango", [30, 40, 50]],
        ["Mista", "Chocolate ao leite cremoso e chocolate branco cremoso", [30, 40, 50]],
        ["Charge", "Doce de leite cremoso, raspas de chocolate e amendoim granulado", [30, 40, 50]],
        ["Banana", "Chocolate branco, banana caramelizada e pitada de canela", [30, 40, 50]],
        ["Prestígio", "Chocolate cremoso, coco ralado e leite condensado", [30, 40, 50]],
        ["Beijinho", "Chocolate branco, leite condensado e coco ralado", [30, 40, 50]],
        ["Romeu e Julieta", "Goiabada cremosa e mussarela", [30, 40, 50]],
        ["Chocolove", "Chocolate ao leite cremoso com sorvete", [30, 40, 50]],
        ["Brigadeiro", "Chocolate cremoso ao leite com granulado", [30, 40, 50]],
        ["M & Ms", "Chocolate ao leite cremoso com M&Ms", [30, 40, 50]]
      ]},
    { titulo: "Espetinhos", sub: "Acompanha farofa, vinagrete e pão de alho.", prefixo: "Espetinho de",
      itens: [
        ["Carne", "", 25], ["Frango", "", 25], ["Misto", "", 25],
        ["Calabresa", "", 25], ["Pernil", "", 25], ["Coração de frango", "", 25]
      ]},
    { titulo: "Batata", sub: "Escolha o tamanho nos botões e toque no preço para adicionar.", prefixo: "",
      tamanhos: [["P", "250g"], ["M", "350g"], ["G", "450g"]],
      itens: [
        ["Batata frita", "", [20, 30, 40]],
        ["Batata com cheddar e bacon", "", [28, 38, 48]]
      ]},
    { titulo: "Bebidas", sub: "", prefixo: "",
      itens: [
        ["Refrigerante lata", "", 7],
        ["Coca-Cola 1 L", "", 12],
        ["Suco natural", "", 9],
        ["Cerveja lata", "", 6],
        ["Cerveja long neck", "", 9],
        ["Cerveja 600 ml", "", 14]
      ]}
  ]
};
/* ================= fim do bloco de edição ================= */

const $ = id => document.getElementById(id);
const brl = v => "R$ " + v.toFixed(2).replace(".", ",");
const R = document.documentElement.style;
R.setProperty("--asf", CFG.cores.fundoTopo); R.setProperty("--yl", CFG.cores.destaque);
R.setProperty("--gr", CFG.cores.botao); R.setProperty("--rd", CFG.cores.adicionar);
document.title = CFG.nome + " · Peça online";
$("nome").textContent = CFG.nome; $("slogan").textContent = CFG.slogan; $("desc").textContent = CFG.descricao;
CFG.selo.length ? $("selo").innerHTML = `<small>${CFG.selo[0]}</small><b>${CFG.selo[1] || ""}</b>` : $("selo").remove();
CFG.destaque ? $("dest").textContent = CFG.destaque : $("dest").remove();
$("cl-tipo").innerHTML = CFG.tiposPedido.map(t => `<option>${t}</option>`).join("");
$("rodape").innerHTML = `${CFG.endereco}<br>${CFG.horario}` + (CFG.instagram ? `<br><a href="https://instagram.com/${CFG.instagram}">@${CFG.instagram}</a>` : "");
$("cl-tipo").onchange = () => { $("campos-entrega").hidden = $("cl-tipo").value !== CFG.tipoEntrega; };

const items = {}, cart = {}, tam = {};   // tam[i] = tamanho escolhido na categoria i (0 = P, 1 = M, 2 = G)
let menu = "";
if (CFG.rodizio.ativo) {
  menu += `<a href="#rodizio">Rodízio</a>`;
  $("rod").innerHTML = `<section id="rodizio"><h2>Rodízio</h2><div class="rod"><h3>${CFG.rodizio.titulo}</h3><p>${CFG.rodizio.texto}</p><p class="pr" style="font-size:20px;margin-top:10px">${brl(CFG.rodizio.preco)} por pessoa</p></div></section>`;
}
$("cats").innerHTML = CFG.categorias.map((c, i) => { menu += `<a href="#c${i}">${c.titulo}</a>`; return `<section id="c${i}"></section>`; }).join("");
$("menu").innerHTML = menu + `<a href="#dados">Seus dados</a>`;

CFG.categorias.forEach((c, i) => {
  tam[i] = 0;
  const pre = c.prefixo ? c.prefixo + " " : "";
  c.itens.forEach((it, j) => {
    if (c.tamanhos) c.tamanhos.forEach((t, k) => { items[`${i}-${j}-${k}`] = { n: `${pre}${it[0]} (${t[0]}${t[1] ? " · " + t[1] : ""})`, p: it[2][k] }; });
    else items[`${i}-${j}`] = { n: pre + it[0], p: it[2] };
  });
  renderCat(i);
});

// Desenha uma categoria: barra de tamanhos (se tiver) + lista com o preço do tamanho escolhido
function renderCat(i) {
  const c = CFG.categorias[i];
  let h = `<h2>${c.titulo}</h2><p class="sub">${c.sub || "&nbsp;"}</p>`;
  if (c.tamanhos) {
    h += `<div class="seletor-tamanhos" role="group" aria-label="Tamanho">` + c.tamanhos.map((t, k) =>
      `<button class="btn-tam${k === tam[i] ? " ativo" : ""}" data-tam="${k}" aria-pressed="${k === tam[i]}"><strong>${t[0]}</strong><small>${t[1] || "&nbsp;"}</small></button>`).join("") + `</div>`;
  }
  h += c.itens.map((it, j) => {
    const id = c.tamanhos ? `${i}-${j}-${tam[i]}` : `${i}-${j}`;
    return `<div class="it"><div><h3>${it[0]}</h3>${it[1] ? `<p>${it[1]}</p>` : ""}${c.tamanhos ? `<span class="nota" data-nota="${i}-${j}"></span>` : ""}</div><div class="q" data-id="${id}"></div></div>`;
  }).join("");
  $("c" + i).innerHTML = h;
  $("c" + i).querySelectorAll("[data-id]").forEach(e => ctl(e.dataset.id));
}
function nota(i, j) {
  const e = document.querySelector(`[data-nota="${i}-${j}"]`); if (!e) return;
  const l = CFG.categorias[i].tamanhos.map((t, k) => cart[`${i}-${j}-${k}`] ? `${t[0]} ×${cart[`${i}-${j}-${k}`]}` : "").filter(Boolean);
  e.textContent = l.length ? "No carrinho: " + l.join(" · ") : "";
}
function ctl(id) {
  const el = document.querySelector(`[data-id="${id}"]`); if (!el) return;
  const n = cart[id] || 0, x = items[id];
  el.innerHTML = n
    ? `<span class="pp">${brl(x.p)}</span><button aria-label="Tirar ${x.n}" data-d="-1">−</button><span>${n}</span><button class="a" aria-label="Adicionar ${x.n}" data-d="1">+</button>`
    : `<button class="padd" aria-label="Adicionar ${x.n}" data-d="1">${brl(x.p)} +</button>`;
  const p = id.split("-"); if (p.length === 3) nota(p[0], p[1]);
}
document.addEventListener("click", e => {
  const bt = e.target.closest("[data-tam]");
  if (bt) {
    const i = +bt.closest("section").id.slice(1); tam[i] = +bt.dataset.tam; renderCat(i);
    $("c" + i).querySelector(`[data-tam="${tam[i]}"]`).focus(); return;
  }
  const b = e.target.closest("[data-d]"); if (!b) return;
  const id = b.closest("[data-id]").dataset.id;
  cart[id] = Math.max(0, (cart[id] || 0) + +b.dataset.d); ctl(id); up();
  const f = document.querySelector(`[data-id="${id}"] [data-d="1"]`); if (f) f.focus();
});
function up() {
  let t = 0, c = 0;
  for (const id in cart) { t += cart[id] * items[id].p; c += cart[id]; }
  $("tot").textContent = brl(t);
  $("cnt").textContent = c ? c + (c > 1 ? " itens" : " item") : "Carrinho vazio";
  $("go").disabled = !c;
}
function falta(id, msg) { const e = $(id); e.focus(); e.placeholder = msg; return false; }
$("go").onclick = () => {
  const nome = $("cl-nome").value.trim(), tipo = $("cl-tipo").value, obs = $("cl-obs").value.trim();
  const rua = $("cl-end").value.trim(), bairro = $("cl-bairro").value.trim(), num = $("cl-num").value.trim();
  const pag = $("cl-pagamento").value;
  const entrega = tipo === CFG.tipoEntrega;
  if (!nome) return falta("cl-nome", "Digite seu nome para continuar");
  if (entrega && !rua) return falta("cl-end", "Digite a rua para a entrega");
  if (entrega && !bairro) return falta("cl-bairro", "Digite o bairro para a entrega");
  if (entrega && !num) return falta("cl-num", "Digite o número da casa");
  if (!pag) { $("cl-pagamento").focus(); alert("Selecione a forma de pagamento"); return; }
  let m = `Olá! Pedido de ${nome}:\n`, t = 0;
  for (const id in cart) if (cart[id]) { m += `• ${cart[id]}x ${items[id].n}\n`; t += cart[id] * items[id].p; }
  m += `\nTotal: ${brl(t)}\n${tipo}` + (entrega ? `\nEndereço: ${rua}, nº ${num}\nBairro: ${bairro}` : "") + `\nPagamento: ${pag}` + (obs ? `\nObs: ${obs}` : "");
  window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(m)}`, "_blank");
};