import { useState } from "react";
import client from "../data/client.js";
import { safeExternalUrl } from "../utils/links.js";
import Brand from "./Brand.jsx";

const navItems = [["Sobre", "#sobre"], ["Serviços", "#servicos"], ["Galeria", "#galeria"], ["Avaliações", "#avaliacoes"], ["Contato", "#contato"]];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <Brand />
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen((open) => !open)}>
        <span /><span />
      </button>
      <nav id="main-nav" className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
        {navItems.map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-cta" href={safeExternalUrl(client.bookingUrl)} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp <span aria-hidden="true">↗</span></a>
    </header>
  );
}
