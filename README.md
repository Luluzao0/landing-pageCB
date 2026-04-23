# Landing Page Pediátrica - Next.js

Projeto Next.js com foco em:

- Landing page principal de alta conversão para pediatria
- Estrutura SEO para ranqueamento orgânico
- Estrutura comercial para campanhas de tráfego pago

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Rotas principais

### Site orgânico

- `/` (home principal)
- `/especialidades/puericultura`
- `/especialidades/alergia-imunologia-infantil`
- `/especialidades/introducao-alimentar`
- `/guias`
- `/guias/alergia-alimentar-infantil`
- `/guias/introducao-alimentar-sem-stress`
- `/guias/sono-infantil-rotina-saudavel`

### Comercial e tráfego pago

- `/consulta-pediatra`
- `/campanhas/meta-puericultura`
- `/campanhas/google-alergia-infantil`
- `/obrigado`

## SEO técnico

- `src/app/sitemap.ts`
- `src/app/robots.ts`
- Metadata por página e Schema JSON-LD na home

## Captação e rastreio

- Formulário com captura de UTM em `src/components/lead-capture-form.tsx`
- Endpoint de recebimento de lead em `src/app/api/lead/route.ts`

## Documentação estratégica

- `docs/seo-rankeamento-web.md`
- `docs/estrutura-comercial-trafego-pago.md`

## Build e qualidade

```bash
npm run lint
npm run build
```
