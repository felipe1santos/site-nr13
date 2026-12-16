# Painel do projeto — o que foi feito e o que falta

Ponto de partida de toda sessão. Cada assunto tem um arquivo próprio com o detalhe; aqui fica só o
estado atual e o que falta. **Atualizar este painel ao fim de toda sessão de trabalho.**

| Assunto | Arquivo de controle |
|---|---|
| Indexação no Google (Search Console) | [INDEXACAO.md](INDEXACAO.md) |
| Backlinks, perfis e diretórios | [BACKLINKS.md](BACKLINKS.md) |
| Redirecionamentos e bugs do servidor (nginx) | [NGINX-REDIRECTS.md](NGINX-REDIRECTS.md) |
| Parcerias, associações, portais e pautas | [PARCERIAS-E-PAUTAS.md](PARCERIAS-E-PAUTAS.md) |
| Origem das imagens | [CREDITOS-IMAGENS.md](CREDITOS-IMAGENS.md) |
| Pesquisa de demanda (volumes de busca na GV) | [PESQUISA-DEMANDA-GV.md](PESQUISA-DEMANDA-GV.md) |
| Regras de SEO e publicação | [../LEIA-ME.md](../LEIA-ME.md) |

_Atualizado em 27/11/2026._

## Regras fixas (pedido do Felipe)

1. **Toda página criada, renomeada ou apagada → atualizar o `sitemap.xml` no mesmo dia**
   (`<loc>` + `lastmod` de hoje), registrar a URL em `INDEXACAO.md` e, depois do deploy,
   reenviar o sitemap no Search Console e solicitar indexação. Conferir com
   `node docs/auditar-indexacao.js` — ele falha se alguma página ficar fora do sitemap.
2. **Tudo o que for feito no projeto — páginas, indexação, backlinks, cadastros, deploy,
   parcerias — fica registrado em markdown** (este painel + o arquivo do assunto), com data,
   para saber o que foi feito e o que falta.
3. Push no GitHub não publica: depois de todo push, Redeploy no Coolify e conferir com `curl`.

---

## Estado atual

- **06/12/2026 (lote fornecimento de aço por barra):** 9 landings **NO AR** (commit `eba62a2` + Redeploy; **9/9 indexações aceitas**; sitemap 151 reenviado):
  `metalon-vitoria-es`, `perfil-u-enrijecido-vitoria-es`, `terca-metalica-para-telhado-vitoria-es`, `viga-w-vitoria-es`,
  `cantoneira-e-barra-chata-vitoria-es`, `chapa-de-aco-vitoria-es`, `aco-para-serralheria-vitoria-es`, `tabela-de-peso-metalon-e-perfil-u`,
  `venda-de-aco-vila-velha-serra-cariacica-es`. Motivo: chegou pedido real de metalon e perfil Ue pelo site; Felipe confirmou que a Axial
  fornece aço "de todas as formas". Cada página tem o **montador de lista** (`js/lista-aco.js` + `css/lista-aco.css`): produto, medida, chapa,
  quantidade → peso teórico → botão abre o wa-form com a lista já escrita (`data-wa-msg`, novo no `wa-form.js`) → chega ao WhatsApp e ao CRM.
  Hub `fornecimento-de-aco-estrutural` agora diz que vende por barra e linka as 9. Sem promessa de estoque, preço ou prazo; corte "sob consulta".

