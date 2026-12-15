function MapaLoja({ endereco }) {
  // Substitua pela URL real gerada no Google Maps ("Incorporar um mapa")
  const embedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.3590925974313!2d-46.32273312578752!3d-23.55554326137626!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce70816de11935%3A0x31f5d85f5f72e00a!2sR.%20das%20Hort%C3%AAncias%2C%20143%20-%20Parque%20Santa%20Rosa%2C%20Suzano%20-%20SP%2C%2008664-020!5e0!3m2!1spt-BR!2sbr!4v1797023424889!5m2!1spt-BR!2sbr";

  const rotaUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    endereco,
  )}`;

  return (
    <div className="mapa-box">
      <div className="mapa-frame-wrapper">
        <iframe
          src={embedUrl}
          title={`Mapa para ${endereco}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <a
        href={rotaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mapa-rota-link"
      >
        Ver rota no Google Maps
      </a>
    </div>
  );
}

export default MapaLoja;
