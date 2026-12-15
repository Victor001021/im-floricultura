import catalogo from "../data/catalogo_im_floricultura.json";
import Items from "../ui/Items";

function Cestas() {
  const cestas = catalogo.produtos.filter(
    (product) => product.categoria === "cestas-e-boxes",
  );
  return (
    <>
      <h2>Cestas</h2>
      <div className="items">
        {cestas.map((cesta) => (
          <Items item={cesta} tipo="cesta" key={cesta.id} />
        ))}
      </div>
    </>
  );
}

export default Cestas;
