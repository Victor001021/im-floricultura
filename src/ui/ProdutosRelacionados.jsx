import { useEffect, useState } from "react";
import catalogo from "../data/catalogo_im_floricultura.json";
import Items from "./Items";

// Embaralha os produtos usando o algoritmo Fisher-Yates
function embaralhar(array) {
  const copia = [...array];

  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [copia[i], copia[j]] = [copia[j], copia[i]];
  }

  return copia;
}

function ProdutosRelacionados({ itemAtual, tipoAtual }) {
  const [relacionados, setRelacionados] = useState([]);

  useEffect(() => {
    // Junta flores, buquês e cestas em um único array
    const todosProdutos = [
      ...catalogo.flores_avulsas.map((item) => ({
        ...item,
        tipo: "flor",
      })),

      ...catalogo.produtos.map((item) => ({
        ...item,
        tipo: item.categoria === "buques" ? "buque" : "cesta",
      })),
    ];

    // Filtra apenas produtos com selos e remove o produto atual
    const produtosComSelos = todosProdutos.filter(
      (item) =>
        item.selos?.length > 0 &&
        !(item.id === itemAtual.id && item.tipo === tipoAtual),
    );

    const sorteados = embaralhar(produtosComSelos);

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRelacionados(sorteados.slice(0, 6));
  }, [itemAtual.id, tipoAtual]);

  if (relacionados.length === 0) return null;

  return (
    <section className="produtos-relacionados">
      <h2>Você também pode se interessar</h2>

      <div className="items">
        {relacionados.map((item) => (
          <Items item={item} tipo={item.tipo} key={`${item.tipo}-${item.id}`} />
        ))}
      </div>
    </section>
  );
}

export default ProdutosRelacionados;
