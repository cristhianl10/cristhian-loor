import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight } from './Icono';

function GaleriaProyecto({ proyecto, interfaz }) {
  const imagenes = proyecto.media?.capturas ?? [];
  const [indice, setIndice] = useState(0);
  const reducirMovimiento = useReducedMotion();
  const total = imagenes.length;

  if (!total) return null;

  const imagen = imagenes[indice] ?? imagenes[0];
  const irA = (posicion) => setIndice(((posicion % total) + total) % total);
  const alPresionar = (evento) => {
    if (evento.key === 'ArrowRight') {
      evento.preventDefault();
      irA(indice + 1);
    }
    if (evento.key === 'ArrowLeft') {
      evento.preventDefault();
      irA(indice - 1);
    }
  };

  return (
    <section className="proyecto-galeria" aria-labelledby={`galeria-${proyecto.id}`}>
      <div className="proyecto-galeria-cabecera">
        <h5 id={`galeria-${proyecto.id}`}>{interfaz.galeriaProyecto}</h5>
        {total > 1 && <span className="mono">{indice + 1} / {total}</span>}
      </div>

      <div
        className="proyecto-galeria-visor"
        role="group"
        tabIndex={0}
        onKeyDown={alPresionar}
        aria-label={`${interfaz.galeriaProyecto}: ${imagen.titulo}`}
      >
        <motion.img
          key={imagen.src}
          src={imagen.src}
          alt={imagen.alt}
          draggable={false}
          loading="lazy"
          decoding="async"
          initial={reducirMovimiento ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: reducirMovimiento ? 0 : 0.18 }}
        />
        {total > 1 && (
          <>
            <button
              type="button"
              className="proyecto-galeria-flecha proyecto-galeria-flecha--anterior"
              onClick={() => irA(indice - 1)}
              aria-label={interfaz.imagenAnterior}
            >
              <ArrowLeft size={18} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="proyecto-galeria-flecha proyecto-galeria-flecha--siguiente"
              onClick={() => irA(indice + 1)}
              aria-label={interfaz.imagenSiguiente}
            >
              <ArrowRight size={18} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <div className="proyecto-galeria-info" aria-live="polite" aria-atomic="true">
        <span className="mono">{imagen.titulo}</span>
        <p>{imagen.descripcion}</p>
      </div>

      {total > 1 && (
        <div className="proyecto-galeria-miniaturas" role="group" aria-label={interfaz.galeriaProyecto}>
          {imagenes.map((miniatura, posicion) => (
            <button
              type="button"
              key={miniatura.src}
              className={posicion === indice ? 'proyecto-galeria-miniatura proyecto-galeria-miniatura--activa' : 'proyecto-galeria-miniatura'}
              onClick={() => setIndice(posicion)}
              aria-label={`${posicion + 1}. ${miniatura.titulo}`}
              aria-current={posicion === indice ? 'true' : undefined}
            >
              <img src={miniatura.src} alt="" loading="lazy" decoding="async" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}

export default GaleriaProyecto;
