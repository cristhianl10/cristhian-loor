import { useReducedMotion } from 'motion/react';
import { TECH_ICONS } from './techIcons';

function IconoTecnologia({ nombre }) {
  const icono = TECH_ICONS[nombre];
  if (!icono) return <span className="marquee-chip-sigla" aria-hidden="true">{nombre.slice(0, 2).toUpperCase()}</span>;
  return (
    <svg className="marquee-chip-logo" viewBox="0 0 24 24" aria-hidden="true">
      <path d={icono.path} fill="currentColor" />
    </svg>
  );
}

function Grupo({ items, etiqueta, duplicado = false }) {
  return (
    <ul
      className="marquee-grupo"
      aria-label={duplicado ? undefined : etiqueta}
      aria-hidden={duplicado || undefined}
    >
      {items.map((nombre) => (
        <li className="marquee-chip" key={nombre}>
          <IconoTecnologia nombre={nombre} />
          <span className="marquee-chip-nombre">{nombre}</span>
        </li>
      ))}
    </ul>
  );
}

function TechMarquee({ items = [], etiqueta = 'Tecnologías' }) {
  const reducirMovimiento = useReducedMotion();

  if (!items.length) return null;

  return (
    <section className="marquee-tecnologias" aria-label={etiqueta}>
      <div className="marquee-cabecera">
        <span className="mono">{etiqueta}</span>
        <span className="marquee-cabecera-linea" aria-hidden="true" />
      </div>
      <div className="marquee">
        <div className="marquee-fila" tabIndex={reducirMovimiento ? 0 : undefined} role={reducirMovimiento ? 'group' : undefined} aria-label={reducirMovimiento ? etiqueta : undefined}>
          <div className="marquee-pista">
            <Grupo items={items} etiqueta={etiqueta} />
            <Grupo items={items} duplicado />
          </div>
        </div>
      </div>
    </section>
  );
}

export default TechMarquee;
