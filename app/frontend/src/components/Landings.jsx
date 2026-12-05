import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import SectionHeading from './SectionHeading';
import { ArrowLeft, ArrowRight, Github, X } from './Icono';

function Landings({ contenido }) {
  const { seccionLandings, landings, interfaz } = contenido;
  const [activa, setActiva] = useState(null);
  const [indice, setIndice] = useState(0);
  const reducirMovimiento = useReducedMotion();
  const dialogoRef = useRef(null);
  const disparadorRef = useRef(null);

  const abrir = (landing, posicion) => {
    disparadorRef.current = document.activeElement;
    setActiva(landing);
    setIndice(posicion);
  };

  const cerrar = useCallback(() => {
    setActiva(null);
    const disparador = disparadorRef.current;
    window.requestAnimationFrame(() => disparador?.focus?.());
  }, []);

  const total = activa?.imagenes.length ?? 0;
  const irA = useCallback((posicion) => {
    setIndice(((posicion % total) + total) % total);
  }, [total]);

  useEffect(() => {
    if (!activa) return undefined;

    const overflowPrevio = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const nodo = dialogoRef.current;
    nodo?.focus();

    const alPresionar = (evento) => {
      if (evento.key === 'Escape') {
        evento.preventDefault();
        cerrar();
        return;
      }
      if (evento.key === 'ArrowRight') {
        evento.preventDefault();
        setIndice((actual) => (actual + 1) % total);
        return;
      }
      if (evento.key === 'ArrowLeft') {
        evento.preventDefault();
        setIndice((actual) => (actual - 1 + total) % total);
        return;
      }
      if (evento.key !== 'Tab' || !nodo) return;
      const enfocables = nodo.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!enfocables.length) return;
      const primero = enfocables[0];
      const ultimo = enfocables[enfocables.length - 1];
      if (evento.shiftKey && document.activeElement === primero) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primero.focus();
      }
    };

    document.addEventListener('keydown', alPresionar);
    return () => {
      document.removeEventListener('keydown', alPresionar);
      document.body.style.overflow = overflowPrevio;
    };
  }, [activa, total, cerrar]);

  const imagen = activa?.imagenes[indice];

  return (
    <section className="seccion landings" id="landings" aria-labelledby="titulo-landings">
      <SectionHeading
        id="titulo-landings"
        etiqueta={seccionLandings.etiqueta}
        titulo={seccionLandings.titulo}
        descripcion={seccionLandings.descripcion}
      />

      <div className="landings-reticula">
        {landings.map((landing) => (
          <article className="landing-tarjeta" data-foco key={landing.id}>
            <button
              type="button"
              className="landing-portada"
              onClick={() => abrir(landing, 0)}
              aria-label={`${interfaz.abrirGaleria}: ${landing.nombre}`}
            >
              <img src={landing.portada} alt={landing.portadaAlt} loading="lazy" decoding="async" />
            </button>

            <div className="landing-cuerpo">
              <span className="mono landing-categoria">{landing.categoria}</span>
              <h3>{landing.nombre}</h3>
              <p className="landing-resumen">{landing.resumen}</p>
              <ul className="etiquetas landing-stack" aria-label={interfaz.tecnologias}>
                {landing.stack.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}
              </ul>
              <div className="landing-acciones">
                <button type="button" className="boton boton-secundario landing-abrir" onClick={() => abrir(landing, 0)}>
                  {interfaz.verGaleria}
                </button>
                <a className="landing-repo" href={landing.repositorio} target="_blank" rel="noreferrer">
                  <Github size={17} aria-hidden="true" />
                  {interfaz.verCodigo}
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {createPortal(
        <AnimatePresence>
          {activa && imagen && (
            <motion.div
              className="landing-modal"
              initial={reducirMovimiento ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0 }}
              transition={{ duration: reducirMovimiento ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={cerrar}
            >
              <motion.div
                className="landing-modal-dialogo"
                ref={dialogoRef}
                role="dialog"
                aria-modal="true"
                aria-labelledby="landing-modal-titulo"
                tabIndex={-1}
                initial={reducirMovimiento ? false : { opacity: 0, y: 18, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={reducirMovimiento ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.99 }}
                transition={{ duration: reducirMovimiento ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                onClick={(evento) => evento.stopPropagation()}
              >
                <header className="landing-modal-cabecera">
                  <div className="landing-modal-marca">
                    <span className="mono">{activa.categoria}</span>
                    <h3 id="landing-modal-titulo">{activa.nombre}</h3>
                  </div>
                  <button type="button" className="landing-modal-cerrar" onClick={cerrar} aria-label={interfaz.cerrarGaleria}>
                    <X size={20} aria-hidden="true" />
                  </button>
                </header>

                <div className="landing-modal-cuerpo">
                  <div className="landing-modal-visor">
                    <motion.img
                      key={imagen.src}
                      src={imagen.src}
                      alt={imagen.alt}
                      draggable={false}
                      initial={reducirMovimiento ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: reducirMovimiento ? 0 : 0.18 }}
                    />
                    {total > 1 && (
                      <>
                        <button
                          type="button"
                          className="landing-modal-flecha landing-modal-flecha--anterior"
                          onClick={() => irA(indice - 1)}
                          aria-label={interfaz.imagenAnterior}
                        >
                          <ArrowLeft size={20} aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          className="landing-modal-flecha landing-modal-flecha--siguiente"
                          onClick={() => irA(indice + 1)}
                          aria-label={interfaz.imagenSiguiente}
                        >
                          <ArrowRight size={20} aria-hidden="true" />
                        </button>
                        <span className="landing-modal-contador mono" aria-hidden="true">{indice + 1} / {total}</span>
                      </>
                    )}
                  </div>

                  <aside className="landing-modal-lateral">
                    <div className="landing-modal-texto" aria-live="polite" aria-atomic="true">
                      <span className="mono">{imagen.titulo}</span>
                      <p>{imagen.descripcion}</p>
                    </div>
                    <p className="landing-modal-descripcion">{activa.descripcion}</p>
                    <ul className="etiquetas landing-stack" aria-label={interfaz.tecnologias}>
                      {activa.stack.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}
                    </ul>
                    <a className="landing-modal-repo" href={activa.repositorio} target="_blank" rel="noreferrer">
                      <Github size={17} aria-hidden="true" />
                      {interfaz.verCodigo}
                    </a>
                  </aside>
                </div>

                <div className="landing-modal-miniaturas" role="group" aria-label={interfaz.galeriaLanding}>
                  {activa.imagenes.map((miniatura, posicion) => (
                    <button
                      type="button"
                      key={miniatura.src}
                      className={`landing-miniatura${posicion === indice ? ' landing-miniatura--activa' : ''}`}
                      onClick={() => setIndice(posicion)}
                      aria-label={`${posicion + 1}. ${miniatura.titulo}`}
                      aria-current={posicion === indice ? 'true' : undefined}
                    >
                      <img src={miniatura.src} alt="" loading="lazy" decoding="async" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}

export default Landings;
