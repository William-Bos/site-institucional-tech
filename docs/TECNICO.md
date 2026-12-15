<!-- Parte técnica (antigo README). O README.md da raiz é a vitrine para clientes. -->

# Juntura · site institucional de empresa de tecnologia

Site institucional de uma software house **fictícia** (Juntura Tecnologia, Florianópolis). Projeto de demonstração: empresa, clientes, equipe e números são inventados.

Páginas: início, soluções, serviços, cases (com página por case), sobre, contato (formulário com validação) e insights (blog), mais 404.

## Stack

- [Astro](https://astro.build) gerando HTML estático (bom para SEO e carregamento rápido)
- Tailwind CSS 4
- [GSAP](https://gsap.com) com ScrollTrigger, SplitText, DrawSVG e MotionPath (todos gratuitos desde a versão 3.13)
- [Lenis](https://lenis.darkroom.engineering) para rolagem suave
- Ícones [Lucide](https://lucide.dev), fontes Schibsted Grotesk e IBM Plex Mono servidas pelo próprio site

## SEO

Título e descrição por página, URL canônica, Open Graph, dados estruturados (Organization e Article), `sitemap-index.xml` gerado no build, `robots.txt`, HTML semântico e `lang="pt-BR"`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
```

## Publicar na Vercel

Importe o repositório em vercel.com/new. A Vercel reconhece o Astro sozinha. Com domínio próprio, defina a variável `SITE_URL` e ajuste o `public/robots.txt`.

## Onde mexer

| O quê | Arquivo |
|---|---|
| Nome, contatos, menu | `src/data/empresa.ts` |
| Serviços e soluções | `src/data/oferta.ts` |
| Cases | `src/content/cases/*.md` (um arquivo por case) |
| Textos do blog | `src/content/insights/*.md` |
| Cores e fontes | `src/styles/global.css` (`@theme`) |
| Animações | `src/scripts/movimento.ts` |

Planejamento e decisões: [docs/planejamento.md](planejamento.md).
