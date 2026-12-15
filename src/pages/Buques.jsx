import catalogo from "../data/catalogo_im_floricultura.json";
import Items from "../ui/Items";
function Buques() {
  const buques = catalogo.produtos.filter(
    (product) => product.categoria === "buques",
  );

  return (
    <>
      <h2>Buquês</h2>
      <div className="items">
        {buques.map((buque) => (
          <Items item={buque} tipo="buque" key={buque.id} />
        ))}
      </div>
    </>
  );
}

export default Buques;
