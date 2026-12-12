/* WhatsApp direto, sem formulário e sem mensagem pronta → CRM de Ofertas.
 * Usado só em sistema-nr12.html (pedido de 2026-12-12). No clique em qualquer link wa.me do número de atendimento:
 * 1) grava no CRM de onde a pessoa veio (anúncio, campanha, fbclid, cookies _fbp/_fbc, página);
 * 2) dispara Contact no Pixel;
 * 3) abre o WhatsApp vazio (a pessoa escreve o que quiser).
 * Quando a 1ª mensagem chega, o CRM liga a conversa a este clique (até 20 min), cria o card e manda o Lead à Meta.
 * Uso: <script src="js/wa-click.js" data-offer="ID-DA-OFERTA" data-phone="5527999999999" defer></script>
 */
(function () {
  var SB_URL = 'https://hjjfhgwbnhxvjnysdgbb.supabase.co';
  var SB_KEY = 'sb_publishable_TkAdBwmO3UrKh2QP08w-rQ_wPudPTsP'; // chave pública (o banco só aceita as funções do site)
  var script = document.currentScript;
  var OFFER = script && script.getAttribute('data-offer');
  var PHONE = ((script && script.getAttribute('data-phone')) || '').replace(/\D/g, '');
  if (!OFFER || !PHONE) return;

  // ---- origem: guarda o primeiro toque (mesma chave do formulário do site)
  var KEY = 'crm_src';
  try {
    var q = new URLSearchParams(location.search);
    var cur = {};
    ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'ad_id', 'adset_id', 'campaign_id'].forEach(function (k) {
      if (q.get(k)) cur[k] = q.get(k);
    });
    if (cur.fbclid) cur.fbclid_at = Date.now(); // hora do clique no anúncio (formato fbc da Meta)
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (!saved || Object.keys(cur).length) {
      cur.landing = location.href.split('#')[0];
      cur.referrer = document.referrer || '';
      localStorage.setItem(KEY, JSON.stringify(cur));
    }
  } catch (e) { /* navegador sem storage: segue sem origem */ }

  function cookie(nome) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + nome + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : undefined;
  }

  function source(cta) {
    var s = {};
    try { s = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { /* ignora */ }
    return {
      page: location.hostname + location.pathname,
      url: location.href.split('#')[0],
      landing: s.landing, referrer: s.referrer,
      utmSource: s.utm_source || (s.gclid ? 'google' : s.fbclid ? 'facebook' : undefined),
      utmMedium: s.utm_medium || (s.gclid || s.fbclid ? 'cpc' : undefined),
      utmCampaign: s.utm_campaign, utmContent: s.utm_content, utmTerm: s.utm_term,
      gclid: s.gclid, fbclid: s.fbclid, fbclidAt: s.fbclid_at,
      adId: s.ad_id, adsetId: s.adset_id, campaignId: s.campaign_id,
      fbp: cookie('_fbp'), fbc: cookie('_fbc'), ua: navigator.userAgent,
      cta: cta || undefined,
    };
  }

  function isWa(href) {
    return /(wa\.me|api\.whatsapp\.com)/i.test(href) && href.replace(/\D/g, '').indexOf(PHONE) !== -1;
  }

  // WhatsApp vazio: tira a mensagem pronta de todos os links do número
  var LINK = 'https://wa.me/' + PHONE;
  function limpar() {
    var links = document.querySelectorAll('a[href]');
    for (var i = 0; i < links.length; i++) {
      if (isWa(links[i].getAttribute('href') || '')) links[i].setAttribute('href', LINK);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', limpar); else limpar();

  var ultimo = 0;
  document.addEventListener('click', function (e) {
    var link = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!link || !isWa(link.getAttribute('href') || '')) return;
    link.setAttribute('href', LINK); // link inserido depois do carregamento
    var agora = Date.now();
    if (agora - ultimo < 3000) return; // duplo clique: um registro só
    ultimo = agora;
    var cta = link.getAttribute('data-cta') || '';
    try {
      fetch(SB_URL + '/rest/v1/rpc/register_wa_click', {
        method: 'POST',
        keepalive: true, // a página pode sair para o WhatsApp antes da resposta
        headers: { 'Content-Type': 'application/json', apikey: SB_KEY, Authorization: 'Bearer ' + SB_KEY },
        body: JSON.stringify({ p_offer: OFFER, p_source: source(cta) }),
      }).catch(function () { /* sem rede: o WhatsApp abre do mesmo jeito */ });
    } catch (x) { /* navegador antigo */ }
    try {
      if (window.axialMeta) window.axialMeta.track('Contact', { content_name: 'Sistema NR12 — WhatsApp', origem: cta });
      else if (window.fbq) window.fbq('track', 'Contact');
    } catch (x) { /* sem pixel */ }
  }, true);
})();
