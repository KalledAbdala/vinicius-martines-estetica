import client from "../data/client.js";

export default function Brand({ footer = false }) {
  return (
    <a className={`brand${footer ? " brand-footer" : ""}${client.logo ? " brand--image" : ""}`} href="#inicio" aria-label={`${client.name}, início`}>
      {client.logo ? <img className="brand-logo" src={client.logo} alt={`${client.name} · ${client.brandLine}`} /> : <span className="brand-logo brand-initials" aria-hidden="true">VM</span>}
      {!client.logo && <span className="brand-copy"><strong>{client.name}</strong><small>{client.brandLine}</small></span>}
    </a>
  );
}
