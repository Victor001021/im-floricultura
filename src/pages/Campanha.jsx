import catalogo from "../data/catalogo_im_floricultura.json";
import dadosCampanha from "../data/campanhas-banners.json";
import { useEffect, useState } from "react";
import Items from "../ui/Items";
import { useParams } from "react-router";

const normalizarTexto = (valor = "") =>
  valor
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[-_]+/g, " ")
    .replace(/\b(19|20)\d{2}\b/g, "")
    .replace(/\s+/g, " ")
    .trim();

function Campanha() {
  const { nome } = useParams();
  const [produtosFiltrados, setProdutosFiltrados] = useState([]);

  const campanha = dadosCampanha.campanhas.find(
    (campanha) => normalizarTexto(campanha.nome) === normalizarTexto(nome),
  );

  useEffect(() => {
    if (!catalogo) return;

    const todosProdutos = [
      ...catalogo.flores_avulsas.map((item) => ({
        ...item,
        tipo: "flor",
      })),

      ...catalogo.produtos.map((item) => ({
        ...item,
        tipo: item.categoria === "buques" ? "buque" : "cesta",
      })),

      ...catalogo.presentes_e_complementos.map((item) => ({
        ...item,
        tipo: "presente",
      })),
    ];

    const campanhaAlvo = normalizarTexto(nome);
    const filtrados = todosProdutos.filter((item) => {
      const listaOcasioes = Array.isArray(item.ocasioes) ? item.ocasioes : [];
      return listaOcasioes.some(
        (ocasiao) => normalizarTexto(ocasiao) === campanhaAlvo,
      );
    });
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProdutosFiltrados(filtrados);
  }, [catalogo, nome]);

  return (
    <>
      <h2>Catálogo de {campanha?.nome}</h2>
      <div className="items">
        {produtosFiltrados.map((item) => (
          <Items item={item} tipo={item.tipo} key={item.id} />
        ))}
      </div>
    </>
  );
}

export default Campanha;
