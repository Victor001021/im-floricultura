import catalogo from "../data/catalogo_im_floricultura.json";
import Items from "../ui/Items";
function Presentes() {
  const { presentes_e_complementos: presentes } = catalogo;
  return (
    <>
      <h2>Presentes</h2>
      <div className="items">
        {presentes.map((presente) => (
          <Items item={presente} tipo="presente" key={presente.id} />
        ))}
      </div>
    </>
  );
}

export default Presentes;
