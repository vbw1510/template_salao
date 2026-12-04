/* ==========================================================
   Motor do Template Salão v2 · Botazzo.Net
   ========================================================== */
(function () {
  const S = window.SITE;
  if (!S) { document.body.textContent = 'config.js não encontrado.'; return; }

  const esc = (t) => String(t ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const enfase = (t) => esc(t).replace(/\*(.+?)\*/g, '<em>$1</em>');
  const zap = (msg) => `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg || '')}`;
  const foto = (url, alt = '', classe = '') => `<div class="foto ${classe}">${url ? `<img src="${esc(url)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">` : ''}</div>`;
  const svgZap = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4zM12 2C6.5 2 2 6.5 2 12c0 1.8.5 3.5 1.3 4.9L2 22l5.2-1.4c1.4.8 3.1 1.2 4.8 1.2 5.5 0 10-4.5 10-10S17.5 2 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.1.8.8-3-.2-.3c-.9-1.4-1.3-3-1.3-4.6C3.5 7.3 7.3 3.6 12 3.6s8.5 3.8 8.5 8.4-3.8 8.2-8.5 8.2z"/></svg>';

  document.title = `${S.nome} ${S.subtitulo || ''} | ${S.slogan || ''}`;
  document.querySelector('meta[name="description"]').content = S.descricao || '';
  if (S.corDestaque) document.documentElement.style.setProperty('--cor', S.corDestaque);
  if (S.preview) { const m = document.createElement('meta'); m.name = 'robots'; m.content = 'noindex, nofollow'; document.head.appendChild(m); }

  const chaves = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sab'];
  const nomesDia = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
  const F = S.funcionamento || {};
  const hoje = new Date().getDay();
  const msgPadrao = `Olá! Vim pelo site e gostaria de agendar um horário no ${S.nome}.`;
  const h = S.hero || {};
  const logo = S.logo ? `<img src="${esc(S.logo)}" alt="${esc(S.nome)}">` : `${esc(S.nome)}<small>${esc(S.subtitulo || '')}</small>`;
  const html = [];

  if (S.preview) html.push(`<div class="faixa-previa">✦ Prévia exclusiva para ${esc(S.nome)} · feita por Botazzo.Net ✦</div>`);

  html.push(`
  <nav class="nav" id="nav"><div class="container">
    <div class="nav-esq" id="navEsq"><a href="#servicos">Serviços</a><a href="#resultados">Resultados</a><a href="#galeria">Galeria</a><a href="#equipe">Equipe</a></div>
    <a href="#topo" class="logo">${logo}</a>
    <div class="nav-dir"><a href="#contato">Contato</a><a href="#agendar" class="botao pequeno">Agendar</a></div>
    <button class="menu-btn" id="menuBtn" aria-label="Menu">☰</button>
  </div></nav>

  <header class="hero" id="topo"><div class="container">
    <div class="revelar">
      <span class="sobretitulo">${esc(S.slogan)}</span>
      <h1>${enfase(h.titulo)}</h1>
      <p>${esc(h.texto)}</p>
      <div class="hero-acoes"><a href="#agendar" class="botao">Agendar horário</a><a href="#servicos" class="botao claro">Ver serviços</a></div>
      <div class="prova">
        <div class="avatares">${(S.fotosClientes || []).map((f) => foto(f)).join('')}</div>
        <p><strong>${esc(S.totalClientes)} clientes</strong><br>já se cuidaram com a gente</p>
      </div>
    </div>
    <div class="hero-arte revelar">
      ${foto(h.foto, S.nome, 'arco')}
      ${foto(h.fotoCirculo, 'Nosso espaço', 'circulo')}
      <div class="selo-flutuante um"><span class="icone">★</span><div><strong>${esc(S.notaGoogle)}</strong><small>no Google</small></div></div>
      <div class="selo-flutuante dois"><span class="icone">✂</span><div><strong>Hora marcada</strong><small>sem espera</small></div></div>
      <span class="estrela-deco" style="top:46%;left:12%">✦</span>
    </div>
  </div></header>

  <div class="valores"><div class="container">${(S.valores || []).map((v) => `<span>${esc(v)}</span>`).join('')}</div></div>

  <section id="servicos"><div class="container">
    <div class="cabecalho revelar"><span class="sobretitulo">Nossos serviços</span><h2>Tudo para você se sentir <em>incrível</em></h2><p>Escolha uma categoria para ver os valores.</p></div>
    <div class="categorias">${S.servicos.map((c, i) => `
      <button class="categoria revelar ${i ? '' : 'ativa'}" data-cat="${i}">
        ${foto(c.foto, c.categoria)}
        <h3>${esc(c.categoria)}</h3>
        <small>${c.itens.length} serviços · a partir de ${esc(c.itens[0]?.preco)}</small>
      </button>`).join('')}
    </div>
    <div class="precos revelar">
      <div class="precos-topo"><h3 id="catTitulo"></h3><p>${esc(S.textoServicos || '')}</p></div>
      <div class="preco-lista" id="precoLista"></div>
    </div>
  </div></section>`);

  if (S.antesDepois) {
    const a = S.antesDepois;
    html.push(`
    <section id="resultados" style="background:var(--branco)"><div class="container ad">
      <div class="comparador revelar" id="comparador">
        ${foto(a.depois, 'Depois')}
        ${foto(a.antes || a.depois, 'Antes', `antes ${a.antes ? '' : 'filtro'}`)}
        <span class="tag a">Antes</span><span class="tag d">Depois</span>
        <div class="barra"></div><div class="alca">⟷</div>
      </div>
      <div class="revelar">
        <span class="sobretitulo">Antes e depois</span>
        <h2>${enfase(a.titulo)}</h2>
        ${(a.texto || []).map((p) => `<p>${esc(p)}</p>`).join('')}
        <a href="#agendar" class="botao" style="margin-top:1rem">Quero esse resultado</a>
      </div>
    </div></section>`);
  }

  if (S.pacote) {
    const p = S.pacote;
    html.push(`
    <section><div class="container">
      <div class="pacote revelar">
        ${foto(p.foto, p.titulo)}
        <div class="pacote-info">
          <span class="sobretitulo">${esc(p.rotulo)}</span>
          <h2>${enfase(p.titulo)}</h2>
          <ul>${p.inclui.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
          <div class="pacote-preco">${p.de ? `<s>${esc(p.de)}</s>` : ''}<strong>${esc(p.por)}</strong></div>
          ${p.validoAte ? '<div class="contagem" id="contagem"></div>' : ''}
          <a href="${zap(`Olá! Quero reservar o pacote "${p.titulo.replace(/\*/g, '')}" (${p.por}).`)}" target="_blank" rel="noopener" class="botao">Reservar meu pacote</a>
        </div>
      </div>
    </div></section>`);
  }

  if (S.galeria?.length) {
    html.push(`
    <section id="galeria" style="padding-top:2rem"><div class="container">
      <div class="cabecalho revelar"><span class="sobretitulo">Galeria</span><h2>Nosso <em>trabalho</em></h2>${S.instagram ? `<p>Mais no Instagram <a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener" style="color:var(--cor)">@${esc(S.instagram)}</a></p>` : ''}</div>
      <div class="galeria">${S.galeria.map((g) => `<div class="foto revelar" data-foto="${esc(g)}">${g ? `<img src="${esc(g)}" alt="Trabalho do salão" loading="lazy" onerror="this.remove()">` : ''}</div>`).join('')}</div>
    </div></section>`);
  }

  if (S.equipe?.length) {
    html.push(`
    <section id="equipe" style="background:var(--branco)"><div class="container">
      <div class="cabecalho revelar"><span class="sobretitulo">Equipe</span><h2>Mãos que <em>cuidam</em> de você</h2></div>
      <div class="equipe">${S.equipe.map((m) => `<div class="pro revelar">${foto(m.foto, m.nome)}<h3>${esc(m.nome)}</h3><p>${esc(m.funcao)}</p></div>`).join('')}</div>
    </div></section>`);
  }

  if (S.depoimentos?.length) {
    html.push(`
    <section class="depo"><div class="container depo-caixa revelar">
      <span class="sobretitulo">${esc(S.notaGoogle)} ★ no Google</span>
      <div class="aspas">“</div>
      <div class="depo-slides">${S.depoimentos.map((d, i) => `<div class="depo-slide ${i ? '' : 'ativo'}"><p>${esc(d.texto)}</p><strong>${esc(d.nome)}</strong></div>`).join('')}</div>
      <div class="pontinhos">${S.depoimentos.map((_, i) => `<button class="${i ? '' : 'ativo'}" data-i="${i}" aria-label="Depoimento ${i + 1}"></button>`).join('')}</div>
    </div></section>`);
  }

  html.push(`
  <section class="agenda" id="agendar"><div class="container">
    <div class="revelar">
      <span class="sobretitulo">Agendamento</span>
      <h2>Reserve o seu <em>momento</em></h2>
      <p class="texto">Preencha ao lado e a mensagem chega pronta no nosso WhatsApp. A gente confirma o horário exato com você.</p>
      <ul class="horarios">${chaves.map((k, i) => `<li class="${i === hoje ? 'hoje' : ''}"><span>${nomesDia[i]}${i === hoje ? ' · hoje' : ''}</span><span>${F[k] ? `${F[k][0]} às ${F[k][1]}` : 'Fechado'}</span></li>`).join('')}</ul>
    </div>
    <form class="form revelar" id="form">
      <h3>Agendar pelo WhatsApp</h3>
      <label class="campo"><span>Seu nome</span><input name="nome" required placeholder="Como gosta de ser chamada?"></label>
      <label class="campo"><span>Serviço</span><select name="servico" required><option value="">Escolha um serviço</option>${S.servicos.map((c) => `<optgroup label="${esc(c.categoria)}">${c.itens.map((s) => `<option>${esc(s.nome)}</option>`).join('')}</optgroup>`).join('')}</select></label>
      <div class="duas">
        ${S.equipe?.length ? `<label class="campo"><span>Profissional</span><select name="prof"><option>Sem preferência</option>${S.equipe.map((m) => `<option>${esc(m.nome)}</option>`).join('')}</select></label>` : ''}
        <label class="campo"><span>Data</span><input type="date" name="data" required></label>
      </div>
      <div class="campo"><span>Período preferido</span><div class="periodos" id="periodos"><button type="button" class="periodo sel">Manhã</button><button type="button" class="periodo">Tarde</button><button type="button" class="periodo">Fim de tarde</button></div></div>
      <button class="botao" type="submit">Enviar no WhatsApp</button>
      <small class="aviso" id="aviso">Confirmamos a disponibilidade pelo WhatsApp.</small>
    </form>
  </div></section>`);

  const mapa = S.mapsQuery || `${S.nome} ${S.endereco} ${S.cidade}`;
  html.push(`
  <section class="contato" id="contato"><div class="container">
    <div class="revelar">
      <span class="sobretitulo">Visite-nos</span>
      <h2>Esperamos <em>por você</em></h2>
      <dl><dt>Endereço</dt><dd>${esc(S.endereco)}<br>${esc(S.cidade)}</dd></dl>
      <dl><dt>WhatsApp</dt><dd><a href="${zap(msgPadrao)}" target="_blank" rel="noopener">${esc(S.telefoneExibicao)}</a></dd></dl>
      ${S.instagram ? `<dl><dt>Instagram</dt><dd><a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">@${esc(S.instagram)}</a></dd></dl>` : ''}
      <a class="botao claro" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapa)}" target="_blank" rel="noopener">Como chegar</a>
    </div>
    <div class="mapa revelar"><iframe loading="lazy" title="Mapa" src="https://maps.google.com/maps?q=${encodeURIComponent(mapa)}&z=16&output=embed"></iframe></div>
  </div></section>

  <footer class="rodape"><div class="container">
    <div class="logo">${esc(S.nome)}</div>
    <nav><a href="#servicos">Serviços</a><a href="#galeria">Galeria</a><a href="#agendar">Agendar</a>${S.instagram ? `<a href="https://instagram.com/${esc(S.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ''}</nav>
    <small>© ${new Date().getFullYear()} ${esc(S.nome)} · Site feito por <a href="https://botazzo.net" target="_blank" rel="noopener">Botazzo.Net</a></small>
  </div></footer>
  <a class="zap" href="${zap(msgPadrao)}" target="_blank" rel="noopener" aria-label="WhatsApp">${svgZap}</a>
  <div class="lightbox" id="lightbox"><button aria-label="Fechar">×</button><img alt=""></div>`);

  document.getElementById('app').innerHTML = html.join('');

  // ---------- Navegação ----------
  const nav = document.getElementById('nav');
  addEventListener('scroll', () => nav.classList.toggle('sombra', scrollY > 30), { passive: true });
  document.getElementById('menuBtn').onclick = () => nav.classList.toggle('aberto');
  document.querySelectorAll('#navEsq a').forEach((a) => (a.onclick = () => nav.classList.remove('aberto')));

  // ---------- Categorias e preços ----------
  const lista = document.getElementById('precoLista');
  const titulo = document.getElementById('catTitulo');
  function mostrarCategoria(i) {
    const c = S.servicos[i];
    titulo.innerHTML = `${esc(c.categoria)} <em>· valores</em>`;
    lista.innerHTML = c.itens.map((s) => `<div class="preco-item"><span class="nome">${esc(s.nome)}${s.descricao ? `<small>${esc(s.descricao)}</small>` : ''}</span><span class="pontos"></span><span class="valor">${esc(s.preco)}</span></div>`).join('');
    document.querySelectorAll('.categoria').forEach((b) => b.classList.toggle('ativa', +b.dataset.cat === i));
  }
  document.querySelectorAll('.categoria').forEach((b) => (b.onclick = () => mostrarCategoria(+b.dataset.cat)));
  mostrarCategoria(0);

  // ---------- Antes e depois ----------
  const comp = document.getElementById('comparador');
  if (comp) {
    const antes = comp.querySelector('.antes'), barra = comp.querySelector('.barra'), alca = comp.querySelector('.alca');
    const mover = (x) => {
      const r = comp.getBoundingClientRect();
      const p = Math.min(97, Math.max(3, ((x - r.left) / r.width) * 100));
      antes.style.clipPath = `inset(0 ${100 - p}% 0 0)`;
      barra.style.left = alca.style.left = p + '%';
    };
    let ativo = false;
    comp.onpointerdown = (e) => { ativo = true; comp.setPointerCapture(e.pointerId); mover(e.clientX); };
    comp.onpointermove = (e) => { if (ativo) mover(e.clientX); };
    comp.onpointerup = () => (ativo = false);
  }

  // ---------- Contagem regressiva ----------
  const cont = document.getElementById('contagem');
  if (cont) {
    const fim = new Date(S.pacote.validoAte + 'T23:59:59');
    const tic = () => {
      let s = Math.max(0, Math.floor((fim - new Date()) / 1000));
      const d = Math.floor(s / 86400); s %= 86400;
      const hh = Math.floor(s / 3600); s %= 3600;
      const mm = Math.floor(s / 60);
      cont.innerHTML = [[d, 'dias'], [hh, 'horas'], [mm, 'min']].map(([v, r]) => `<div><strong>${String(v).padStart(2, '0')}</strong><small>${r}</small></div>`).join('');
    };
    tic(); setInterval(tic, 30000);
  }

  // ---------- Galeria ----------
  const lb = document.getElementById('lightbox');
  document.querySelectorAll('.galeria .foto').forEach((f) => (f.onclick = () => {
    if (!f.querySelector('img')) return;
    lb.querySelector('img').src = f.dataset.foto.replace(/w=\d+/, 'w=1600');
    lb.classList.add('aberto');
  }));
  lb.onclick = () => lb.classList.remove('aberto');

  // ---------- Depoimentos ----------
  const slides = document.querySelectorAll('.depo-slide');
  const pts = document.querySelectorAll('.pontinhos button');
  let atual = 0;
  const ir = (i) => { atual = i; slides.forEach((s, n) => s.classList.toggle('ativo', n === i)); pts.forEach((p, n) => p.classList.toggle('ativo', n === i)); };
  pts.forEach((p) => (p.onclick = () => ir(+p.dataset.i)));
  if (slides.length > 1) setInterval(() => ir((atual + 1) % slides.length), 6000);

  // ---------- Agendamento ----------
  const form = document.getElementById('form');
  const aviso = document.getElementById('aviso');
  let periodo = 'Manhã';
  form.data.min = new Date().toISOString().slice(0, 10);
  document.querySelectorAll('.periodo').forEach((b) => (b.onclick = () => {
    document.querySelectorAll('.periodo').forEach((x) => x.classList.toggle('sel', x === b));
    periodo = b.textContent;
  }));
  form.data.onchange = () => {
    const d = new Date(form.data.value + 'T12:00');
    const f = F[chaves[d.getDay()]];
    aviso.textContent = f ? `${nomesDia[d.getDay()]}: atendemos das ${f[0]} às ${f[1]}.` : `Ops, não abrimos às ${nomesDia[d.getDay()].toLowerCase()}s. Escolha outro dia 💕`;
    aviso.style.color = f ? '' : 'var(--cor)';
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    const d = new Date(form.data.value + 'T12:00');
    if (!F[chaves[d.getDay()]]) { form.data.onchange(); return; }
    const v = Object.fromEntries(new FormData(form));
    const msg = [
      `Olá! Gostaria de agendar no ${S.nome} 💕`,
      `👩 Nome: ${v.nome}`,
      `💇 Serviço: ${v.servico}`,
      v.prof ? `✨ Profissional: ${v.prof}` : '',
      `📅 ${d.toLocaleDateString('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' })}, de preferência ${periodo.toLowerCase()}`
    ].filter(Boolean).join('\n');
    window.open(zap(msg), '_blank');
  };

  const obs = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('visivel'); obs.unobserve(en.target); } }), { threshold: .1 });
  document.querySelectorAll('.revelar').forEach((el) => obs.observe(el));
})();
