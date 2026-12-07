import { useEffect, useRef, useState } from "react";
import { galleryPhotos, galleryVideos } from "../data/media.js";
import SectionHeading from "./SectionHeading.jsx";

function PhotoCard({ item, index, onOpen }) {
  return (
    <figure className="gallery-card gallery-photo-card" data-reveal>
      <div className="gallery-image-frame">
        <button className="gallery-image-trigger" type="button" onClick={onOpen} aria-label={`Ampliar imagem: ${item.caption}`}>
          <img src={item.src} alt={item.alt} loading="lazy" />
          <span className="gallery-image-hint" aria-hidden="true">Ampliar ⤢</span>
        </button>
      </div>
      <figcaption><span>{item.category} · {String(index + 1).padStart(2, "0")}</span><strong>{item.caption}</strong></figcaption>
    </figure>
  );
}

function VideoCard({ item, index }) {
  const videoRef = useRef(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === "Escape" && isExpanded) videoRef.current?.pause();
    }

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, [isExpanded]);

  return (
    <figure className={`gallery-card gallery-video-card${isExpanded ? " is-expanded" : ""}`} data-reveal>
      <div className="gallery-video-frame"><video ref={videoRef} controls controlsList="nofullscreen" playsInline preload="metadata" aria-label={item.title} onPlay={() => setIsExpanded(true)} onPause={() => setIsExpanded(false)} onEnded={() => setIsExpanded(false)}><source src={item.src} type="video/mp4" />Seu navegador não consegue reproduzir este vídeo.</video></div>
      <figcaption><span>Vídeo · {String(index + 1).padStart(2, "0")}</span><strong>{item.title}</strong><p>{item.caption}</p></figcaption>
    </figure>
  );
}

export default function GallerySection() {
  const [activePhotoIndex, setActivePhotoIndex] = useState(null);
  const lightboxRef = useRef(null);
  const activePhoto = activePhotoIndex === null ? null : galleryPhotos[activePhotoIndex];

  useEffect(() => {
    const dialog = lightboxRef.current;
    if (!dialog) return;
    if (activePhoto && !dialog.open) dialog.showModal();
    if (!activePhoto && dialog.open) dialog.close();
  }, [activePhoto]);

  function showAdjacentPhoto(direction) {
    setActivePhotoIndex((current) => (current + direction + galleryPhotos.length) % galleryPhotos.length);
  }

  return (
    <section className="gallery-section section-wrap" id="galeria" aria-labelledby="gallery-title">
      <SectionHeading titleId="gallery-title" eyebrow="Registros de cuidado" title="A pele, em cada detalhe." description="Fotos e vídeos do trabalho de Vinicius serão organizados aqui quando os arquivos forem adicionados ao projeto." />
      <div className="gallery-subheading"><span>01</span><h3>Imagens e resultados</h3><p>Espaço reservado para as fotos do trabalho.</p></div>
      <div className="gallery-grid">{galleryPhotos.length ? galleryPhotos.map((item, index) => <PhotoCard key={item.src} item={item} index={index} onOpen={() => setActivePhotoIndex(index)} />) : <p className="media-empty-state">Adicione as imagens em <code>public/images/</code> e registre os arquivos em <code>src/data/media.js</code>.</p>}</div>
      <div className="gallery-subheading video-subheading"><span>02</span><h3>Vídeos</h3><p>Registros em vídeo serão exibidos com controles de reprodução.</p></div>
      <div className="gallery-grid gallery-video-grid">{galleryVideos.length ? galleryVideos.map((item, index) => <VideoCard key={item.src} item={item} index={index} />) : <p className="media-empty-state">Adicione os vídeos em <code>public/videos/</code> e registre os arquivos em <code>src/data/media.js</code>.</p>}</div>
      <dialog
        className="gallery-lightbox"
        ref={lightboxRef}
        aria-label="Imagem ampliada"
        onClose={() => setActivePhotoIndex(null)}
        onClick={(event) => { if (event.target === event.currentTarget) event.currentTarget.close(); }}
      >
        {activePhoto && (
          <div className="gallery-lightbox-content">
            <button className="gallery-lightbox-close" type="button" onClick={() => lightboxRef.current?.close()} aria-label="Fechar imagem ampliada">×</button>
            <button className="gallery-lightbox-nav gallery-lightbox-prev" type="button" onClick={() => showAdjacentPhoto(-1)} aria-label="Imagem anterior">←</button>
            <img src={activePhoto.src} alt={activePhoto.alt} />
            <button className="gallery-lightbox-nav gallery-lightbox-next" type="button" onClick={() => showAdjacentPhoto(1)} aria-label="Próxima imagem">→</button>
            <p>{activePhoto.caption} <span>· {String(activePhotoIndex + 1).padStart(2, "0")} / {String(galleryPhotos.length).padStart(2, "0")}</span></p>
          </div>
        )}
      </dialog>
    </section>
  );
}
