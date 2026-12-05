import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Layers, Layout, Mail, Menu, Moon, Sun, User, X } from './Icono';

const ICONOS = {
  '#proyectos': Layers,
  '#landings': Layout,
  '#experiencia': Briefcase,
  '#perfil': User,
  '#contacto': Mail,
};

function Navbar({ enlaces, interfaz, idioma, tema, cambiarIdioma, cambiarTema }) {
  const [abierto, setAbierto] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState('');
  const botonMenu = useRef(null);
  const navegacion = useRef(null);
  const reducirMovimiento = useReducedMotion();

  useEffect(() => {
    const cerrarConEscape = (evento) => {
      if (evento.key === 'Escape' && abierto) {
        setAbierto(false);
        botonMenu.current?.focus();
      }
    };
    window.addEventListener('keydown', cerrarConEscape);
    return () => window.removeEventListener('keydown', cerrarConEscape);
  }, [abierto]);

  useEffect(() => {
    const cerrarFuera = (evento) => {
      if (abierto && !navegacion.current?.contains(evento.target)) setAbierto(false);
    };
    window.addEventListener('pointerdown', cerrarFuera);
    return () => window.removeEventListener('pointerdown', cerrarFuera);
  }, [abierto]);

  useEffect(() => {
    const destinos = [...enlaces.map(({ destino }) => destino.slice(1)), 'contacto'];
    const secciones = destinos.map((id) => document.getElementById(id)).filter(Boolean);
    const observador = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.find((entrada) => entrada.isIntersecting);
        if (visible) setSeccionActiva(`#${visible.target.id}`);
      },
      { rootMargin: '-28% 0px -62% 0px' },
    );
    secciones.forEach((seccion) => observador.observe(seccion));
    return () => observador.disconnect();
  }, [enlaces]);

  const etiquetaIdioma = idioma === 'es' ? interfaz.cambiarAIngles : interfaz.cambiarAEspanol;
  const etiquetaTema = tema === 'dark' ? interfaz.activarModoClaro : interfaz.activarModoOscuro;
  const destinos = [...enlaces, { etiqueta: interfaz.menuContacto, destino: '#contacto' }];
  const resorte = reducirMovimiento
    ? { duration: 0 }
    : { type: 'spring', stiffness: 500, damping: 40 };

  return (
    <header className="cabecera">
      <nav className="navegacion" ref={navegacion} aria-label={interfaz.navegacionPrincipal}>
        <a className="marca" href="#inicio" aria-label={interfaz.irInicio}><span className="marca-texto">Cristhian <span>Loor</span></span></a>
        <div className={`menu ${abierto ? 'menu-abierto' : ''}`} id="menu-principal">
          {destinos.map((enlace) => {
            const Icono = ICONOS[enlace.destino] ?? Layers;
            const activo = seccionActiva === enlace.destino;
            return (
              <a
                key={enlace.destino}
                className="nav-enlace"
                href={enlace.destino}
                aria-current={activo ? 'location' : undefined}
                aria-label={enlace.etiqueta}
                title={enlace.etiqueta}
                onClick={() => setAbierto(false)}
              >
                {activo && <motion.span className="nav-pill" layoutId="nav-pill" aria-hidden="true" transition={resorte} />}
                <Icono aria-hidden="true" size={18} />
                <span className="nav-etiqueta">{enlace.etiqueta}</span>
              </a>
            );
          })}
        </div>
        <div className="nav-utilidades">
          <button className="nav-idioma" type="button" aria-label={etiquetaIdioma} title={etiquetaIdioma} onClick={cambiarIdioma}>{idioma.toUpperCase()}</button>
          <button className="nav-tema" type="button" aria-label={etiquetaTema} title={etiquetaTema} onClick={cambiarTema}>{tema === 'dark' ? <Sun aria-hidden="true" size={18} /> : <Moon aria-hidden="true" size={18} />}</button>
        </div>
        <button ref={botonMenu} className="menu-boton" type="button" aria-expanded={abierto} aria-controls="menu-principal" aria-label={abierto ? interfaz.cerrarMenu : interfaz.abrirMenu} onClick={() => setAbierto((valor) => !valor)}>{abierto ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      </nav>
    </header>
  );
}

export default Navbar;
