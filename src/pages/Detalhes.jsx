import { useParams } from "react-router";
import catalogo from "../data/catalogo_im_floricultura.json";
import { formatCurrency } from "../utils/helpers";
import useCarrinho from "../hooks/useCarrinho";
import { useState } from "react";
import BotaoOpcao from "../ui/BotaoOpcao";
import toast from "react-hot-toast";
import Breadcrumb from "../ui/Breadcrumb";
import ProdutosRelacionados from "../ui/ProdutosRelacionados";

function Detalhes() {
  const { itemId, tipo } = useParams();
  const { carrinho, dispatch } = useCarrinho();
  const [tamanhoSelecionado, setTamanhoSelecionado] = useState("");
  const [corSelecionada, setCorSelecionada] = useState("");
  const [quantidade, setQuantidade] = useState(1);

  let item;

  if (tipo === "flor") {
    item = catalogo.flores_avulsas.find((flor) => flor.id === itemId);
  }

  if (tipo === "buque" || tipo === "cesta") {
    item = catalogo.produtos.find((produto) => produto.id === itemId);
  }

  if (tipo === "presente") {
    item = catalogo.presentes_e_complementos.find(
      (produto) => produto.id === itemId,
    );
  }

  if (!item) return <h2>Produto não encontrado</h2>;

  const podeAdicionar =
    (!item.tamanhos?.length || tamanhoSelecionado) &&
    (!item.cores?.length || corSelecionada);

  console.log(carrinho);

  const preco = item.preco_a_partir_de ?? item.preco;

  const precoExibido =
    tipo === "flor"
      ? `${formatCurrency(item.preco)} / ${item.unidade}`
      : formatCurrency(item.preco_a_partir_de ?? item.preco);

  const categorias = {
    flor: {
      nome: "Flores",
      url: "/flores",
    },
    buque: {
      nome: "Buquês",
      url: "/buques",
    },
    cesta: {
      nome: "Cestas",
      url: "/cestas",
    },
    presente: {
      nome: "Presentes",
      url: "/presentes",
    },
  };

  function adicionarItem() {
    dispatch({
      type: "adicionarItem",
      payload: {
        // carrinhoId: crypto.randomUUID(),
        carrinhoId: Date.now().toString(),
        id: item.id,
        nome: item.nome,
        preco: preco,
        quantidade,
        ...(item.imagem && {
          imagem: item.imagem,
        }),

        ...(item.tamanhos && {
          tamanho: tamanhoSelecionado,
        }),

        ...(item.cores && {
          cor: corSelecionada,
        }),
      },
    });
    toast.success("Item adicionado ao carrinho");
  }

  return (
    <>
      <Breadcrumb caminhos={[categorias[tipo], { nome: item.nome }]} />
      <div className="detalhes">
        <img src={item.imagem || "/public/logo.png"} alt={item.nome} />

        <div className="detalhes-info">
          <h2>{item.nome}</h2>

          <p>
            {item.significado
              ? `Significado: ${item.significado}`
              : `Descrição: ${item.descricao}`}
          </p>

          <p>
            A partir de <span>{precoExibido}</span>
          </p>

          {item.tamanhos && (
            <>
              <p>Tamanho</p>
              <div className="botoes">
                {item.tamanhos?.map((tamanho) => (
                  <BotaoOpcao
                    opcao={tamanho}
                    onSelect={setTamanhoSelecionado}
                    opcaoSelecionada={tamanhoSelecionado}
                    key={tamanho}
                  >
                    {tamanho}
                  </BotaoOpcao>
                ))}
              </div>
            </>
          )}

          {item.cores && (
            <>
              <p>Cor</p>
              <div className="botoes">
                {item.cores?.map((cor) => (
                  <BotaoOpcao
                    opcao={cor}
                    onSelect={setCorSelecionada}
                    opcaoSelecionada={corSelecionada}
                    key={cor}
                  >
                    {cor}
                  </BotaoOpcao>
                ))}
              </div>
            </>
          )}

          <div className="detalhes-actions">
            <div className="detalhes-quantidade">
              <button onClick={() => setQuantidade((q) => q - 1)}>-</button>
              <span>{quantidade}</span>
              <button onClick={() => setQuantidade((q) => q + 1)}>+</button>
            </div>
            <button
              className="btn-adicionar"
              disabled={!podeAdicionar}
              type="button"
              onClick={adicionarItem}
            >
              Adicionar ao carrinho
            </button>
          </div>
        </div>

        {/* {item.selos?.map((selo) => (
        <span className="selo" key={selo}>
          {selo}
        </span>

           {item.ocasioes?.length > 0 && (
          <p>Ocasiões: {item.ocasioes.join(", ")}</p>
        )}
      ))} */}
      </div>

      <ProdutosRelacionados itemAtual={item} tipoAtual={tipo} />
    </>
  );
}

export default Detalhes;
