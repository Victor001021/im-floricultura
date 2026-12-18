import dadosCampanhas from "../data/campanhas-banners.json";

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

function obterDataSaoPaulo(date = new Date()) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: dadosCampanhas.configuracao?.fuso_horario || "America/Sao_Paulo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);
}

export function obterCampanhaAtiva(dataReferencia = new Date()) {
  const hoje = obterDataSaoPaulo(dataReferencia);
  const { campanhas = [], configuracao = {} } = dadosCampanhas;

  const ativasNoPeriodo = campanhas
    .filter((campanha) => {
      if (!campanha.ativa || !campanha.data_inicio || !campanha.data_fim) {
        return false;
      }
      return hoje >= campanha.data_inicio && hoje <= campanha.data_fim;
    })
    .sort((a, b) => (b.prioridade ?? 0) - (a.prioridade ?? 0));

  if (ativasNoPeriodo.length > 0) {
    return ativasNoPeriodo[0];
  }

  return (
    campanhas.find((c) => c.id === configuracao.campanha_padrao) ||
    campanhas.find((c) => c.id === "institucional") ||
    campanhas[0]
  );
}
