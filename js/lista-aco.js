/* Montador de lista de aço — Axial Engenharia.
   O comprador de aço já sabe o que quer: produto, medida, chapa e quantidade de barras. Esta caixa
   deixa ele escrever a lista como escreveria num romaneio, mostra o peso teórico e manda tudo
   pronto para a conversa. O botão "Mandar lista" é um link wa.me comum: o js/wa-form.js intercepta,
   pede o contato e abre a etapa 2 já com a lista escrita (atributo data-wa-msg).

   Pesos: teóricos, pela geometria da seção com aço a 7,85 kg/dm³ e cantos vivos. Servem para
   conferir ordem de grandeza e frete, não para faturar — a usina e a tabela do fabricante mandam.

   Uso: <div class="lista-aco" data-produto="metalon"></div> + este script. */
(function () {
  'use strict';

  var RHO = 0.00785; /* kg por mm² por metro */

  /* espessuras de chapa (bitola MSG usada no comércio brasileiro) */
  var CHAPA = [
    ['#20', 0.90], ['#18', 1.20], ['#16', 1.50], ['#14', 1.90], ['#13', 2.25],
    ['#12', 2.65], ['#11', 3.00], ['#10', 3.35], ['3/16"', 4.75]
  ];
  function chapas(nomes) {
    return CHAPA.filter(function (c) { return nomes.indexOf(c[0]) !== -1; })
      .map(function (c) { return { rot: c[0] + ' (' + fmt(c[1], 2) + ' mm)', curto: c[0], t: c[1] }; });
  }
  var POL = [
    ['1/8"', 3.17], ['3/16"', 4.76], ['1/4"', 6.35], ['5/16"', 7.94], ['3/8"', 9.53], ['1/2"', 12.7]
  ];
  function pols(nomes) {
    return POL.filter(function (c) { return nomes.indexOf(c[0]) !== -1; })
      .map(function (c) { return { rot: c[0], curto: c[0], t: c[1] }; });
  }

  function medidas(lista, fn) { return lista.map(function (m) { return fn(m); }); }

  var PRODUTOS = {
    metalon: {
      nome: 'Metalon (tubo quadrado/retangular)',
      curto: 'Metalon',
      medidas: medidas(['20x20', '20x30', '20x40', '25x25', '30x20', '30x30', '30x40', '30x50', '30x70',
        '40x40', '40x60', '40x80', '50x50', '50x70', '50x100', '60x60', '70x70', '80x80', '100x100'],
        function (m) { var p = m.split('x').map(Number); return { rot: m, a: p[0], b: p[1] }; }),
      espessuras: chapas(['#20', '#18', '#16', '#14', '#13', '#12', '#11']),
      padraoEsp: '#16',
      comprimentos: [6],
      kgm: function (m, t) { return (2 * t * (m.a + m.b) - 4 * t * t) * RHO; }
    },
    tubo: {
      nome: 'Tubo redondo industrial',
      curto: 'Tubo redondo',
      medidas: [['3/4"', 19.05], ['7/8"', 22.22], ['1"', 25.4], ['1 1/4"', 31.75], ['1 1/2"', 38.1],
        ['2"', 50.8], ['2 1/2"', 63.5], ['3"', 76.2]].map(function (m) { return { rot: m[0], d: m[1] }; }),
      espessuras: chapas(['#20', '#18', '#16', '#14', '#13', '#12']),
      padraoEsp: '#16',
      comprimentos: [6],
      kgm: function (m, t) { return Math.PI * t * (m.d - t) * RHO; }
    },
    ue: {
      nome: 'Perfil U enrijecido (Ue)',
      curto: 'Perfil Ue',
      medidas: medidas(['50x25x10', '68x30x12', '75x40x15', '100x40x17', '100x50x17', '127x50x17',
        '150x50x17', '150x60x20', '200x75x25', '250x85x25'],
        function (m) { var p = m.split('x').map(Number); return { rot: m, h: p[0], b: p[1], d: p[2] }; }),
      espessuras: chapas(['#16', '#14', '#13', '#12', '#11', '#10', '3/16"']),
      padraoEsp: '#13',
      comprimentos: [6, 12],
      kgm: function (m, t) { return t * (m.h + 2 * m.b + 2 * m.d - 4 * t) * RHO; }
    },
    u: {
      nome: 'Perfil U simples',
      curto: 'Perfil U',
      medidas: medidas(['50x25', '75x40', '100x40', '100x50', '127x50', '150x50', '200x50', '200x75'],
        function (m) { var p = m.split('x').map(Number); return { rot: m, h: p[0], b: p[1] }; }),
      espessuras: chapas(['#16', '#14', '#13', '#12', '#11', '#10', '3/16"']),
      padraoEsp: '#14',
      comprimentos: [6, 12],
      kgm: function (m, t) { return t * (m.h + 2 * m.b - 2 * t) * RHO; }
    },
    w: {
      nome: 'Viga W / perfil I laminado',
      curto: 'Viga',
      medidas: ['W150x13', 'W150x18', 'W150x22,5', 'W200x15', 'W200x19,3', 'W200x22,5', 'W200x26,6',
        'W250x17,9', 'W250x25,3', 'W250x32,7', 'W310x21', 'W310x28,3', 'W310x38,7', 'W360x32,9',
        'W410x38,8', 'W460x52'].map(function (m) {
        return { rot: m, kg: parseFloat(m.split('x')[1].replace(',', '.')) };
      }),
      espessuras: null,
      comprimentos: [6, 12],
      kgm: function (m) { return m.kg; }
    },
    cantoneira: {
      nome: 'Cantoneira de abas iguais',
      curto: 'Cantoneira',
      medidas: [['3/4"', 19.05], ['7/8"', 22.22], ['1"', 25.4], ['1 1/4"', 31.75], ['1 1/2"', 38.1],
        ['2"', 50.8], ['2 1/2"', 63.5], ['3"', 76.2], ['4"', 101.6]].map(function (m) { return { rot: m[0], a: m[1] }; }),
      espessuras: pols(['1/8"', '3/16"', '1/4"', '5/16"', '3/8"']),
      padraoEsp: '1/8"',
      comprimentos: [6],
      valida: function (m, t) { return t <= m.a / 4; },
      kgm: function (m, t) { return t * (2 * m.a - t) * RHO; }
    },
    chata: {
      nome: 'Barra chata',
      curto: 'Barra chata',
      medidas: [['1/2"', 12.7], ['3/4"', 19.05], ['1"', 25.4], ['1 1/4"', 31.75], ['1 1/2"', 38.1],
        ['2"', 50.8], ['2 1/2"', 63.5], ['3"', 76.2], ['4"', 101.6]].map(function (m) { return { rot: m[0], b: m[1] }; }),
      espessuras: pols(['1/8"', '3/16"', '1/4"', '5/16"', '3/8"', '1/2"']),
      padraoEsp: '1/8"',
      comprimentos: [6],
      valida: function (m, t) { return t < m.b; },
      kgm: function (m, t) { return m.b * t * RHO; }
    },
    chapa: {
      nome: 'Chapa de aço',
      curto: 'Chapa',
      porPeca: true,
      medidas: [['1000x2000', 1, 2], ['1200x3000', 1.2, 3], ['1500x3000', 1.5, 3], ['1500x6000', 1.5, 6]]
        .map(function (m) { return { rot: m[0] + ' mm', area: m[1] * m[2] }; }),
      espessuras: [['#20', 0.90], ['#18', 1.20], ['#16', 1.50], ['#14', 1.90], ['#12', 2.65],
        ['3/16"', 4.75], ['1/4"', 6.30], ['5/16"', 8.0], ['3/8"', 9.5], ['1/2"', 12.5]]
        .map(function (c) { return { rot: c[0] + ' (' + fmt(c[1], 2) + ' mm)', curto: c[0], t: c[1] }; }),
      padraoEsp: '#14',
      kgPeca: function (m, t) { return m.area * t * 7.85; }
    }
  };

  var ORDEM = ['metalon', 'ue', 'u', 'w', 'cantoneira', 'chata', 'tubo', 'chapa'];

  function fmt(n, casas) {
    return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
  }
  function el(tag, attrs, filhos) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') e.textContent = attrs[k]; else e.setAttribute(k, attrs[k]);
    });
    (filhos || []).forEach(function (f) { e.appendChild(f); });
    return e;
  }
  function opcoes(sel, lista, valor) {
    sel.innerHTML = '';
    lista.forEach(function (o, i) {
      var op = el('option', { value: String(i), text: o.rot });
      if (valor != null && (o.rot === valor || o.curto === valor)) op.selected = true;
      sel.appendChild(op);
    });
  }
  /* o wa-form tira aspas do texto: polegada vira "pol" na mensagem */
  function semAspas(s) { return String(s).replace(/"/g, ' pol').replace(/\s+/g, ' ').trim(); }

  var seq = 0;

  function montar(raiz) {
    var padrao = raiz.getAttribute('data-produto') || 'metalon';
    var permitidos = (raiz.getAttribute('data-produtos') || ORDEM.join(',')).split(',');
    var linhasIniciais = [];
    try { linhasIniciais = JSON.parse(raiz.getAttribute('data-exemplo') || '[]'); } catch (e) { /* sem exemplo */ }
    var id = 'la' + (++seq);

    var corpo = el('tbody');
    var totalKg = el('output', { 'class': 'la-total-kg', 'aria-live': 'polite', id: id + '-total' });
    var cidade = el('input', { type: 'text', id: id + '-cidade', autocomplete: 'address-level2',
      placeholder: 'Ex.: Serra, bairro Laranjeiras' });
    var colar = el('textarea', { id: id + '-colar', rows: '3',
      placeholder: 'Ex.: Metalon 30x20 #16 – 6 m: 30 barras' });
    var galv = el('input', { type: 'checkbox', id: id + '-galv' });
    var corte = el('input', { type: 'checkbox', id: id + '-corte' });
    var botao = el('a', {
      'class': 'btn btn-primary btn-lg la-enviar',
      href: 'https://wa.me/5527992534407',
      rel: 'noopener',
      'aria-label': 'Mandar lista de aço no WhatsApp'
    });
    botao.textContent = 'Mandar lista para cotação';

    function novaLinha(dado) {
      dado = dado || {};
      var chave = dado.p && PRODUTOS[dado.p] ? dado.p : padrao;
      var tr = el('tr');
      var selP = el('select', { 'aria-label': 'Produto' });
      permitidos.forEach(function (k) {
        if (!PRODUTOS[k]) return;
        var op = el('option', { value: k, text: PRODUTOS[k].nome });
        if (k === chave) op.selected = true;
        selP.appendChild(op);
      });
      var selM = el('select', { 'aria-label': 'Medida' });
      var selE = el('select', { 'aria-label': 'Espessura' });
      var selC = el('select', { 'aria-label': 'Comprimento da barra' });
      var qtd = el('input', { type: 'number', min: '1', step: '1', inputmode: 'numeric',
        value: String(dado.q || ''), placeholder: '0', 'aria-label': 'Quantidade' });
      var kg = el('td', { 'class': 'la-kg' });
      var tirar = el('button', { type: 'button', 'class': 'la-tirar', 'aria-label': 'Tirar esta linha', text: '×' });

      function trocarProduto(m, e) {
        var P = PRODUTOS[selP.value];
        opcoes(selM, P.medidas, m);
        if (P.espessuras) { selE.disabled = false; opcoes(selE, P.espessuras, e || P.padraoEsp); }
        else { selE.disabled = true; selE.innerHTML = '<option>—</option>'; }
        if (P.porPeca) { selC.disabled = true; selC.innerHTML = '<option>chapa</option>'; }
        else {
          selC.disabled = P.comprimentos.length < 2;
          selC.innerHTML = '';
          P.comprimentos.forEach(function (c) { selC.appendChild(el('option', { value: String(c), text: c + ' m' })); });
        }
        recalcular();
      }

      tr.linha = function () {
        var P = PRODUTOS[selP.value];
        var m = P.medidas[+selM.value];
        var e = P.espessuras ? P.espessuras[+selE.value] : null;
        var q = Math.max(0, parseInt(qtd.value, 10) || 0);
        var invalida = P.valida && e && !P.valida(m, e.t);
        var peca = P.porPeca ? P.kgPeca(m, e.t) : P.kgm(m, e ? e.t : 0) * (+selC.value || 6);
        return {
          P: P, m: m, e: e, q: q, invalida: invalida, kgPeca: peca, kg: invalida ? 0 : peca * q,
          comp: P.porPeca ? null : (+selC.value || 6)
        };
      };
      tr.pintar = function () {
        var l = tr.linha();
        if (l.invalida) { kg.textContent = 'espessura grande demais'; kg.className = 'la-kg la-aviso'; return; }
        kg.className = 'la-kg';
        kg.textContent = l.q ? fmt(l.kg, 0) + ' kg' : fmt(l.kgPeca, 1) + ' kg/' + (l.P.porPeca ? 'chapa' : 'barra');
      };

      selP.addEventListener('change', function () { trocarProduto(); });
      [selM, selE, selC].forEach(function (s) { s.addEventListener('change', recalcular); });
      qtd.addEventListener('input', recalcular);
      tirar.addEventListener('click', function () {
        if (corpo.children.length > 1) { tr.remove(); recalcular(); corpo.querySelector('select').focus(); }
        else { qtd.value = ''; recalcular(); }
      });

      [selP, selM, selE, selC, qtd].forEach(function (c, i) {
        var rot = ['Produto', 'Medida', 'Chapa / espessura', 'Barra', 'Quantidade'][i];
        tr.appendChild(el('td', { 'data-rot': rot }, [c]));
      });
      tr.appendChild(kg);
      tr.appendChild(el('td', { 'class': 'la-acao' }, [tirar]));
      corpo.appendChild(tr);
      trocarProduto(dado.m, dado.e);
      return tr;
    }

    function mensagem() {
      var linhas = [].slice.call(corpo.children).map(function (tr) { return tr.linha(); })
        .filter(function (l) { return l.q > 0 && !l.invalida; });
      var txt = [];
      if (linhas.length) {
        txt.push('Olá! Quero cotação desta lista de aço:');
        linhas.forEach(function (l) {
          var desc = l.P.curto + ' ' + l.m.rot + (l.e ? ' ' + l.e.curto : '') +
            (l.comp ? ' – ' + fmt(l.comp * 1000, 0) + ' mm' : '');
          txt.push('- ' + semAspas(desc) + ': ' + l.q + (l.P.porPeca ? ' chapas' : ' barras'));
        });
        var tot = linhas.reduce(function (s, l) { return s + l.kg; }, 0);
        txt.push('Peso teórico: ~' + fmt(tot, 0) + ' kg');
      }
      if (colar.value.trim()) {
        txt.push(linhas.length ? '' : 'Olá! Quero cotação desta lista de aço:');
        txt.push(semAspas(colar.value.trim()));
      }
      if (!txt.length) txt.push('Olá! Quero cotação de aço.');
      var extras = [];
      if (galv.checked) extras.push('galvanizado');
      if (corte.checked) extras.push('corte na medida');
      if (extras.length) txt.push('Preciso de: ' + extras.join(', '));
      if (cidade.value.trim()) txt.push('Entrega em: ' + semAspas(cidade.value.trim()));
      return txt.join('\n');
    }

    function recalcular() {
      var tot = 0, itens = 0;
      [].slice.call(corpo.children).forEach(function (tr) {
        if (!tr.linha) return;
        tr.pintar();
        var l = tr.linha();
        if (l.q > 0 && !l.invalida) { tot += l.kg; itens++; }
      });
      totalKg.textContent = itens ? fmt(tot, 0) + ' kg' : '—';
      botao.setAttribute('data-wa-msg', mensagem());
    }

    /* ---- marcação ---- */
    var tabela = el('table', { 'class': 'la-tabela' }, [
      el('thead', {}, [el('tr', {}, ['Produto', 'Medida', 'Chapa / espessura', 'Barra', 'Quantidade', 'Peso teórico', '']
        .map(function (t) { return el('th', { scope: 'col', text: t }); }))]),
      corpo
    ]);
    var mais = el('button', { type: 'button', 'class': 'la-mais', text: '+ Adicionar item' });
    mais.addEventListener('click', function () { novaLinha().querySelector('select').focus(); });

    function campo(rotulo, input, dica) {
      var l = el('label', { 'for': input.id, text: rotulo });
      var w = el('div', { 'class': 'la-campo' }, [l, input]);
      if (dica) w.appendChild(el('p', { 'class': 'la-dica', text: dica }));
      return w;
    }
    function marca(input, texto) {
      return el('label', { 'class': 'la-marca', 'for': input.id }, [input, document.createTextNode(' ' + texto)]);
    }
    [cidade, colar].forEach(function (c) { c.addEventListener('input', recalcular); });
    [galv, corte].forEach(function (c) { c.addEventListener('change', recalcular); });

    raiz.appendChild(el('div', { 'class': 'la-tabela-wrap' }, [tabela]));
    raiz.appendChild(mais);
    raiz.appendChild(el('div', { 'class': 'la-extras' }, [
      campo('Já tem a lista escrita? Cole aqui', colar, 'Vale foto da lista também: mande na conversa depois.'),
      el('div', { 'class': 'la-col' }, [
        campo('Cidade e bairro da entrega', cidade),
        el('div', { 'class': 'la-marcas' }, [marca(galv, 'Quero galvanizado'), marca(corte, 'Preciso de corte na medida')])
      ])
    ]));
    raiz.appendChild(el('div', { 'class': 'la-rodape' }, [
      el('p', { 'class': 'la-total' }, [el('span', { text: 'Peso teórico da lista ' }), totalKg]),
      botao
    ]));
    raiz.appendChild(el('p', { 'class': 'la-nota',
      text: 'Peso teórico calculado pela seção nominal (aço 7,85 kg/dm³). O peso real varia com a tolerância da usina; a cotação confirma.' }));

    if (linhasIniciais.length) linhasIniciais.forEach(novaLinha); else novaLinha();
    recalcular();
  }

  function iniciar() { [].forEach.call(document.querySelectorAll('.lista-aco'), montar); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar); else iniciar();

  /* exposto para a tabela de pesos e para teste */
  window.AXIAL_ACO = { PRODUTOS: PRODUTOS, fmt: fmt };
})();
