/* Meta Pixel — Sistema NR13.
   Carrega o fbevents.js, dispara PageView em todas as páginas e marca as conversões
   do site: clique no checkout da Kiwify (InitiateCheckout) e envio do formulário que antecede
   o WhatsApp (Lead).
   A página do sistema também dispara ViewContent, para separá-la do tráfego de blog. */
(function () {
  'use strict';

  /* Um pixel por oferta: páginas do Sistema NR12 usam o pixel [ NR12 ]; o resto do site, o [ NR13 ].
     Só um pixel por página, para os eventos de uma oferta não treinarem a campanha da outra. */
  var NR12 = /nr12/i.test(location.pathname);
  var PIXEL_ID = NR12 ? '40512851294996881' : '1624371105202459';

  /* ---- snippet base da Meta (não alterar: é o loader oficial) ---- */
  !function (f, b, e, v, n, t, s) {
    if (f.fbq) return; n = f.fbq = function () {
      n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = [];
    t = b.createElement(e); t.async = !0; t.src = v;
    s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
  }(window, document, 'script', 'https://connect.facebook.net/pt_BR/fbevents.js');

  /* ---- identidade (correspondência avançada) ----
     Quem já preencheu o formulário neste navegador: telefone, e-mail e nome vão junto com os eventos
     (o próprio Pixel criptografa antes de enviar). Melhora a "qualidade da correspondência" na Meta. */
  var ID_KEY = 'axial_meta_user';
  function limpa(s) { return String(s || '').trim().toLowerCase(); }
  function userData(u) {
    if (!u) return {};
    var d = {};
    var fone = String(u.whatsapp || u.phone || '').replace(/\D/g, '');
    if (fone) d.ph = fone.length === 10 || fone.length === 11 ? '55' + fone : fone;
    if (u.email && String(u.email).indexOf('@') > 0) d.em = limpa(u.email);
    var partes = limpa(u.nome || u.name).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z ]/g, '').split(/\s+/).filter(Boolean);
    if (partes[0]) d.fn = partes[0];
    if (partes.length > 1) d.ln = partes[partes.length - 1];
    d.country = 'br';
    return d;
  }
  var salvo = null;
  try { salvo = JSON.parse(localStorage.getItem(ID_KEY) || 'null'); } catch (e) { /* sem storage */ }

  /* eventID único por evento: se a mesma conversão também chegar pelo servidor, a Meta descarta a cópia */
  function eid(nome) { return nome + '.' + Date.now() + '.' + Math.random().toString(36).slice(2, 10); }
  function track(nome, params) { fbq('track', nome, params || {}, { eventID: eid(nome) }); }

  window.axialMeta = {
    /* chamado pelos formulários assim que a pessoa informa os dados */
    identify: function (u) {
      var d = userData(u);
      if (!d.ph && !d.em) return;
      try { localStorage.setItem(ID_KEY, JSON.stringify(u)); } catch (e) { /* sem storage */ }
      fbq('init', PIXEL_ID, d);
    },
    track: track
  };

  fbq('init', PIXEL_ID, salvo ? userData(salvo) : undefined);
  track('PageView');

  /* ---- ViewContent na página do sistema ---- */
  if (/sistema-nr1[23]\.html$/.test(location.pathname)) {
    track('ViewContent', {
      content_name: NR12 ? 'Sistema NR12' : 'Sistema NR13',
      content_category: NR12 ? 'Software NR-12' : 'Software NR-13',
      content_type: 'product'
    });
  }

  /* ---- conversões por clique ----
     Delegação no documento: pega os links que já existem e qualquer um inserido depois. */
  document.addEventListener('click', function (e) {
    var alvo = e.target;
    var link = alvo && alvo.closest ? alvo.closest('a[href]') : null;
    if (!link) return;

    var href = link.getAttribute('href') || '';

    if (href.indexOf('app.nr13sistema.com.br/login') !== -1) {
      /* página com o formulário do CRM (js/crm-form.js): o evento sai depois do formulário */
      if (window.crmFormAtivo) return;
      track('InitiateCheckout', {
        content_name: 'Assinatura Sistema NR13',
        content_type: 'product',
        currency: 'BRL'
      });
      return;
    }

  }, true);

  /* ---- Lead ----
     O clique no WhatsApp não é mais a conversão: quem clica cai no formulário de qualificação
     (js/wa-form.js). O Lead só conta quando o formulário é enviado de verdade. */
  document.addEventListener('axial:lead', function (e) {
    if (e.detail && e.detail.user) window.axialMeta.identify(e.detail.user);
    track('Lead', {
      content_name: 'Formulário WhatsApp — contato',
      content_category: document.title,
      origem: (e.detail && e.detail.origem) || ''
    });
  });

  /* ---- Contact ----
     Etapa 2 concluída: o visitante escreveu a dúvida e seguiu para a conversa. */
  document.addEventListener('axial:contato', function (e) {
    if (e.detail && e.detail.user) window.axialMeta.identify(e.detail.user);
    track('Contact', {
      content_name: 'Formulário WhatsApp — dúvida enviada',
      content_category: document.title,
      origem: (e.detail && e.detail.origem) || ''
    });
  });
})();
