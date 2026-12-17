import { useState } from "react";

function ImagemProduto({ src, alt }) {
  const [carregando, setCarregando] = useState(true);
  return (
    <div className="imagem-wrapper">
      {carregando && <div className="spinner"></div>}
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onLoad={() => setCarregando(false)}
        onError={() => setCarregando(false)}
      />
    </div>
  );
}

export default ImagemProduto;
