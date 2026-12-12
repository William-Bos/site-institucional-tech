---
cliente: Distribuidora Rio Novo
setor: Distribuição de material elétrico
cidade: Blumenau, SC
titulo: Pedidos da loja virtual e de dois marketplaces entrando sozinhos no ERP
resumo: Três pessoas passavam a manhã redigitando pedidos. Hoje o pedido chega ao ERP em menos de dois minutos e o estoque é o mesmo em todos os canais.
servico: Integração de sistemas
prazo: 9 semanas
ordem: 1
numeros:
  - valor: "31 h"
    rotulo: por semana deixaram de ser gastas redigitando pedidos
  - valor: "< 2 min"
    rotulo: entre a venda e o pedido aparecer no ERP
  - valor: "0,4%"
    rotulo: dos pedidos caem na fila de revisão, todos com o motivo escrito
---

## O cenário

A Rio Novo vende para eletricistas e construtoras pela loja virtual própria e por dois marketplaces. Cada canal tinha o seu painel. Toda manhã, três pessoas do comercial abriam os painéis, copiavam os pedidos da noite anterior e lançavam um a um no ERP.

O estoque era acertado à mão no fim do dia. Em semana de promoção, a loja vendia produto que já tinha acabado no depósito, e o cancelamento virava reclamação.

## O que fizemos

- Mapeamos com o comercial e com o depósito o caminho de um pedido, do clique do cliente até a etiqueta colada na caixa.
- Ligamos os três canais ao ERP pelo **Juntura Conecta**. O pedido entra, o cliente é cadastrado se não existir e a nota volta para o canal com o rastreio.
- O estoque passou a ser enviado para os canais a cada movimentação no ERP, e não mais uma vez por dia.
- Pedidos com problema (CPF inválido, produto sem cadastro, frete divergente) vão para uma fila com o motivo escrito em português. Quem corrige aperta "reprocessar".

## O resultado

As três pessoas que digitavam pedidos foram para o atendimento a construtoras, que era onde a empresa queria crescer. Nos primeiros três meses não houve nenhuma venda de produto sem estoque nos marketplaces.
