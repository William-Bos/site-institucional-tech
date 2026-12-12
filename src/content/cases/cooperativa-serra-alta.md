---
cliente: Cooperativa Serra Alta
setor: Agroindústria
cidade: Chapecó, SC
titulo: Painel de recebimento de grãos para 14 unidades, atualizado de hora em hora
resumo: A diretoria recebia uma planilha montada à mão toda segunda-feira. Agora vê o recebimento de cada unidade no mesmo dia, com a mesma definição de umidade e desconto.
servico: Dados e painéis
prazo: 7 semanas
ordem: 2
numeros:
  - valor: "14"
    rotulo: unidades de recebimento no mesmo painel
  - valor: "1 h"
    rotulo: de atraso máximo entre a balança e o painel
  - valor: "6 h"
    rotulo: por semana que o analista gastava montando a planilha
---

## O cenário

Cada unidade da cooperativa registrava o recebimento de grãos no sistema da balança e mandava um resumo por e-mail. Um analista juntava tudo numa planilha que chegava à diretoria na segunda-feira, já com uma semana de atraso.

Pior: cada unidade calculava o desconto por umidade de um jeito. Os números não fechavam com o financeiro.

## O que fizemos

- Reunimos gestão, financeiro e dois gerentes de unidade para escrever a definição de cada indicador, numa página só.
- Montamos uma base de dados central que lê o sistema da balança de cada unidade de hora em hora.
- Publicamos painéis por perfil: a diretoria vê o consolidado, cada gerente vê a própria unidade.
- Criamos um alerta para quando uma unidade para de enviar dados por mais de duas horas.

## O resultado

A reunião de segunda-feira passou a discutir decisão, e não mais conferência de número. O analista que montava a planilha agora cuida da qualidade do dado nas unidades.
