function BotaoOpcao({ children, opcao, onSelect, opcaoSelecionada }) {
  return (
    <button
      className={`botao-opcao ${opcao === opcaoSelecionada ? "selecionado" : ""}`}
      type="button"
      onClick={() => onSelect(opcao)}
    >
      {children}
    </button>
  );
}

export default BotaoOpcao;
