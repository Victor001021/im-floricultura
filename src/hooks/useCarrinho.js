import { useContext } from "react";
import { CarrinhoContext } from "../context/CarrinhoContext";

function useCarrinho() {
  const context = useContext(CarrinhoContext);

  if (!context)
    throw new Error("useCarrinho deve ser usando dentro de CarrinhoProvider");

  return context;
}

export default useCarrinho;
