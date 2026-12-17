import { useNavigate } from "react-router";
import { formatCurrency } from "../utils/helpers";
import ImagemProduto from "./ImagemProduto";

function Items({ item, tipo }) {
  const navigate = useNavigate();

  if (!item) return null;
  function handleClick() {
    navigate(`/detalhes/${tipo}/${item.id}`);
  }

  let descricao = "";
  let preco = "";

  if (tipo === "flor") {
    descricao = item.significado;
    preco = `${formatCurrency(item.preco)}/${item.unidade}`;
  }

  if (tipo === "buque" || tipo === "cesta") {
    descricao = item.descricao;
    preco = `A partir de ${formatCurrency(item.preco_a_partir_de)}`;
  }

  if (tipo === "presente") {
    descricao = item.descricao;
    preco = `A partir de ${formatCurrency(item.preco)}`;
  }

  return (
    <div className="card" onClick={handleClick}>
      {item.selos?.map((selo) => (
        <span className="selo">{selo}</span>
      ))}
      <ImagemProduto
        src={item.imagem || "/public/logo.jpeg"}
        alt={"Imagem de " + item.nome}
      />
      {/* <img
        src={`${item.imagem ?? "/public/logo.jpeg"}`}
        alt={`Imagem de ${item.nome}`}
        loading="lazy"
      /> */}
      <div className="card-items">
        <h4>{item.nome}</h4>
        <span>{descricao}</span>
      </div>
      <p>{preco}</p>
    </div>
  );
}

export default Items;
