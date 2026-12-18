import { obterCampanhaAtiva } from "../utils/helpers";

function formatarLinhasTitulo(titulo = "") {
  const palavras = titulo.trim().split(/\s+/).filter(Boolean);
  if (palavras.length <= 3) return palavras;

  // Divide em 3 blocos equilibrados para manter o ritmo visual do banner
  const p1 = Math.ceil(palavras.length / 3);
  const p2 = Math.ceil((palavras.length * 2) / 3);

  return [
    palavras.slice(0, p1).join(" "),
    palavras.slice(p1, p2).join(" "),
    palavras.slice(p2).join(" "),
  ];
}

function BannerCampanha() {
  const campanha = obterCampanhaAtiva();
  const linhas = formatarLinhasTitulo(campanha.titulo);
  return (
    <div
      className="banner"
      style={{
        "--banner-desktop": `url("${campanha.imagem_desktop}")`,
        "--banner-mobile": `url("${campanha.imagem_mobile || campanha.imagem_desktop}")`,
      }}
    >
      <div className="banner-conteudo">
        <h1>
          {linhas.map((linha, index) => (
            <span key={index}>{linha}</span>
          ))}
        </h1>

        <a href={campanha.link_botao || "#produtos"} className="btn-explorar">
          {campanha.texto_botao || "Explore nossos produtos"} &rarr;
        </a>
      </div>
    </div>
  );
}

export default BannerCampanha;
