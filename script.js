 
 let nome = prompt('Digite seu nome:');
let cpf = prompt('Digite seu CPF:');
let saldo = Number(prompt('Digite seu saldo:'));

let produtos = [
  { nome: 'secador', preco: 50 },
  { nome: 'geladeira', preco: 3000 },
  { nome: 'kit prato', preco: 40 },
  { nome: 'lençol', preco: 100 }
];

let produtoCliente = prompt('Digite seu produto:');
let produtoEncontrado = false;

for (let i = 0; i < produtos.length; i++) {
  let nomeProduto = produtos[i].nome;
  let precoProduto = produtos[i].preco;

  if (produtoCliente.toLowerCase() == nomeProduto.toLowerCase()) {
    console.log(`O produto ${nomeProduto} está disponível no estoque!`);
    produtoEncontrado = true;

    if (saldo >= precoProduto) {
      saldo -= precoProduto;
      console.log(`Parabéns ${nome}! Você comprou ${nomeProduto} por R$${precoProduto}.`);
      console.log(`Seu novo saldo é R$${saldo.toFixed(2)}.`);
    } else {
      console.log(`Saldo insuficiente! Seu saldo é R$${saldo}, e o produto custa R$${precoProduto}.`);
    }
    break;
  }
}

if (!produtoEncontrado) {
  console.log('Produto não encontrado no estoque. Compra falhou!');
}