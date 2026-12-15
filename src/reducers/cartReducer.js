function carrinhoReducer(state, action) {
  switch (action.type) {
    case "adicionarItem": {
      const itemExistente = state.find(
        (item) =>
          item.id === action.payload.id &&
          item.tamanho === action.payload.tamanho &&
          item.cor === action.payload.cor,
      );

      if (itemExistente) {
        return state.map((item) =>
          item.carrinhoId === itemExistente.carrinhoId
            ? { ...item, quantidade: item.quantidade + 1 }
            : item,
        );
      }

      return [...state, action.payload];
    }
    case "removerItem":
      return state.filter((item) => item.carrinhoId !== action.payload);
    case "limpar":
      return [];
    case "aumentarQuantidade":
      return state.map((item) =>
        item.carrinhoId === action.payload
          ? { ...item, quantidade: item.quantidade + 1 }
          : item,
      );
    case "diminuirQuantidade":
      return state.map((item) =>
        item.carrinhoId === action.payload && item.quantidade > 1
          ? { ...item, quantidade: item.quantidade - 1 }
          : item,
      );
    default:
      throw new Error("Ação desconhecida");
  }
}
export default carrinhoReducer;
