import { createContext, useEffect, useReducer } from "react";
import carrinhoReducer from "../reducers/cartReducer";

const CarrinhoContext = createContext();

function CarrinhoProvider({ children }) {
  const [carrinho, dispatch] = useReducer(carrinhoReducer, [], () => {
    const carrinhoSalvo = localStorage.getItem("carrinho");
    return carrinhoSalvo ? JSON.parse(carrinhoSalvo) : [];
  });

  useEffect(
    function () {
      localStorage.setItem("carrinho", JSON.stringify(carrinho));
    },
    [carrinho],
  );

  return (
    <CarrinhoContext.Provider value={{ carrinho, dispatch }}>
      {children}
    </CarrinhoContext.Provider>
  );
}
// eslint-disable-next-line react-refresh/only-export-components
export { CarrinhoContext, CarrinhoProvider };
