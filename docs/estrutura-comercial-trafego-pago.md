# Estrutura Comercial (Propaganda e Tráfego Pago)

## 1. Páginas comerciais criadas

- Página principal de conversão: `/consulta-pediatra`
- Variação para Meta Ads: `/campanhas/meta-puericultura`
- Variação para Google Ads: `/campanhas/google-alergia-infantil`
- Página de confirmação de conversão: `/obrigado`

Todas as páginas de campanha foram marcadas para `noindex`, evitando canibalização com páginas orgânicas.

## 2. Fluxo comercial recomendado

1. Anúncio (Meta/Google) ->
2. Landing específica por intenção ->
3. Formulário com captura de UTM ->
4. Página `/obrigado` ->
5. Contato ativo da equipe via WhatsApp (SLA curto)

## 3. Convenção de rastreio UTM

Use sempre os campos abaixo:

- `utm_source`: meta | google
- `utm_medium`: paid_social | cpc
- `utm_campaign`: nome_da_campanha
- `utm_content`: criativo_variacao
- `utm_term`: termo (em campanhas de pesquisa)

Campos adicionais suportados automaticamente:

- `gclid`
- `fbclid`

## 4. Estrutura de campanhas por canal

### Meta Ads (Topo e meio de funil)

- Campanha 1: Puericultura
  - Conjunto A: mães com bebês 0-2 anos
  - Conjunto B: pais com crianças 3-7 anos
- Campanha 2: Introdução alimentar
  - Conjunto A: novos pais
  - Conjunto B: interesse em alimentação infantil

### Google Ads (Meio e fundo de funil)

- Campanha 1: Alergia Infantil (Pesquisa)
  - Grupo de anúncios: alergia alimentar infantil
  - Grupo de anúncios: alergia respiratória infantil
- Campanha 2: Pediatra Particular (Pesquisa)
  - Grupo de anúncios: pediatra em salvador
  - Grupo de anúncios: consulta pediatra particular

## 5. Regras comerciais para aumentar conversão

- CTA único por página (agendamento)
- Formulário curto para tráfego frio (versão compacta)
- Prova de confiança acima da dobra (autoridade médica e método)
- Retorno rápido da equipe comercial (ideal em até 15 minutos)

## 6. Indicadores de performance (KPIs)

- CPC e CTR por campanha
- Taxa de conversão da landing (visitante -> lead)
- Custo por lead (CPL)
- Taxa de contato efetivo (lead -> conversa)
- Taxa de agendamento (lead -> consulta marcada)

## 7. Rotina operacional semanal

- Segunda: revisão de termos de busca e negativas (Google)
- Quarta: troca de criativos e testes A/B (Meta)
- Sexta: análise de CPL por origem e ajuste de orçamento

## 8. Próximo passo recomendado

Integrar o endpoint `/api/lead` com CRM ou automação (por exemplo: webhook para RD Station, HubSpot ou planilha) para acompanhar o funil completo até consulta realizada.
