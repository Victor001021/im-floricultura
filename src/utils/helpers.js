export const formatCurrency = (value) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);

export function gerarMensagem(carrinho) {
  const valorTotal = carrinho.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0,
  );

  const produtos = carrinho.map((item, index) => {
    const subtotal = item.preco * item.quantidade;

    return `
${index + 1}. ${item.nome}
${item.tamanho ? `- Tamanho: ${item.tamanho}\n` : ""}${item.cor ? `- Cor: ${item.cor}\n` : ""}${item.unidade ? `- Unidade: ${item.unidade}\n` : ""}- Quantidade: ${item.quantidade}
- Subtotal: ${formatCurrency(subtotal)}
`;
  });

  const mensagem = `
Olá! Gostaria de fazer o seguinte pedido:

${produtos.join("\n")}

*Total do pedido: ${formatCurrency(valorTotal)}*

Gostaria de confirmar a disponibilidade e combinar a entrega. Obrigado!
`;

  return mensagem;
}

export function abrirWhatsApp(carrinho) {
  const telefone = "5511934201297";

  const mensagem = gerarMensagem(carrinho);

  const url = `https://wa.me/${telefone}?text=${encodeURIComponent(mensagem)}`;

  window.open(url, "_blank", "noopener,noreferrer");
}
