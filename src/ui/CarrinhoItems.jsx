import { HiOutlineTrash } from "react-icons/hi";
import useCarrinho from "../hooks/useCarrinho";
import { abrirWhatsApp, formatCurrency } from "../utils/helpers";
import { FaWhatsapp } from "react-icons/fa";
import toast from "react-hot-toast";
import { useNavigate } from "react-router";
import { useEffect } from "react";

function CarrinhoItems() {
  const { carrinho, dispatch } = useCarrinho();
  const navigate = useNavigate();
  const valorTotal = carrinho.reduce(
    (total, item) => total + item.preco * item.quantidade,
    0,
  );

  function handleDelete(id) {
    dispatch({
      type: "removerItem",
      payload: id,
    });

    toast.success("Item removido do carrinho");
  }
  function aumentarQuantidade(id) {
    dispatch({
      type: "aumentarQuantidade",
      payload: id,
    });
  }
  function diminuirQuantidade(id) {
    dispatch({
      type: "diminuirQuantidade",
      payload: id,
    });
  }

  useEffect(
    function () {
      if (!carrinho.length) {
        toast.error(
          "Seu carrinho está vazio, adicione alguns itens para continuar",
          {
            id: "carrinho-vazio",
          },
        );
        navigate("/");
      }
    },
    [carrinho.length, navigate],
  );

  if (!carrinho.length) return <h2>Carrinho vazio, adicione alguns itens</h2>;

  return (
    <>
      <div className="header-carrinho">
        <h2 className="titulo-carrinho">Seu carrinho</h2>

        <button
          type="button"
          className="limpar"
          aria-label="Limpar carrinho"
          onClick={() => {
            dispatch({ type: "limpar" });
          }}
        >
          <span className="limpar-carrinho">Limpar carrinho</span>
          <HiOutlineTrash />
        </button>
      </div>
      <div className="carrinho-items">
        {carrinho.map((item) => (
          <div className="item" key={item.carrinhoId}>
            {item.imagem && <img src={item.imagem} alt={item.nome} />}
            <div className="item-info">
              <h4>{item.nome}</h4>
              {item.cor && item.tamanho && (
                <span>
                  {item.cor}
                  {item.tamanho && " - "}
                  Tamanho {item.tamanho}
                </span>
              )}
              {!item.cor && !item.tamanho && <span>Tamanho e cor únicos</span>}
              {item.cor && !item.tamanho && <span>{item.cor}</span>}
              {item.tamanho && !item.cor && <span>Tamanho {item.tamanho}</span>}
              <p className="item-info-preco">{formatCurrency(item.preco)}</p>
              <div className="item-actions">
                <button onClick={() => diminuirQuantidade(item.carrinhoId)}>
                  -
                </button>
                <p>{item.quantidade}</p>
                <button onClick={() => aumentarQuantidade(item.carrinhoId)}>
                  +
                </button>
              </div>
            </div>

            <button
              className="remover-item"
              onClick={() => handleDelete(item.carrinhoId)}
            >
              <HiOutlineTrash />
            </button>
          </div>
        ))}
      </div>

      <div className="resumo">
        <div className="valores">
          <p>Subtotal</p>
          <p>{formatCurrency(valorTotal)}</p>
        </div>
        <div className="valores">
          <p>Entrega (opcional)</p>
          <p>A calcular</p>
        </div>
        <div className="valor-total">
          <p>Total</p>
          <p>{formatCurrency(valorTotal)}</p>
        </div>
      </div>

      <div className="concluir-pedido">
        <button onClick={() => abrirWhatsApp(carrinho)}>
          <FaWhatsapp /> Concluir pedido via WhatsApp
        </button>
        <p>Ao clicar em concluir você será redirecionado ao WhatsApp</p>
      </div>
    </>
  );
}

export default CarrinhoItems;
