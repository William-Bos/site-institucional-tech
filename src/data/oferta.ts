// Serviços e soluções: usados na página inicial e nas páginas próprias.
export const servicos = [
  {
    slug: 'sistemas-sob-medida',
    titulo: 'Sistemas sob medida',
    resumo: 'Portais internos, áreas de cliente e sistemas de gestão para o processo que nenhum software pronto atende do jeito certo.',
    entregas: ['Levantamento com quem usa o processo no dia a dia', 'Protótipo navegável antes da primeira linha de código', 'Sistema web responsivo com controle de acesso por perfil', 'Documentação e repositório em nome do cliente'],
    stack: 'TypeScript · React · Java/Spring · Python/FastAPI · PostgreSQL',
    icone: 'LayoutPanelLeft',
  },
  {
    slug: 'integracoes',
    titulo: 'Integração de sistemas',
    resumo: 'ERP, loja virtual, marketplaces, transportadoras e banco conversando sozinhos. Acaba a redigitação e o estoque deixa de divergir.',
    entregas: ['Mapa dos sistemas e dos dados que trocam entre si', 'Conectores via API, webhook ou arquivo, com nova tentativa automática', 'Fila de erros com motivo claro e botão de reprocessar', 'Alertas quando uma integração para'],
    stack: 'REST · webhooks · filas · EDI · SFTP',
    icone: 'Cable',
  },
  {
    slug: 'dados-e-paineis',
    titulo: 'Dados e painéis',
    resumo: 'Os números que a diretoria pede toda segunda-feira, atualizados sozinhos e com a mesma definição para todo mundo.',
    entregas: ['Definição de indicadores junto com a gestão', 'Base de dados única, alimentada pelos sistemas que já existem', 'Painéis por área, com acesso por perfil', 'Relatórios enviados por e-mail no horário combinado'],
    stack: 'PostgreSQL · dbt · Metabase · Power BI',
    icone: 'ChartLine',
  },
  {
    slug: 'sustentacao',
    titulo: 'Sustentação e nuvem',
    resumo: 'Depois que o sistema entra no ar, alguém precisa olhar. Monitoramos, atualizamos e respondemos em prazo combinado em contrato.',
    entregas: ['Monitoramento de disponibilidade e de erros', 'Backups testados com restauração periódica', 'Atualizações de segurança mensais', 'Atendimento por chamado com prazo de resposta definido'],
    stack: 'AWS · Google Cloud · Docker · GitHub Actions',
    icone: 'ServerCog',
  },
] as const;

export const solucoes = [
  {
    slug: 'conecta',
    nome: 'Juntura Conecta',
    tipo: 'Hub de integração',
    resumo: 'Recebe pedidos da loja virtual e dos marketplaces, lança no ERP, devolve nota fiscal e rastreio, e acerta o estoque em todos os canais.',
    pontos: ['Conectores prontos para os ERPs mais usados no varejo', 'Painel com cada pedido e o caminho que ele fez', 'Reprocessamento com um clique quando algo falha', 'Implantação em 3 a 6 semanas'],
  },
  {
    slug: 'portal-b2b',
    nome: 'Juntura Portal B2B',
    tipo: 'Pedidos de revendedores',
    resumo: 'Revendedores fazem pedido, consultam boleto e acompanham entrega sem ligar para o comercial. A tabela de preço vem do ERP.',
    pontos: ['Tabela e condições por cliente', 'Segunda via de boleto e nota', 'Funciona no celular do representante', 'Pedido cai direto no ERP'],
  },
  {
    slug: 'painel',
    nome: 'Juntura Painel',
    tipo: 'Indicadores da operação',
    resumo: 'Vendas, margem, estoque parado e prazo de entrega num só lugar, atualizados de hora em hora a partir dos sistemas que a empresa já usa.',
    pontos: ['Indicadores definidos com a gestão', 'Alertas por e-mail ou WhatsApp', 'Acesso por área e por filial', 'Exporta para planilha quando precisar'],
  },
] as const;