- **27/11/2026 (robô de atendimento com IA):** landing `robo-de-atendimento-whatsapp-com-ia.html` **NO AR** (commits `57b22ef`, `0455ee1`, `fedeb30` + Redeploy; indexação solicitada e sitemap 142 reenviado em 27/11):
  banner no topo, 3 vídeos reais (placas e telefone do cliente borrados), fluxo do atendimento desenhado como no CRM sem dados da loja,
  FAQ, visual igual ao Sistema NR12 (navy + laranja, `css/robo-ia.css`). Nenhuma outra página alterada. Sitemap 142.
  Banner: Unsplash HoMZWoPRv9c (empresário à noite no celular; o robô Pexels foi recusado como "infantil"). O pin pedido era prévia do **Adobe Stock 930040760** (sem licença); para usar,
  licenciar no Adobe Stock e trocar `img/robo-ia/banner-atendimento-*.webp`.
  **27/11 (2ª rodada):** vantagens em destaque, seção de follow-up (lembrete do agendamento + sequência com vídeo para quem demonstrou interesse), funil fictício (9 etapas do CRM), agenda fictícia (duração do serviço + 3 carros por vez + conversa oferecendo horários), tags coloridas.
  ⚠️ **NÃO PUBLICAR ainda com `img/robo-ia/ilustracao-oficina-PROVISORIA.webp`** (marca d'água de "Para quem serve"): veio do Pinterest, com direito autoral, só para o Felipe ver como fica. Trocar por ilustração licenciada ou própria antes do deploy.
  **27/11 (3ª rodada, no ar em `fedeb30`):** hero trocado pela imagem do atendente com notificações (enviada pelo Felipe); tag SEO no hero, grifo "atendente treinado", mídias (vídeo/fotos/texto) nos follow-ups, CTA com ilustração na bola branca + globo girando (canvas, `js/robo-ia.js`, sem three.js), blocos vermelho/verde em "Por que automatizar", tags com fundo escuro, dúvidas em sanfona.
  **Formulário do WhatsApp:** `js/wa-form.js` ganhou etapa 2 opcional (`window.AXIAL_WA_BRIEFING`): nesta página pergunta empresa, site, segmento, atendentes, volume, necessidade, motivo, prazo e sistema; respostas vão ao CRM e viram o texto da conversa. Outras páginas seguem com a "dúvida" livre.
  **GSC 27/11:** 138 indexadas; pedidos aceitos para `blog/caldeira-sem-prontuario-o-que-fazer.html` e `blog/medicao-de-espessura-por-ultrassom.html`.

- **21/11/2026 (lote Sistema NR13):** 10 landings do software, cada uma atacando uma dor diferente (vencimento de inspeção, prontuário digital, autoclave, caldeiras, fiscalização, várias unidades, empresa de inspeção, calibração PSV/manômetro, engenheiro autônomo, inventário). Botão "Falar comigo no WhatsApp" em todas + faixa do sistema. 21 fotos novas do Pexels. Links recíprocos em `sistema-nr13.html`, 12 posts do blog e na página do compressor. Commit `d45de28` + Redeploy, todas 200. Sitemap 139 reenviado; **10/10 indexações aceitas**. Site 140 páginas. **~21/12:** comparar no GSC qual dor puxa mais impressão e clique.

- **15/11/2026 (lote):** 10 landings novas no ar (`e7d5fa8`, Redeploy feito, todas 200) — 5 serviços novos (avaliação de imóveis, perícia, PGR, termografia, periculosidade) + 5 ângulos (quanto custa o alvará, alvará Vila Velha, alvará restaurante, AVCB condomínio, habite-se). Sitemap 129 reenviado; **10/10 indexações aceitas**. Site 130 páginas. Felipe: regra de parceiros vale para todos os serviços.
- **15/11/2026:** fila de indexação zerada — as 4 restantes e as 11 pedidas em 05/11 já estão no Google; sitemap reenviado. Nenhuma página nova fora do registro.
- **05/11/2026:** fila de indexação reconciliada com o Search Console: 73 URLs inspecionadas, 58 já estavam no Google, 11 pedidos aceitos (cota acabou no 12º). Faltam 4: rampa NBR 9050, acessibilidade igreja, hotel/pousada e Guarapari. Guia Vila Velha enviado (aprovação até 15 dias). Felipe autorizou o assistente a fazer toda a indexação no GSC sem pedir OK (ver topo do `INDEXACAO.md`).
- **30/10/2026:** 10 landings no ar (`253941c`, Redeploy feito, todas 200). Sitemap 119 processado. 5 indexações aceitas; cota acabou na 6ª. Site 120 páginas, sitemap 119. Lei ES 12.857/2026 incluída nas páginas de recarga.
- **Site:** 110 páginas, 109 URLs no sitemap. Auditoria `node docs/auditar-indexacao.js` OK em 08/10/2026.
- **08/10/2026:** pesquisa de volume (`PESQUISA-DEMANDA-GV.md`) → **14 landings de serviços novos NO AR** (commit `ac70bc1`).
  Felipe decidiu: **parceiros executam, Axial orça e direciona** — páginas dizem "equipe pronta para atender toda a demanda".
  Depois, **9 páginas de acessibilidade** testando 4 abordagens (segmento, cidade, preço, guia técnico) — commit `15f30b8`.
- **Indexação 08/10:** 8 pedidos aceitos (4 acessibilidade de 07/10 + SPDA, cautelar, inspeção predial, topografia),
  cota acabou no 9º. Sitemap reenviado. Fila restante em `INDEXACAO.md`.
- **Hook de início de sessão** (`.claude/settings.local.json` → `.claude/hooks/fila-indexacao.js`): toda sessão nova
  lista as URLs `[ ]` de `INDEXACAO.md` para pedir indexação antes de qualquer outra coisa (pedido do Felipe).
- **07/10/2026:** 4 landings de acessibilidade com ART no ar (alvará, condomínio, Ministério Público/TAC, ART) —
  hero sem efeito, 16 fotos novas do Pexels (Pinterest descartado: sem licença comercial). Detalhe em `INDEXACAO.md`.
- **Efeito three.js:** removido em 03/10/2026 (pedido do Felipe) — hero com malha estática.
- **Deploy:** push vai para `felipe1santos/site-nr13`; **publicar exige Redeploy manual no Coolify**
  (app *SITE NR13*). Sem Redeploy a página nova dá 404 e não pode ser indexada.
- **Leads → CRM (28/10/2026):** o `js/wa-form.js` (porteiro de todo botão de WhatsApp, 109 páginas) manda as 2 etapas
  para o CRM (crm.nr13sistema.com.br), oferta **Orçamentos** (id `0d7c4e2a-5b1f-4a8e-b3c6-9f2a71e4c805`), com página,
  UTMs, botão clicado e dúvida. Formspree continua. Mensagem direta no número NÃO vira card. Deploy `b48a667`.
- **Backlinks:** 0 no ar · 3 em andamento (Google, Bing, Guia Vila Velha — enviado 05/11, aprovação até 15 dias) · 31 faltando.

## Falta fazer — em ordem

000. ~~Lote 30/10~~ — as 5 restantes já estavam no Google (inspeção 05/11).

0000. **~15/12/2026:** inspecionar o lote de 15/11 e comparar serviços novos × ângulos no Search Console.

00. ~~4 restantes de acessibilidade~~ — já indexadas (inspeção 15/11).
   **Em 30–60 dias:** comparar no Search Console o desempenho das 4 abordagens de acessibilidade para decidir o próximo lote.

0. ~~Indexação do lote de acessibilidade (07/10)~~ — alvará, condomínio, MP e ART solicitados em 08/10. Falta só o recrawl da NBR 9050 (entra com o lote de 08/10).

1. ~~Redeploy~~ feito 03/10 — lotes de 30/09 e 03/10 no ar (200).
2. **Indexação:** 10 pedidos aceitos em 03/10 + sitemap (77) processado. Próximo dia de cota (vira ~04h/05h de Brasília): 4 guias
   novos (checklist já pedido; fila em INDEXACAO.md) + reenviar sitemap (82), depois recrawl de laudo-de-playground,
   laudos-tecnicos-e-art e laudo-de-acessibilidade. ~10/10: inspecionar o lote.
3. **Google Perfil da Empresa** — conferir se as edições (nome Axial Engenharia, categoria, descrição)
   foram aprovadas; resolver as pendências listadas no histórico de `BACKLINKS.md`.
4. **Bing Places** — publicação prevista para 10–15/10 (ETA 7–12 dias). Quando publicar: pegar a URL
   pública e conferir a categoria ("Fabricantes de aço" veio errada da sincronização).
5. **Apple Business — pausado** (Felipe volta depois; dados prontos no Histórico de 04/10 em `BACKLINKS.md`).
   **Diretórios** na ordem da seção 6 de `BACKLINKS.md` (Apontador → Solutudo → GuiaMais →
   Cylex → Hotfrog → TeleListas → Facebook → Pinterest → …). Felipe faz login/verificação; assistente
   preenche e pede OK antes de enviar.
6. **Parcerias e pautas** — e-mail pronto para Portal da Engenharia e JSST (aguarda OK para enviar);
   lista de parceiros (compressores, caldeiraria) e 5 artigos novos em `PARCERIAS-E-PAUTAS.md`.
7. **Servidor (VPS, Felipe):** 301 de `www` → sem `www`, 301 das 4 URLs antigas, `Cache-Control` de
   assets, MIME do `site.webmanifest` — blocos prontos em `NGINX-REDIRECTS.md`.

## Decisões tomadas (03/10/2026 — Felipe: "você decide")

- **Horário oficial:** segunda a sexta, **08h–18h** (o que o site já mostra). Google corrigido em 03/10 (em análise).
- **Área atendida:** a mesma do site — Vitória, Vila Velha, Serra, Cariacica, Viana, Guarapari, Fundão,
  Anchieta, Aracruz, Linhares. Google ajustado em 03/10.
- **YouTube:** https://www.youtube.com/@nr13sistema — no `sameAs` da home (no ar) e enviado ao Google.
- **CNPJ:** não usar o comprovante disponível (não é da Axial). Diretório que exigir CNPJ fica pendente.
- **Perfil duplicado de Cariacica no Google:** remoção é exclusão de dados — fica para o Felipe
  (Gerenciador → marcar o perfil → Remover). Enquanto não verificado, não aparece no Maps.

## Pendências que só o Felipe resolve

- Criar conta / fazer login em cada diretório (Apple, Apontador, Solutudo, GuiaMais, Cylex, Hotfrog,
  TeleListas, Facebook, Pinterest…) — o assistente não cria conta nem entra com senha.
- Confirmar com o parceiro eletricista NR-10, garantia e prazo antes de citar nas páginas.
- Deixar a janela do Chrome aberta (não minimizada) quando o assistente for editar o Google:
  minimizada, o painel congela.

## Parcerias comerciais

| Data | Parceiro | Serviços | Modelo | Páginas no site |
|---|---|---|---|---|
| 03/10/2026 | Eletricista da Grande Vitória (Weverton) | Wallbox, infraestrutura e passagem de cabos, quadros, proteções, adequação para carregadores | Axial capta pelo site e repassa; fica com **20%** | `instalacao-de-wallbox-vitoria-es`, `carregador-de-carro-eletrico-para-empresas-vitoria-es`, `montagem-de-quadro-eletrico-vitoria-es` (+ NT 23 já existente) |

## Linha do tempo

- **16/12/2026** — `sistema-nr12.html`: botões "Adquirir" agora abrem formulário curto (nome + WhatsApp, `js/nr12-checkout.js`)
  → lead no CRM (oferta NR12) → checkout Kiwify (anual `pay.kiwify.com.br/pxXesmt`, mensal `pay.kiwify.com.br/XCH1nzZ`).
  Webhook Kiwify libera o acesso no sistema e o CRM manda o login no WhatsApp (ver `C:\projetos\nr12\docs\KIWIFY.md`).
  Commit site `0c421e5`, deploy Coolify ok. Nenhuma outra página alterada.
- **06/12/2026** — lote de 9 landings de aço por barra com montador de lista (`eba62a2`), 9/9 indexações aceitas, sitemap 151.
  Conferência da fila: 5 últimos pedidos (26–27/11) já estão no Google.
- **01/12/2026** — `sistema-nr12.html` revisada para celular (bloco "Revisão 01/12" no fim de `css/nr12.css`):
  cabeçalho cabe em 320px (Entrar vai pro menu abaixo de 360px), botão de menu e alvos de toque com 44px, select da
  calculadora em 16px (sem zoom no iPhone), grafo de riscos trocado no celular por 4 etapas S → F → P → Categoria
  (`.arv-mob`, preenchido por `js/nr12-risco.js`), botões de largura inteira até 480px, hover dos cards só com mouse,
  card de preço sem proporção fixa fora do desktop; calculadora não estoura mais em 320/768px (select esticava a
  coluna). Bug do menu corrigido em `js/site.js`: com a página rolada o menu abria fora da tela (travava `body`, agora
  trava `html`) — link `site.js?v=20261201a` trocado nas 143 páginas. Testado no Chrome em 320/360/414/768/1024px
  sem rolagem lateral.
- **25/11/2026** — `sistema-nr12.html` refeita: hero com tela real do sistema + capa do laudo, botão **Entrar**
  (→ nr12.nr1sistema.com.br) no topo e no hero, 8 etapas em grade compacta, telas reais (apreciação, plano de ação,
  laudos, visualizador) no lugar dos SVG, seção "9 documentos gerados" + 8 folhas do laudo LAR-2027-0042 com lightbox,
  área de preços (R$ 197/mês ou R$ 997/ano, Pix/cartão/boleto). **Pendente:** link de checkout — os botões "Adquirir"
  apontam para o WhatsApp (TODO no HTML). Imagens em `img/nr12-sistema/`; tags com a paleta do sistema (`.tg-*` em nr12.css).
  Ajuste no mesmo dia: foto de engenheiro de segurança no hero (Pexels, Pinterest descartado por licença),
  "Hoje × Com o sistema" virou duas tabelas empilhadas, e no celular os grupos de cards viram faixa com rolagem lateral.
  Revisão 3 (mesmo dia): removidos "Para quem", CTA final, certificações e o cabeçalho das telas; módulos refeitos
  (lista sem cards, logo após o problema); calculadora com formulário ao lado do caminho e resultado embaixo, sem botão
  de WhatsApp; "Seis falhas que viram auto" em carrossel com ilustração SVG; folhas do laudo em carrossel grande;
  preço em card horizontal 1.6:1 centralizado; NR-10 virou brinde no fim; 65 termos SEO em duas faixas animadas acima do rodapé.
  Revisão 4: calculadora a 90% da largura, fórmula do HRN em uma linha sobre o grafo, sem "Medidas técnicas";
  documentos a 90% com hover azul e quadrados no fundo; folhas em grade 3×; preço vertical de novo; seção NR-10
  removida (fica como brinde só no card de preço); termos dentro do FAQ, 2 linhas, parados, com setas.
  Revisão 5: hero com a imagem do Felipe (engenheiro fotografando prensa) em WebP 1100/1672 + retrato 800×1000 no
  celular, chamada animada "Registrando evidência · Máquina PE-02 · HRN 256" saindo do celular da foto; no celular a
  faixa NR-12/NR-10 some e o texto sobe sobre a base da foto. Cursor terracota + luva nos clicáveis em todo o site.

- **30/10/2026** — Search Console 28 dias: 72 cliques/3,73 mil impressões contra 38/1,53 mil. Criadas 10 páginas: playground (condomínio, escola), carregador (condomínio, Vila Velha), SPDA (instalação, condomínio), civil (engenheiro civil, laudo estrutural, acompanhamento de obra) e renovação do alvará. Links em 19 páginas + home; ata e NT 23 atualizadas com a Lei 12.857/2026. Deploy `253941c` autorizado pelo Felipe; 5 indexações aceitas, cota acabou na 6ª.

- **28/10/2026** — CRM: oferta Orçamentos criada (migration `0005_offer_orcamentos.sql` no repo crm, rodada pelo Felipe no
  SQL Editor); wa-form.js envia leads do site para ela; cache `?v=20261028a`; deploy `b48a667` + Redeploy; teste ponta a ponta OK.

- **08/10/2026 (madrugada)** — Felipe confirmou parceiros para os 14 serviços; texto "equipe pronta" incluído; deploy
  `ac70bc1`; 8 indexações + sitemap 100; hook de fila de indexação criado; 9 páginas de acessibilidade (escola, clínica,
  hotel/pousada, igreja, Vila Velha, Guarapari, quanto custa, guia de banheiro, guia de rampa) — deploy `15f30b8`, sitemap 109.

- **08/10/2026 (início)** — pesquisa de demanda na Grande Vitória (Planejador do Google Ads, faixas; 2 agentes de pesquisa web:
  volumes/concorrência e leis locais); 14 landings criadas com 4–5 fotos Pexels cada (55 WebP novas), links recíprocos em
  14 páginas + pilar de laudos, sitemap 86 → 100, auditoria OK. Deploy pendente da decisão sobre quem executa.

- **03/10/2026** — Google Perfil da Empresa convertido para Axial Engenharia (montagem de estrutura
  metálica); Bing Places importado do Google; 3 landings do cluster recarga veicular/elétrica criadas,
  linkadas no rodapé (45 páginas), na home e na NT 23; sitemap 74 → 77; criado este painel; efeito three.js removido do site; Redeploy feito;
  10 pedidos de indexação aceitos e sitemap reenviado (77 processadas); Google com horário/área/YouTube;
  Bing ressincronizado (ETA 7–12 dias); pesquisa de parcerias e pautas; 5 guias técnicos publicados (checklist de recebimento, calculadora de
  wallbox, modelo de ata para condomínio, maresia, compressor e NR-13).
- **01/10/2026** — varredura de inspeção no Search Console (0 pedidos); lote de 30/09 ainda 404.
- **30/09/2026** — 5 landings (playground, piso, grama, AVCB, projeto de incêndio) + 4 de montagem
  metálica; checklist de backlinks criado.
- Antes disso: ver `INDEXACAO.md` (lotes desde 10/08/2026).
