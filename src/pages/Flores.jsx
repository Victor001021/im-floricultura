import catalogo from "../data/catalogo_im_floricultura.json";
import Items from "../ui/Items";

function Flores() {
  const { flores_avulsas } = catalogo;

  return (
    <>
      <h2>Flores Avulsas</h2>

      <div className="items">
        {flores_avulsas.map((flor) => {
          return <Items item={flor} tipo="flor" key={flor.id} />;
        })}
      </div>
    </>
  );
}

export default Flores;
