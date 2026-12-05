import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Github, Trophy, X } from './Icono';

function EtiquetasProyecto({ items, etiqueta }) {
  return <ul className="etiquetas-proyecto" aria-label={etiqueta}>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

function ProyectoModal({ proyecto, interfaz, cerrar }) {
  const imagenes = proyecto.media?.capturas ?? [];
  const [indice, setIndice] = useState(0);
  const reducirMovimiento = useReducedMotion();
  const imagen = imagenes[indice] ?? imagenes[0];
  const irA = (posicion) => setIndice(((posicion % imagenes.length) + imagenes.length) % imagenes.length);

  if (!imagen) return null;

  return createPortal(
    <motion.div className="landing-modal" role="presentation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={cerrar}>
      <motion.div className="landing-modal-dialogo" role="dialog" aria-modal="true" aria-labelledby={`proyecto-modal-${proyecto.id}`} tabIndex={-1} initial={reducirMovimiento ? false : { opacity: 0, y: 18, scale: 0.985 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0 }} onClick={(evento) => evento.stopPropagation()}>
        <header className="landing-modal-cabecera">
          <div className="landing-modal-marca"><span className="mono">{proyecto.tipo}</span><h3 id={`proyecto-modal-${proyecto.id}`}>{proyecto.nombre}</h3></div>
          <button type="button" className="landing-modal-cerrar" onClick={cerrar} aria-label={interfaz.cerrarProyecto}><X size={20} aria-hidden="true" /></button>
        </header>
        <div className="landing-modal-cuerpo">
          <div className="landing-modal-visor">
            <motion.img key={imagen.src} src={imagen.src} alt={imagen.alt} draggable={false} initial={reducirMovimiento ? false : { opacity: 0 }} animate={{ opacity: 1 }} />
            {imagenes.length > 1 && <>
              <button type="button" className="landing-modal-flecha landing-modal-flecha--anterior" onClick={() => irA(indice - 1)} aria-label={interfaz.imagenAnterior}><ArrowLeft size={20} aria-hidden="true" /></button>
              <button type="button" className="landing-modal-flecha landing-modal-flecha--siguiente" onClick={() => irA(indice + 1)} aria-label={interfaz.imagenSiguiente}><ArrowRight size={20} aria-hidden="true" /></button>
              <span className="landing-modal-contador mono" aria-hidden="true">{indice + 1} / {imagenes.length}</span>
            </>}
          </div>
          <aside className="landing-modal-lateral">
            <div className="landing-modal-texto"><span className="mono">{imagen.titulo}</span><p>{imagen.descripcion}</p></div>
            <p className="landing-modal-descripcion">{proyecto.descripcion}</p>
            <ul className="etiquetas landing-stack" aria-label={interfaz.tecnologias}>{proyecto.tecnologias.map((tecnologia) => <li key={tecnologia}>{tecnologia}</li>)}</ul>
            <div className="proyecto-modal-enlaces">
              {proyecto.enlaces?.repositorio && <a className="landing-modal-repo" href={proyecto.enlaces.repositorio} target="_blank" rel="noreferrer"><Github size={17} aria-hidden="true" />{interfaz.verCodigo}</a>}
              {proyecto.enlaces?.api && <a className="landing-modal-repo" href={proyecto.enlaces.api} target="_blank" rel="noreferrer">{interfaz.verApi}</a>}
              {proyecto.enlaces?.demo && <a className="landing-modal-repo" href={proyecto.enlaces.demo} target="_blank" rel="noreferrer">{interfaz.verDemo}</a>}
            </div>
          </aside>
        </div>
        {imagenes.length > 1 && <div className="landing-modal-miniaturas" role="group" aria-label={interfaz.galeriaProyecto}>{imagenes.map((miniatura, posicion) => <button type="button" key={miniatura.src} className={`landing-miniatura${posicion === indice ? ' landing-miniatura--activa' : ''}`} onClick={() => setIndice(posicion)} aria-label={`${posicion + 1}. ${miniatura.titulo}`} aria-current={posicion === indice ? 'true' : undefined}><img src={miniatura.src} alt="" loading="lazy" /></button>)}</div>}
      </motion.div>
    </motion.div>,
    document.body,
  );
}

function ProjectGrid({ proyectos, interfaz }) {
  const [activo, setActivo] = useState(null);
  const reducirMovimiento = useReducedMotion();

  useEffect(() => {
    if (!activo) return undefined;
    const cerrarConEscape = (evento) => {
      if (evento.key === 'Escape') setActivo(null);
    };
    document.addEventListener('keydown', cerrarConEscape);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', cerrarConEscape);
      document.body.style.overflow = '';
      document.getElementById(`boton-${activo}`)?.focus();
    };
  }, [activo]);

  const alternar = (id) => setActivo(id);

  const manejarTeclado = (evento, id, abierto) => {
    if (evento.key !== 'Escape' || !abierto) return;
    evento.stopPropagation();
    setActivo(null);
    document.getElementById(`boton-${id}`)?.focus();
  };

  return (
    <div className="proyectos-reticula">
      {proyectos.map((proyecto) => {
        return (
          <motion.article
            layout
            className="proyecto-tarjeta"
            key={proyecto.id}
            data-foco
            onKeyDown={(evento) => manejarTeclado(evento, proyecto.id, activo === proyecto.id)}
            transition={{ duration: reducirMovimiento ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
            whileHover={!reducirMovimiento ? { y: -2 } : undefined}
          >
            <div className="proyecto-tarjeta-resumen">
              <div className="proyecto-tarjeta-identidad">
                <span className="proyecto-indice" aria-hidden="true">{proyecto.indice}</span>
                {proyecto.reconocimiento && (
                  <p className="proyecto-reconocimiento"><Trophy aria-hidden="true" size={15} />{proyecto.reconocimiento}</p>
                )}
              </div>
              <h4>{proyecto.nombre}</h4>
              <p className="proyecto-tipo">{proyecto.tipo}</p>
              <p className="proyecto-tarjeta-texto">{proyecto.resumen}</p>
              <div className="proyecto-tarjeta-pie">
                <EtiquetasProyecto items={proyecto.tecnologias} etiqueta={interfaz.tecnologiasProyecto} />
                <div className="proyecto-tarjeta-acciones">
                  <motion.button className="proyecto-tarjeta-boton" id={`boton-${proyecto.id}`} type="button" aria-expanded={activo === proyecto.id} onClick={() => alternar(proyecto.id)} whileTap={reducirMovimiento ? undefined : { scale: 0.98 }} transition={{ duration: 0.16, ease: [0.4, 0, 0.2, 1] }}>
                    <span>{interfaz.verProyecto}</span><ArrowUpRight aria-hidden="true" size={17} />
                  </motion.button>
                  {proyecto.enlaces?.api && <a className="proyecto-tarjeta-enlace" href={proyecto.enlaces.api} target="_blank" rel="noopener noreferrer">{interfaz.verApi}</a>}
                  {proyecto.enlaces?.repositorio && <a className="proyecto-tarjeta-enlace" href={proyecto.enlaces.repositorio} target="_blank" rel="noopener noreferrer">{interfaz.verCodigo}</a>}
                  {proyecto.enlaces?.documentacion && <a className="proyecto-tarjeta-enlace" href={proyecto.enlaces.documentacion} target="_blank" rel="noopener noreferrer">{interfaz.verDocumentacion}</a>}
                </div>
              </div>
            </div>
          </motion.article>
        );
      })}
      <AnimatePresence>
        {activo && (() => {
          const proyecto = proyectos.find((item) => item.id === activo);
          if (!proyecto) return null;
          return <ProyectoModal proyecto={proyecto} interfaz={interfaz} cerrar={() => setActivo(null)} />;
        })()}
      </AnimatePresence>
    </div>
  );
}

export default ProjectGrid;
