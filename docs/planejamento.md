# Planejamento

Registro das decisões do projeto, para quem continuar (pessoa, Claude ou Codex).

## Origem

Vaga na Workana (12/12/2026): site institucional para empresa de tecnologia, apresentando marca, soluções, serviços e contato. Pedia design limpo do setor, navegação boa no celular e no computador, SEO e estrutura pronta para crescer. Esta demo serve de amostra na proposta.

Pedido do William: não pode ter cara de site feito por IA.

## Empresa fictícia

Juntura Tecnologia, software house de Florianópolis, desde 2014, 11 pessoas. Faz sistemas sob medida, integração (ERP, loja virtual, marketplaces), dados e painéis e sustentação. Três produtos: Conecta, Portal B2B e Painel. Três cases fictícios em SC. O rodapé avisa que é demonstração.

## Direção visual

- **Produto:** software house que liga sistemas de empresas médias.
- **Caráter:** exato, sóbrio, um pouco caloroso.
- **Mundo:** prancheta de desenho técnico. Fundo cinza frio de papel vegetal, tinta quase preta, um vermelho de caneta de revisão (`#c2401a`) como único acento.
- **Momento rico:** o diagrama animado da capa (Fig. 01, fluxo de pedidos) e o gráfico do case.
- **Assinatura:** o marcador "Folha 0X" no canto de cada seção, como numeração de prancha.

Evitado de propósito: gradiente roxo/azul, brilho, texto em gradiente, emoji, grade "bento" de cartões iguais, selos "Novo", fundo creme, título em caixa alta espaçada.

## Bibliotecas avaliadas

| Biblioteca | Decisão | Motivo |
|---|---|---|
| GSAP 3 (ScrollTrigger, SplitText, DrawSVG, MotionPath) | **usada** | Padrão dos estúdios; todos os plugins gratuitos desde 2025 |
| Lenis | **usada** | Rolagem suave usada por estúdios, leve |
| Lucide | **usada** | Ícones de traço único, consistentes |
| Astro | **usada** | HTML estático, ótimo para SEO, coleções de conteúdo para blog e cases |
| shadcn/ui | não usada | Bom para aplicativos; o visual padrão é reconhecível em sites |
| Aceternity UI / Magic UI | não usadas | Feixes, brilhos e grades bento viraram o visual típico de site gerado por IA |
| Motion (Framer Motion) | não usada | Exige React; GSAP cobre tudo aqui sem framework no navegador |

## Ferramentas de revisão

- Regras do Unslop (direção em 5 linhas, um acento, sem brilho, cópia sem exagero) aplicadas na construção.
- `impeccable detect` rodado nas páginas: corrigidos contraste do texto secundário, fundo creme (trocado por cinza frio) e rótulos numerados. Restam só avisos de texto pequeno dentro do SVG, que escala com a tela.
- Textos revisados com as regras do Humanizer (sem "não apenas... mas também", sem tríades vazias, sem travessão).

## Preparado para crescer

- Cases e blog são arquivos Markdown: novo case é um arquivo novo.
- Dados da empresa e menu num arquivo só.
- Formulário de contato valida no navegador e confirma na tela. Para produção, ligar a um serviço (Formspree, Resend ou API própria).
- Fácil de adicionar: versão em inglês (i18n do Astro), CMS (Decap, Sanity), páginas de vaga.

## Próximos passos possíveis

- Ligar o formulário a um serviço de e-mail.
- Domínio próprio e `SITE_URL`.
- Fotos reais da equipe e do escritório.

- 15/12/2026: README virou vitrine para clientes; a parte técnica (comandos, variáveis, estrutura, deploy) foi para `docs/TECNICO.md`.
