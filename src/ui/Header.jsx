import { useEffect, useState } from "react";
import { GiShoppingCart } from "react-icons/gi";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import useCarrinho from "../hooks/useCarrinho";
import toast from "react-hot-toast";

// function toggleMenu() {
//   const navLink = document.querySelector(".nav-links");
//   navLink.classList.toggle("active");
// }

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { carrinho } = useCarrinho();
  console.log(pathname);
  useEffect(
    function () {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setMenuAberto(false);
    },
    [pathname],
  );

  return (
    <header className="header">
      <div className="logo">
        <Link to="/">
          <img src="/public/logo2.png" alt="" />
        </Link>
      </div>
      <ul className={`nav-links ${menuAberto ? "active" : ""}`}>
        <li>
          <NavLink to="/flores">Flores</NavLink>
        </li>
        <li>
          <NavLink to="/buques"> Buquês</NavLink>
        </li>
        <li>
          <NavLink to="/cestas"> Cestas</NavLink>
        </li>
        <li>
          <NavLink to="/presentes"> Presentes</NavLink>
        </li>
        {/* <li>
          <NavLink to="/datas"> Datas</NavLink>
        </li> */}
        <li>
          <NavLink to="/contato"> Contato</NavLink>
        </li>
      </ul>

      <div className="header-actions">
        <button
          className="botao-sacola"
          onClick={() => {
            if (carrinho.length) {
              navigate("/carrinho");
            } else {
              toast.error(
                "Seu carrinho está vazio, adicione alguns itens para continuar",
              );
            }
          }}
        >
          <GiShoppingCart />
          <span className="cart-count">{carrinho.length}</span>
        </button>
        <button
          className="menu-toggle"
          aria-label="Abrir menu"
          onClick={() => setMenuAberto((aberto) => !aberto)}
        >
          {menuAberto ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>
    </header>
  );
}

export default Header;
