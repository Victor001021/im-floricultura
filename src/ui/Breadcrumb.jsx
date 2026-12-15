import { Link } from "react-router";
import { HiChevronRight } from "react-icons/hi";

function Breadcrumb({ caminhos }) {
  return (
    <nav className="breadcrumb" aria-label="Navegação">
      <Link to="/">Início</Link>

      {caminhos.map((caminho, index) => {
        const ultimo = index === caminhos.length - 1;

        return (
          <div className="breadcrumb-item" key={caminho.nome}>
            <HiChevronRight />

            {ultimo ? (
              <span aria-current="page">{caminho.nome}</span>
            ) : (
              <Link to={caminho.url}>{caminho.nome}</Link>
            )}
          </div>
        );
      })}
    </nav>
  );
}

export default Breadcrumb;
