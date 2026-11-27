const SIGLAS = {
  Java: 'JV',
  'Spring Boot': 'SP',
  'C#': 'C#',
  'ASP.NET Core': 'NET',
  PostgreSQL: 'PG',
  MySQL: 'MY',
  Docker: 'DK',
  Flyway: 'FW',
  Supabase: 'SB',
  Python: 'PY',
  NumPy: 'NP',
  AWS: 'AWS',
  Terraform: 'TF',
  GitLab: 'GL',
  Jenkins: 'JK',
  SonarQube: 'SQ',
  OpenShift: 'OS',
  Figma: 'FG',
};

function Grupo({ items, etiqueta, duplicado = false }) {
  return (
    <ul
      className="marquee-grupo"
      aria-label={duplicado ? undefined : etiqueta}
      aria-hidden={duplicado || undefined}
    >
      {items.map((nombre) => (
        <li className="marquee-chip" key={nombre}>
          <span className="marquee-chip-sigla" aria-hidden="true">{SIGLAS[nombre] ?? nombre.slice(0, 2).toUpperCase()}</span>
          <span className="marquee-chip-nombre">{nombre}</span>
        </li>
      ))}
    </ul>
  );
}

function Fila({ items, etiqueta, direccion }) {
  return (
    <div className="marquee-fila" data-direccion={direccion}>
      <div className="marquee-pista">
        <Grupo items={items} etiqueta={etiqueta} />
        <Grupo items={items} duplicado />
      </div>
    </div>
  );
}

function TechMarquee({ items = [], etiqueta = 'Tecnologías' }) {
  const mitad = Math.ceil(items.length / 2);
  const filaUno = items.slice(0, mitad);
  const filaDos = items.slice(mitad);

  if (!items.length) return null;

  return (
    <section className="marquee-tecnologias" aria-label={etiqueta}>
      <div className="marquee-cabecera">
        <span className="mono">{etiqueta}</span>
        <span className="marquee-cabecera-linea" aria-hidden="true" />
      </div>
      <div className="marquee">
        <Fila items={filaUno} etiqueta={etiqueta} direccion="izquierda" />
        {filaDos.length > 0 && <Fila items={filaDos} etiqueta={etiqueta} direccion="derecha" />}
      </div>
    </section>
  );
}

export default TechMarquee;
