import { MdOutlineEmail } from "react-icons/md";
import catalogo from "../data/catalogo_im_floricultura.json";
import Breadcrumb from "../ui/Breadcrumb";
import MapaLoja from "../ui/MapaLoja";
import { SlLocationPin } from "react-icons/sl";
import { FiClock } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";
function Contato() {
  const infos = catalogo.loja;
  return (
    <>
      <Breadcrumb caminhos={[{ nome: "Contato" }]} />
      <h2>Contato</h2>
      <div className="contato">
        <div className="contato-info">
          <h4>{infos.nome}</h4>
          <p>
            Entre em contato conosco ou venha nos visitar. Estamos prontos para
            atender você.
          </p>
          <ul className="contatos">
            <li>
              <FaWhatsapp />
              <div>
                <p>WhatsApp</p>
                <span>{infos.telefone_exibicao}</span>
              </div>
            </li>
            <li>
              <MdOutlineEmail />
              <div>
                <p>Email</p>
                <span>{infos.email}</span>
              </div>
            </li>
            <li>
              <SlLocationPin />
              <div>
                <p>Endereço</p>
                <span>{infos.endereco}</span>
              </div>
            </li>
            <li>
              <FiClock />
              <div>
                <p>Horário de funcionamento</p>
                <span>{infos.horario_funcionamento}</span>
              </div>
            </li>
          </ul>
        </div>
        <div className="contato-mapa">
          <MapaLoja />
        </div>
      </div>
    </>
  );
}

export default Contato;
