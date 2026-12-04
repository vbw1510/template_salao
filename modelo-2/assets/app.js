/* ==========================================================
   Motor do Salão · Modelo 2 (Moderno) · Botazzo.Net
   Lê o mesmo window.SITE do Modelo 1.
   ========================================================== */
(function () {
  const S = window.SITE;
  if (!S) { document.body.textContent = 'config.js não encontrado.'; return; }

  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const enfase = (t) => esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>');
  const zap = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg || '')}`;
  const foto = (url, alt = '', classeImg = '') => `<div class="foto">${url ? `<img src="${esc(url)}" alt="${esc(alt)}" class="${classeImg}" loading="lazy" onerror="this.remove()">` : ''}</div>`;
  const svgZap = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.4c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.9-1.4-1.3-3-1.3-4.6C3.5 7.3 7.3 3.6 12 3.6s8.5 3.8 8.5 8.4-3.8 8.2-8.5 8.2z"/></svg>';

  document.title = `${S.nome} ${S.subtitulo || ''} | ${S.slogan || ''}`;
  document.querySelector('meta[name="description"]').content = S.descricao || '';
  if (S.corDestaque) document.documentElement.style.setProperty('--cor', S.corDestaque);
  if (S.preview) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.appendChild(m); }

  const chaves = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const nomesDia = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const F = S.funcionamento || {};
  const hojeI = new Date().getDay();
  const msgPadrao = `Olá! Vim pelo site e gostaria de agendar no ${S.nome} 💜`;
  const h = S.hero || {};
  const logo = S.logo ? `<img src="${esc(S.logo)}" alt="${esc(S.nome)}">` : `<i>✦</i>${esc(S.nome)}`;
  const todos = S.servicos.flatMap((c) => c.itens.map((s) => ({ ...s, categoria: c.categoria })));

  const faq = S.faq || [
    { p: 'Preciso agendar ou posso chegar na hora?', r: 'Trabalhamos com hora marcada para você não esperar. Se tiver um horário livre, atendemos na hora também, é só chamar no WhatsApp.' },
    { p: 'Quais formas de pagamento vocês aceitam?', r: 'Pix, dinheiro e cartões de débito e crédito. Serviços maiores podem ser parcelados no cartão.' },
    { p: 'Os preços da tabela são fixos?', r: 'São valores "a partir de". O preço final depende do comprimento e do volume do cabelo, e a gente sempre confirma antes de começar.' },
    { p: 'E se eu precisar desmarcar?', r: 'Sem problema! Só pedimos que avise pelo WhatsApp com pelo menos 2 horas de antecedência.' }
  ];

  const html = [];
  if (S.preview) html.push(`<div class="faixa-previa">✨ Prévia exclusiva para ${esc(S.nome)} · feita por Botazzo.Net</div>`);

  html.push(`
  <nav class="nav" id="nav"><div class="container">
    <a href="#topo" class="logo">${logo}</a>
    <div class="links" id="links"><a href="#servicos">Serviços</a><a href="#resultados">Resultados</a><a href="#insta">Trabalhos</a><a href="#equipe">Equipe</a><a href="#duvidas">Dúvidas</a><a href="#contato">Contato</a></div>
    <a href="#agendar" class="botao roxo">Agendar</a>
    <button class="menu-btn" id="menuBtn" aria-label="Menu">☰</button>
  </div></nav>

  <header class="container bento" id="topo">
    <div class="bloco bloco-titulo revelar">
      <div>
        <span class="etiqueta">${esc(S.slogan)}</span>
        <h1>${enfase(h.titulo)}</h1>
        <p>${esc(h.texto)}</p>
        <div class="acoes"><a href="#agendar" class="botao">Agendar agora</a><a href="#servicos" class="botao branco">Ver preços</a></div>
      </div>
      <div class="clientes"><div class="avatares">${(S.fotosClientes || []).map((f) => foto(f)).join('')}</div><span><b>${esc(S.totalClientes)}</b> clientes felizes</span></div>
    </div>
    <div class="bloco bloco-foto revelar">${foto(h.foto, S.nome)}<div class="selo-foto"><div>${esc(S.nome)}<small>${esc(S.cidade)}</small></div><span>📍</span></div></div>
    <div class="bloco bloco-nota revelar"><div class="estrelas">★★★★★</div><div><strong>${esc(S.notaGoogle)}</strong><small>nota no Google</small></div></div>
    <a href="#agendar" class="bloco bloco-cta revelar"><h3>Agende em 1 minuto pelo WhatsApp</h3><span class="seta">→</span></a>
  </header>

  <div class="faixa"><div class="faixa-trilho">${[...S.valores, ...S.valores, ...S.valores, ...S.valores].map((v) => `<span>✦ ${esc(v)}</span>`).join('')}</div></div>

  <section id="servicos"><div class="container">
    <div class="topo-secao revelar"><div><span class="etiqueta">Serviços</span><h2>Monte o seu <em>momento</em> de cuidado</h2></div><p>Toque em “+ Agendar” nos serviços que você quer e envie tudo de uma vez. ${esc(S.textoServicos || '')}</p></div>
    <div class="pilulas">${S.servicos.map((c, i) => `<button class="pilula ${i ? '' : 'ativa'}" data-cat="${i}">${esc(c.categoria)}</button>`).join('')}</div>
    <div class="cards-servico" id="cards"></div>
  </div></section>
  <div class="carrinho" id="carrinho"><span id="carrinhoTxt"></span><a href="#agendar" class="botao">Agendar →</a></div>`);

  if (S.antesDepois) {
    const a = S.antesDepois;
    html.push(`
    <section id="resultados" style="padding-top:0"><div class="container ad">
      <div class="ad-texto revelar">
        <span class="etiqueta">Antes e depois</span>
        <h2>${enfase(a.titulo)}</h2>
        ${(a.texto || []).filter((t) => !/arraste/i.test(t)).map((p) => `<p>${esc(p)}</p>`).join('')}
        <div class="chave" id="chave"><span class="marcador"></span><button class="on" data-v="antes">Antes</button><button data-v="depois">Depois</button></div>
      </div>
      <div class="ad-foto revelar" id="adFoto">
        <span class="rotulo" id="adRotulo">Antes</span>
        ${foto(a.depois, 'Depois')}
        <div class="foto antes">${(a.antes || a.depois) ? `<img src="${esc(a.antes || a.depois)}" alt="Antes" class="${a.antes ? '' : 'filtro'}" onerror="this.remove()">` : ''}</div>
      </div>
    </div></section>`);
  }

  if (S.pacote) {
    const p = S.pacote;
    html.push(`
    <section style="padding-top:0"><div class="container">
      <div class="pacote revelar">
        <div>
          <span class="etiqueta">${esc(p.rotulo)}</span>
          <h2>${enfase(p.titulo)}</h2>
          <div class="itens">${p.inclui.map((x) => `<span>✓ ${esc(x)}</span>`).join('')}</div>
        </div>
        <div class="preco-box">
          ${p.validoAte ? '<span class="relogio" id="relogio"></span>' : ''}
          ${p.de ? `<div><s>de ${esc(p.de)}</s></div>` : ''}
          <strong>${esc(p.por)}</strong>
          <a class="botao roxo" href="${zap(`Olá! Quero reservar o pacote "${p.titulo.replace(/\*/g, '')}" (${p.por}) 💜`)}" target="_blank" rel="noopener">Quero esse pacote</a>
        </div>
      </div>
    </div></section>`);
  }

  if (S.galeria?.length) {
    html.push(`
    <section id="insta" style="padding-top:0"><div class="container">
      <div class="insta-topo revelar">
        <div class="insta-avatar"><div>${esc(S.nome[0])}</div></div>
        <div><h3>${S.instagram ? '@' + esc(S.instagram) : esc(S.nome)}</h3><small>Nossos trabalhos mais recentes</small></div>
        ${S.instagram ? `<a class="botao" href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">Seguir no Instagram</a>` : ''}
      </div>
      <div class="insta-grade">${S.galeria.slice(0, 8).map((g, i) => `<a class="revelar" ${S.instagram ? `href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener"` : ''} data-curtidas="${[128, 96, 211, 87, 154, 173, 64, 119][i % 8]}">${foto(g, 'Trabalho do salão')}</a>`).join('')}</div>
    </div></section>`);
  }

  if (S.equipe?.length) {
    html.push(`
    <section id="equipe" style="padding-top:0"><div class="container">
      <div class="topo-secao revelar"><div><span class="etiqueta">Equipe</span><h2>Quem faz a <em>mágica</em></h2></div></div>
      <div class="equipe">${S.equipe.map((m) => `<div class="pro revelar">${foto(m.foto, m.nome)}<h3>${esc(m.nome)}</h3><p>${esc(m.funcao)}</p></div>`).join('')}</div>
    </div></section>`);
  }

  if (S.depoimentos?.length) {
    const horas = ['09:12', '11:40', '14:05', '16:31', '18:02'];
    html.push(`
    <section style="padding-top:0"><div class="container depo">
      <div class="revelar">
        <span class="etiqueta">${esc(S.notaGoogle)} ★ no Google</span>
        <h2>O que as clientes <em>falam</em> pra gente</h2>
        <p>Mensagens de quem já passou por aqui. A melhor propaganda é cliente feliz.</p>
      </div>
      <div class="celular revelar"><div class="tela">
        <div class="tela-topo"><span class="av">${esc(S.nome[0])}</span><div><b>${esc(S.nome)}</b><small>online</small></div></div>
        <div class="conversa" id="conversa">${S.depoimentos.map((d, i) => `
          <div class="balao cliente"><b>${esc(d.nome)}</b>${esc(d.texto)}<small>${horas[i % horas.length]}</small></div>
          ${i === S.depoimentos.length - 1 ? `<div class="balao salao">Obrigada pelo carinho! Esperamos vocês de novo 💜<small>${horas[(i + 1) % horas.length]} ✓✓</small></div>` : ''}`).join('')}
        </div>
      </div></div>
    </div></section>`);
  }

  html.push(`
  <section id="duvidas" style="padding-top:0"><div class="container faq">
    <div class="revelar"><span class="etiqueta">Dúvidas</span><h2>Perguntas <em>frequentes</em></h2><p>Não achou o que procurava? Chama a gente no WhatsApp.</p><a class="botao" href="${zap(msgPadrao)}" target="_blank" rel="noopener">Tirar dúvida no WhatsApp</a></div>
    <div class="perguntas revelar">${faq.map((f, i) => `<details ${i ? '' : 'open'}><summary>${esc(f.p)}</summary><p>${esc(f.r)}</p></details>`).join('')}</div>
  </div></section>

  <section id="agendar" style="padding-top:0"><div class="container">
    <div class="agenda revelar">
      <div>
        <span class="etiqueta">Agendamento</span>
        <h2>Bora marcar o seu horário?</h2>
        <p>Escolha os serviços, o dia e o período. A mensagem vai prontinha para o nosso WhatsApp.</p>
        <div class="horas-lista">${chaves.map((k, i) => `<div class="${i === hojeI ? 'hoje' : ''}"><span>${nomesDia[i]}${i === hojeI ? ' (hoje)' : ''}</span><span>${F[k] ? `${F[k][0]} – ${F[k][1]}` : 'Fechado'}</span></div>`).join('')}</div>
      </div>
      <form class="form" id="form">
        <label>Serviços escolhidos<div class="escolhidos" id="escolhidos"></div></label>
        <label>Adicionar serviço<select id="addServico"><option value="">+ Escolher serviço</option>${S.servicos.map((c) => `<optgroup label="${esc(c.categoria)}">${c.itens.map((s) => `<option>${esc(s.nome)}</option>`).join('')}</optgroup>`).join('')}</select></label>
        <label>Seu nome<input name="nome" required placeholder="Como gosta de ser chamada?"></label>
        <div class="duas">
          ${S.equipe?.length ? `<label>Profissional<select name="prof"><option>Sem preferência</option>${S.equipe.map((m) => `<option>${esc(m.nome)}</option>`).join('')}</select></label>` : ''}
          <label>Dia<input type="date" name="data" required></label>
        </div>
        <label>Período<div class="periodos" id="periodos"><button type="button" class="on">Manhã</button><button type="button">Tarde</button><button type="button">Fim de tarde</button></div></label>
        <button class="botao roxo" type="submit">Enviar no WhatsApp</button>
        <small id="aviso">Confirmamos o horário certinho com você.</small>
      </form>
    </div>
  </div></section>`);

  const mapa = S.mapsQuery || `${S.nome} ${S.endereco} ${S.cidade}`;
  html.push(`
  <section id="contato" style="padding-top:0"><div class="container contato">
    <div class="contato-card revelar">
      <h2>Vem pra cá!</h2>
      <dl><dt>Endereço</dt><dd>${esc(S.endereco)}, ${esc(S.cidade)}</dd></dl>
      <dl><dt>WhatsApp</dt><dd><a href="${zap(msgPadrao)}" target="_blank" rel="noopener">${esc(S.telefoneExibicao)}</a></dd></dl>
      ${S.instagram ? `<dl><dt>Instagram</dt><dd><a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">@${esc(S.instagram)}</a></dd></dl>` : ''}
      <a class="botao" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapa)}" target="_blank" rel="noopener">Abrir no mapa</a>
    </div>
    <div class="mapa revelar"><iframe loading="lazy" title="Mapa" src="https://maps.google.com/maps?q=${encodeURIComponent(mapa)}&z=16&output=embed"></iframe></div>
  </div></section>

  <footer class="rodape"><div class="container">
    <a href="#topo" class="logo">${logo}</a>
    <nav><a href="#servicos">Serviços</a><a href="#insta">Trabalhos</a><a href="#agendar">Agendar</a><a href="#contato">Contato</a></nav>
    <small>© ${new Date().getFullYear()} ${esc(S.nome)} · Site feito por <a href="https://botazzo.net" target="_blank" rel="noopener">Botazzo.Net</a></small>
  </div></footer>
  <a class="zap" href="${zap(msgPadrao)}" target="_blank" rel="noopener" aria-label="WhatsApp">${svgZap}</a>`);

  document.getElementById('app').innerHTML = html.join('');

  // Menu
  const nav = document.getElementById('nav');
  document.getElementById('menuBtn').onclick = () => nav.classList.toggle('aberto');
  document.querySelectorAll('#links a').forEach((a) => (a.onclick = () => nav.classList.remove('aberto')));

  // Serviços selecionados
  const escolhidos = [];
  const cards = document.getElementById('cards');
  const carrinho = document.getElementById('carrinho');
  let catAtual = 0;
  function desenharCards() {
    cards.innerHTML = S.servicos[catAtual].itens.map((s) => `
      <div class="cs"><h3>${esc(s.nome)}</h3>${s.descricao ? `<small>${esc(s.descricao)}</small>` : ''}
        <div class="rodape-cs"><span class="preco">${esc(s.preco)}</span><button class="add ${escolhidos.includes(s.nome) ? 'on' : ''}" data-s="${esc(s.nome)}">${escolhidos.includes(s.nome) ? '✓ Escolhido' : '+ Agendar'}</button></div>
      </div>`).join('');
    cards.querySelectorAll('.add').forEach((b) => (b.onclick = () => alternar(b.dataset.s)));
  }
  function alternar(nome) {
    const i = escolhidos.indexOf(nome);
    if (i >= 0) escolhidos.splice(i, 1); else escolhidos.push(nome);
    desenharCards(); desenharEscolhidos();
  }
  function desenharEscolhidos() {
    const el = document.getElementById('escolhidos');
    el.innerHTML = escolhidos.length ? escolhidos.map((n) => `<span>${esc(n)}<button type="button" data-s="${esc(n)}" aria-label="Remover">✕</button></span>`).join('') : '<em>Nenhum ainda. Escolha abaixo ou na lista de serviços.</em>';
    el.querySelectorAll('button').forEach((b) => (b.onclick = () => alternar(b.dataset.s)));
    carrinho.classList.toggle('visivel', escolhidos.length > 0);
    const precos = escolhidos.map((n) => todos.find((t) => t.nome === n)?.preco).filter(Boolean);
    document.getElementById('carrinhoTxt').textContent = `${escolhidos.length} serviço${escolhidos.length > 1 ? 's' : ''}: ${escolhidos.join(', ')}`;
    void precos;
  }
  document.querySelectorAll('.pilula').forEach((b) => (b.onclick = () => {
    catAtual = +b.dataset.cat;
    document.querySelectorAll('.pilula').forEach((x) => x.classList.toggle('ativa', x === b));
    desenharCards();
  }));
  document.getElementById('addServico').onchange = (e) => { if (e.target.value && !escolhidos.includes(e.target.value)) alternar(e.target.value); e.target.value = ''; };
  desenharCards(); desenharEscolhidos();
  // Esconde o carrinho quando o formulário está na tela
  new IntersectionObserver(([en]) => carrinho.classList.toggle("escondido", en.isIntersecting)).observe(document.getElementById('agendar'));

  // Antes / depois
  const chave = document.getElementById('chave');
  if (chave) {
    const adFoto = document.getElementById('adFoto');
    const mostrar = (v) => {
      chave.classList.toggle('depois', v === 'depois');
      chave.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.v === v));
      adFoto.classList.toggle('mostra-depois', v === 'depois');
      document.getElementById('adRotulo').textContent = v === 'depois' ? 'Depois ✨' : 'Antes';
    };
    chave.querySelectorAll('button').forEach((b) => (b.onclick = () => mostrar(b.dataset.v)));
    let auto = setInterval(() => mostrar(chave.classList.contains('depois') ? 'antes' : 'depois'), 3500);
    chave.addEventListener('click', () => clearInterval(auto), { once: true });
  }

  // Contagem do pacote
  const rel = document.getElementById('relogio');
  if (rel) {
    const fim = new Date(S.pacote.validoAte + 'T23:59:59');
    const tic = () => { const s = Math.max(0, (fim - new Date()) / 1000); rel.textContent = s ? `⏰ Termina em ${Math.floor(s / 86400)}d ${Math.floor(s % 86400 / 3600)}h` : 'Promoção encerrada'; };
    tic(); setInterval(tic, 60000);
  }

  // Depoimentos aparecendo como mensagens
  const baloes = document.querySelectorAll('.balao');
  const conv = document.getElementById('conversa');
  if (conv) new IntersectionObserver(([en], o) => { if (!en.isIntersecting) return; o.disconnect(); baloes.forEach((b, i) => setTimeout(() => b.classList.add('visivel'), 400 + i * 700)); }, { threshold: .3 }).observe(conv);

  // Agendamento
  const form = document.getElementById('form');
  const aviso = document.getElementById('aviso');
  let periodo = 'Manhã';
  form.data.min = new Date().toISOString().slice(0, 10);
  document.querySelectorAll('#periodos button').forEach((b) => (b.onclick = () => { document.querySelectorAll('#periodos button').forEach((x) => x.classList.toggle('on', x === b)); periodo = b.textContent; }));
  form.data.onchange = () => {
    const d = new Date(form.data.value + 'T12:00');
    const f = F[chaves[d.getDay()]];
    aviso.textContent = f ? `${nomesDia[d.getDay()]}: atendemos das ${f[0]} às ${f[1]}.` : `Não abrimos às ${nomesDia[d.getDay()].toLowerCase()}s. Escolha outro dia 💜`;
    aviso.style.color = f ? '' : 'var(--cor)';
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    if (!escolhidos.length) { aviso.textContent = 'Escolha pelo menos um serviço 💜'; aviso.style.color = 'var(--cor)'; return; }
    const d = new Date(form.data.value + 'T12:00');
    if (!F[chaves[d.getDay()]]) { form.data.onchange(); return; }
    const v = Object.fromEntries(new FormData(form));
    const msg = [
      `Olá! Quero agendar no ${S.nome} 💜`,
      `👩 ${v.nome}`,
      `💅 ${escolhidos.join(' + ')}`,
      v.prof ? `✨ Profissional: ${v.prof}` : '',
      `📅 ${d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })}, de preferência ${periodo.toLowerCase()}`
    ].filter(Boolean).join('\n');
    window.open(zap(msg), '_blank');
  };

  const obs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); } }), { threshold: .1 });
  document.querySelectorAll('.revelar').forEach((el) => obs.observe(el));
})();
