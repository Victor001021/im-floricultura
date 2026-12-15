import { BsTelephone } from "react-icons/bs";
import catalogo from "../data/catalogo_im_floricultura.json";
import { HiChevronRight } from "react-icons/hi";
import { Link } from "react-router";
import { MdOutlineEmail } from "react-icons/md";
import { SlLocationPin } from "react-icons/sl";
import { FiClock } from "react-icons/fi";

function Footer() {
  const infos = catalogo.loja;
  return (
    <footer>
      <div className="footer-logo">
        <img src="/logo2.png" alt="" />
      </div>

      <div className="links">
        <h4>Links Rápidos</h4>
        <ul className="footer-links">
          <li>
            <HiChevronRight className="footer-arrow" />
            <Link to="/">Ínicio</Link>
          </li>

          <li>
            <HiChevronRight className="footer-arrow" />
            <Link to="/flores">Flores</Link>
          </li>
          <li>
            <HiChevronRight className="footer-arrow" />
            <Link to="/buques"> Buquês</Link>
          </li>
          <li>
            <HiChevronRight className="footer-arrow" />
            <Link to="/cestas"> Cestas</Link>
          </li>
          <li>
            <HiChevronRight className="footer-arrow" />
            <Link to="/presentes"> Presentes</Link>
          </li>
          <li>
            <HiChevronRight className="footer-arrow" />
            <Link to="/datas"> Datas</Link>
          </li>
          <li>
            <HiChevronRight className="footer-arrow" />
            <Link to="/contato"> Contato</Link>
          </li>
        </ul>
      </div>

      <div className="infos">
        <h4>Informações</h4>
        <ul className="footer-infos">
          <li>
            <BsTelephone />
            {infos.telefone_exibicao}
          </li>
          <li>
            <MdOutlineEmail />
            {infos.email}
          </li>
          <li>
            <SlLocationPin />
            {infos.endereco}
          </li>
          <li>
            <FiClock />
            {infos.horario_funcionamento}
          </li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
