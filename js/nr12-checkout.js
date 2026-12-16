/* Checkout do Sistema NR12 (Kiwify) com formulário curto → CRM de Ofertas.
 * Só em sistema-nr12.html (pedido de 2026-12-16). No clique em qualquer link com data-kiwify:
 * 1) pede só nome e WhatsApp;
 * 2) grava o lead no CRM (oferta NR12, submit_checkout_lead) com a origem do anúncio e recebe o id do lead;
 * 3) dispara Lead + InitiateCheckout no Pixel (o meta-pixel.js já carrega o pixel [ NR12 ] nesta página);
 * 4) abre o checkout da Kiwify com nome e telefone preenchidos, o id do lead em sck e as UTMs/fbclid.
 * Quando a venda é aprovada, o webhook do sistema libera o acesso e o CRM acha o lead pelo sck.
 * CRM lento ou fora do ar não segura a venda: em 2,5 s vai para o checkout mesmo assim.
 * Uso: <script src="js/nr12-checkout.js" data-offer="ID-DA-OFERTA" defer></script>
 *      <a href="https://pay.kiwify.com.br/XXXX" data-kiwify data-plano="anual">…</a>
 */
(function () {
  'use strict';
  var SB_URL = 'https://hjjfhgwbnhxvjnysdgbb.supabase.co';
  var SB_KEY = 'sb_publishable_TkAdBwmO3UrKh2QP08w-rQ_wPudPTsP'; // chave pública (o banco só aceita as funções do site)
  var script = document.currentScript;
  var OFFER = script && script.getAttribute('data-offer');
  if (!OFFER) return;
  var KEY = 'crm_src';          // primeiro toque (mesma chave do wa-click.js)
  var KEY_ME = 'nr12_checkout'; // nome e WhatsApp já digitados neste navegador

  try {
    var q = new URLSearchParams(location.search);
    var cur = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'ad_id', 'adset_id', 'campaign_id'].forEach(function (k) {
      if (q.get(k)) cur[k] = q.get(k);
    });
    if (cur.fbclid) cur.fbclid_at = Date.now();
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!saved || Object.keys(cur).length) {
      cur.landing = location.href.split('#')[0];
      cur.referrer = document.referrer || '';
      localStorage.setItem(KEY, JSON.stringify(cur));
    }
  } catch (e) { /* sem storage */ }

  function cookie(nome) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + nome + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : undefined;
  }
  function first() {
    try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function source(cta) {
    var s = first();
    return {
      page: location.hostname + location.pathname, cta: cta,
      landing: s.landing, referrer: s.referrer,
      utmSource: s.utm_source || (s.gclid ? 'google' : s.fbclid ? 'facebook' : undefined),
      utmMedium: s.utm_medium || (s.gclid || s.fbclid ? 'cpc' : undefined),
      utmCampaign: s.utm_campaign, utmContent: s.utm_content, utmTerm: s.utm_term,
      gclid: s.gclid, fbclid: s.fbclid, fbclidAt: s.fbclid_at,
      adId: s.ad_id, adsetId: s.adset_id, campaignId: s.campaign_id,
      fbp: cookie('_fbp'), fbc: cookie('_fbc'), ua: navigator.userAgent
    };
  }

  /* URL do checkout: nome/telefone preenchidos, sck = lead, UTMs e fbclid repassados (o pixel da Kiwify usa o fbclid) */
  function checkoutUrl(base, nome, fone, leadId) {
    var u;
    try { u = new URL(base); } catch (e) { return base; }
    var s = first();
    var p = u.searchParams;
    if (nome) p.set('name', nome);
    if (fone) p.set('phone', fone);
    if (leadId) p.set('sck', leadId);
    p.set('src', 'site-nr12');
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(function (k) {
      if (s[k] && !p.get(k)) p.set(k, s[k]);
    });
    return u.toString();
  }

  function maskPhone(v) {
    var d = v.replace(/\D/g, '').slice(0, 11);
    if (d.length <= 2) return d;
    if (d.length <= 6) return '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length <= 10) return '(' + d.slice(0, 2) + ') ' + d.slice(2, 6) + '-' + d.slice(6);
    return '(' + d.slice(0, 2) + ') ' + d.slice(2, 7) + '-' + d.slice(7);
  }

  var css = document.createElement('style');
  css.textContent =
    '.n12ck-bg{position:fixed;inset:0;z-index:9999;background:rgba(10,14,22,.62);display:flex;align-items:center;justify-content:center;padding:1rem}' +
    '.n12ck{background:#fff;color:#111827;width:100%;max-width:400px;border-radius:14px;padding:1.5rem 1.4rem 1.2rem;box-shadow:0 20px 60px rgba(0,0,0,.35);font:inherit;position:relative}' +
    '.n12ck h2{font-size:1.2rem;line-height:1.3;margin:0 0 .3rem}' +
    '.n12ck p.n12ck-sub{margin:0 0 1rem;color:#4b5563;font-size:.92rem}' +
    '.n12ck label{display:block;font-size:.85rem;font-weight:600;margin:.7rem 0 .3rem}' +
    '.n12ck input{width:100%;box-sizing:border-box;padding:.75rem .8rem;border:1.5px solid #d1d5db;border-radius:9px;font-size:1rem;font-family:inherit}' +
    '.n12ck input:focus{outline:none;border-color:#f26522;box-shadow:0 0 0 3px rgba(242,101,34,.18)}' +
    '.n12ck-err{color:#b91c1c;font-size:.85rem;min-height:1.1em;margin:.5rem 0 0}' +
    '.n12ck button[type=submit]{width:100%;margin-top:.6rem;padding:.9rem;border:0;border-radius:10px;background:#f26522;color:#fff;font-weight:700;font-size:1.02rem;cursor:pointer;font-family:inherit}' +
    '.n12ck button[type=submit]:hover{background:#d9500f}' +
    '.n12ck button[type=submit]:disabled{opacity:.7;cursor:wait}' +
    '.n12ck-x{position:absolute;top:.55rem;right:.7rem;border:0;background:none;font-size:1.5rem;line-height:1;color:#6b7280;cursor:pointer;padding:.2rem}' +
    '.n12ck-foot{margin:.8rem 0 0;text-align:center;font-size:.78rem;color:#6b7280}';
  document.head.appendChild(css);

  function open(href, plano, cta) {
    var me = {};
    try { me = JSON.parse(localStorage.getItem(KEY_ME) || '{}') || {}; } catch (e) { /* sem storage */ }
    var bg = document.createElement('div');
    bg.className = 'n12ck-bg';
    bg.innerHTML =
      '<form class="n12ck" role="dialog" aria-modal="true" aria-labelledby="n12ck-t" novalidate>' +
      '<button type="button" class="n12ck-x" aria-label="Fechar">×</button>' +
      '<h2 id="n12ck-t">Falta pouco para liberar o seu acesso</h2>' +
      '<p class="n12ck-sub">Plano ' + (plano === 'anual' ? 'anual · R$ 997/ano' : 'mensal · R$ 197/mês') + '. Informe nome e WhatsApp e siga para o pagamento seguro.</p>' +
      '<label for="n12ck-n">Seu nome</label><input id="n12ck-n" name="nome" autocomplete="name" required>' +
      '<label for="n12ck-w">WhatsApp com DDD</label><input id="n12ck-w" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel-national" placeholder="(27) 99999-9999" required>' +
      '<p class="n12ck-err" role="alert"></p>' +
      '<button type="submit">Ir para o pagamento →</button>' +
      '<p class="n12ck-foot">🔒 Pagamento processado pela Kiwify. O acesso chega no seu WhatsApp e e-mail.</p>' +
      '</form>';
    document.body.appendChild(bg);
    var form = bg.querySelector('form');
    var nome = form.querySelector('#n12ck-n');
    var fone = form.querySelector('#n12ck-w');
    var err = form.querySelector('.n12ck-err');
    var btn = form.querySelector('button[type=submit]');
    if (me.nome) nome.value = me.nome;
    if (me.whatsapp) fone.value = maskPhone(me.whatsapp);
    var prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    (me.nome ? fone : nome).focus();

    function close() { bg.remove(); document.body.style.overflow = prev; document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    bg.addEventListener('mousedown', function (e) { if (e.target === bg) close(); });
    form.querySelector('.n12ck-x').addEventListener('click', close);
    fone.addEventListener('input', function () { fone.value = maskPhone(fone.value); });

    var sending = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (sending) return;
      var n = nome.value.trim().replace(/\s+/g, ' ');
      var w = fone.value.replace(/\D/g, '');
      if (n.length < 2) { err.textContent = 'Informe o seu nome.'; return nome.focus(); }
      if (w.length < 10 || w.length > 11) { err.textContent = 'Confira o WhatsApp com DDD.'; return fone.focus(); }
      err.textContent = '';
      sending = true;
      btn.disabled = true;
      btn.textContent = 'Abrindo o pagamento…';
      try { localStorage.setItem(KEY_ME, JSON.stringify({ nome: n, whatsapp: w })); } catch (x) { /* sem storage */ }

      var meta = window.axialMeta;
      var valor = plano === 'anual' ? 997 : 197;
      try {
        if (meta) {
          meta.identify({ nome: n, whatsapp: w });
          meta.track('Lead', { content_name: 'Checkout Sistema NR12', currency: 'BRL', value: valor });
          meta.track('InitiateCheckout', { content_name: 'Sistema NR12 — plano ' + plano, content_type: 'product', currency: 'BRL', value: valor });
        }
      } catch (x) { /* sem pixel */ }
      if (window.gtag) try { window.gtag('event', 'begin_checkout', { currency: 'BRL', value: valor }); } catch (x) { /* sem gtag */ }

      var foi = false;
      function go(leadId) {
        if (foi) return;
        foi = true;
        window.location.href = checkoutUrl(href, n, w, leadId);
      }
      var t = setTimeout(function () { go(null); }, 2500);
      fetch(SB_URL + '/rest/v1/rpc/submit_checkout_lead', {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'application/json', apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY },
        body: JSON.stringify({ p_offer: OFFER, p_data: { name: n, phone: w, plano: plano }, p_source: source(cta) })
      })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { clearTimeout(t); go(j && j.lead_id); }, function () { clearTimeout(t); go(null); });
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[data-kiwify]') : null;
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    e.stopPropagation();
    open(a.getAttribute('href'), a.getAttribute('data-plano') === 'anual' ? 'anual' : 'mensal', a.getAttribute('data-cta') || '');
  }, true);
})();
