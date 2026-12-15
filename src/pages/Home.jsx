import { Link } from "react-router";
import catalogo from "../data/catalogo_im_floricultura.json";
import Items from "../ui/Items";

const LIMITE_POR_CATEGORIA = 4;

function SecaoVitrine({ titulo, textoBotao, destino, itens, tipo }) {
  const itensVisiveis = itens.slice(0, LIMITE_POR_CATEGORIA);

  if (!itensVisiveis.length) return null;

  return (
    <section className="produto">
      <div className="produto-header">
        <h2>{titulo}</h2>
        <Link to={destino} className="ver-todos">
          <span className="ver-todos-desktop">{textoBotao}</span>
          <span className="ver-todos-mobile">Ver todos</span>
        </Link>
      </div>

      <div className="items">
        {itensVisiveis.map((item) => (
          <Items key={`${tipo}-${item.id}`} item={item} tipo={tipo} />
        ))}
      </div>
    </section>
  );
}

function Home() {
  const { flores_avulsas = [], presentes_e_complementos: presentes = [] } =
    catalogo;

  const buques = (catalogo.produtos || []).filter(
    (product) => product.categoria === "buques",
  );

  const cestas = (catalogo.produtos || []).filter(
    (product) => product.categoria === "cestas-e-boxes",
  );

  return (
    <div className="home">
      <div className="banner">
        <div className="banner-conteudo">
          <h1>
            Flores que
            <span>transformam momentos</span>
            <span>em memórias.</span>
          </h1>

          <a href="#produtos" className="btn-explorar">
            Explore nossos produtos &rarr;
          </a>
        </div>
      </div>

      <div id="produtos">
        <SecaoVitrine
          titulo="Flores avulsas"
          textoBotao="Ver todas as flores"
          destino="/flores"
          itens={flores_avulsas}
          tipo="flor"
        />

        <SecaoVitrine
          titulo="Buquês"
          textoBotao="Ver todos os buquês"
          destino="/buques"
          itens={buques}
          tipo="buque"
        />

        <SecaoVitrine
          titulo="Cestas e boxes"
          textoBotao="Ver todas as cestas"
          destino="/cestas"
          itens={cestas}
          tipo="cesta"
        />

        <SecaoVitrine
          titulo="Presentes e complementos"
          textoBotao="Ver todos os presentes"
          destino="/presentes"
          itens={presentes}
          tipo="presente"
        />
      </div>
    </div>
  );
}

export default Home;
