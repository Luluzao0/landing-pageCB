# Plano de Rankeamento Web (SEO)

## 1. Arquitetura SEO implementada

- Página principal (intenção comercial geral): `/`
- Páginas de serviço (intenção local/transacional):
  - `/especialidades/puericultura`
  - `/especialidades/alergia-imunologia-infantil`
  - `/especialidades/introducao-alimentar`
- Cluster informacional (topo/meio de funil):
  - `/guias`
  - `/guias/alergia-alimentar-infantil`
  - `/guias/introducao-alimentar-sem-stress`
  - `/guias/sono-infantil-rotina-saudavel`

## 2. Mapa de palavras-chave por página

- `/`
  - pediatra em salvador
  - pediatria humanizada
  - consulta pediatra particular
- `/especialidades/puericultura`
  - puericultura em salvador
  - consulta de puericultura
- `/especialidades/alergia-imunologia-infantil`
  - alergia infantil salvador
  - imunologista infantil
- `/especialidades/introducao-alimentar`
  - introdução alimentar bebê
  - pediatra introdução alimentar
- `/guias/alergia-alimentar-infantil`
  - alergia alimentar infantil
  - sinais de alergia alimentar
- `/guias/introducao-alimentar-sem-stress`
  - como fazer introdução alimentar
  - bebê rejeita comida
- `/guias/sono-infantil-rotina-saudavel`
  - rotina de sono infantil
  - bebê acorda muito à noite

## 3. Itens técnicos já implementados

- Metadata por página (title, description e canonical quando aplicável)
- Sitemap XML dinâmico em `/sitemap.xml`
- Robots em `/robots.txt` com foco em indexação de páginas orgânicas
- Estrutura semântica com H1, H2, conteúdo em blocos e links internos
- Schema JSON-LD (Physician e FAQ) na home

## 4. Estratégia de interlinking

- Home distribui autoridade para especialidades e hub de guias
- Guias apontam para página comercial (`/consulta-pediatra`) para conversão assistida
- Páginas de especialidade apontam para guias e CTA de agendamento

## 5. Roadmap recomendado (próximos 30-60 dias)

- Publicar 2 novos guias por mês com foco em dúvidas frequentes dos pais
- Criar página local adicional para termos de geo-intenção (bairro/cidade)
- Implementar seção de depoimentos com dados reais e atualização recorrente
- Integrar Search Console e monitorar CTR por título/meta description
- Acompanhar posições por cluster e otimizar páginas com maior impressão e baixa taxa de clique
