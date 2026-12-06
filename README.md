# Entregável 3 - React com useState

Projeto React + Vite com Tailwind CSS v3. Tem três partes:

1. Contador com `useState` (botões + e -).
2. Carrinho de compras (adicionar, remover e total).
3. Formulário de checkout com validação do nome.

## Como rodar localmente

Pré-requisito: ter o [Node.js](https://nodejs.org) instalado.

```bash
git clone https://github.com/Teuzz77/entregavel-03.git
cd entregavel-03
npm install
npm run dev
```

Depois abra no navegador o endereço que aparecer no terminal (normalmente `http://localhost:5173`).

## Pergunta

**Por que não devemos mutar o estado diretamente (ex: carrinho.push(item)) e qual a importância do spread operator ([...carrinho, item]) no React?**

O React só atualiza a tela quando o estado recebe um valor novo. Se eu uso `carrinho.push(item)`, o array continua sendo o mesmo na memória, então o React não percebe a mudança e a tela pode não atualizar.

Com o spread, `[...carrinho, item]`, eu crio um array novo com os itens antigos mais o novo. Aí o React vê que mudou e atualiza a tela. Além disso, o estado antigo não é alterado, o que evita bugs.
