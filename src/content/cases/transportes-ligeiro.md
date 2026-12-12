---
cliente: Transportes Ligeiro
setor: Logística
cidade: Joinville, SC
titulo: Área do cliente com rastreio, comprovante de entrega e segunda via de fatura
resumo: Metade das ligações para a central era para perguntar onde estava a carga. Construímos uma área do cliente que responde isso sozinha.
servico: Sistemas sob medida
prazo: 12 semanas
ordem: 3
numeros:
  - valor: "48%"
    rotulo: menos ligações para a central no segundo mês
  - valor: "2.300"
    rotulo: clientes com acesso ativo
  - valor: "99,9%"
    rotulo: de disponibilidade no último semestre
---

## O cenário

A Ligeiro atende indústrias do norte catarinense. O rastreio existia no sistema de gestão de transporte, mas só a equipe interna via. Cliente que queria saber da carga ligava, e a central parava para consultar.

## O que fizemos

- Entrevistamos a central e cinco clientes para entender o que eles perguntavam de verdade.
- Construímos uma área do cliente com login por CNPJ: cargas em andamento, foto do comprovante de entrega e segunda via de fatura.
- O sistema lê os eventos de rastreio do sistema de transporte a cada cinco minutos.
- Ficamos com a sustentação: monitoramento, backups e atualizações mensais.

## O resultado

A central passou a cuidar de exceções (avaria, reentrega) em vez de responder "sua carga está a caminho". A área do cliente virou argumento de venda do comercial.
