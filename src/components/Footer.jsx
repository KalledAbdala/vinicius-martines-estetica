import client from "../data/client.js";
import Brand from "./Brand.jsx";
import { safeExternalUrl } from "../utils/links.js";

export default function Footer() {
  return (
    <footer className="site-footer section-wrap"><Brand footer /><p>{client.location} · Estética facial · Limpeza de pele</p><a href={safeExternalUrl(client.instagram)} target="_blank" rel="noopener noreferrer">Instagram ↗</a><small>© {new Date().getFullYear()} {client.name} · Prévia de apresentação, sujeita à aprovação.</small></footer>
  );
}
