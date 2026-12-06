import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import './FlipCard.css';

function FlipCard({ front, back, width = 360, height = 420, radius = 32, ariaLabel = 'Voltear tarjeta' }) {
  const [flipped, setFlipped] = useState(false);
  const reduce = useReducedMotion();

  const voltear = () => setFlipped((actual) => !actual);
  const teclado = (evento) => {
    if (evento.key !== 'Enter' && evento.key !== ' ') return;
    evento.preventDefault();
    voltear();
  };
  const mover = (evento) => {
    const rect = evento.currentTarget.getBoundingClientRect();
    const x = (evento.clientX - rect.left) / rect.width;
    const y = (evento.clientY - rect.top) / rect.height;
    evento.currentTarget.style.setProperty('--tilt-x', `${(0.5 - y) * 12}deg`);
    evento.currentTarget.style.setProperty('--tilt-y', `${(x - 0.5) * 12}deg`);
    evento.currentTarget.style.setProperty('--glare-x', `${x * 100}%`);
    evento.currentTarget.style.setProperty('--glare-y', `${y * 100}%`);
  };
  const salir = (evento) => {
    evento.currentTarget.style.setProperty('--tilt-x', '0deg');
    evento.currentTarget.style.setProperty('--tilt-y', '0deg');
    evento.currentTarget.style.setProperty('--hover-scale', '1');
  };
  const entrar = (evento) => evento.currentTarget.style.setProperty('--hover-scale', '1.03');

  return (
    <div
      className="flip-card"
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label={ariaLabel}
      onClick={voltear}
      onKeyDown={teclado}
      onPointerMove={mover}
      onPointerEnter={entrar}
      onPointerLeave={salir}
      style={{ '--flip-width': `${width}px`, '--flip-height': `${height}px`, '--flip-radius': `${radius}px` }}
    >
      <motion.div className="flip-card-rotor" animate={{ rotateY: flipped ? 180 : 0 }} transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 170, damping: 20 }}>
        <div className="flip-card-face flip-card-front">{front}</div>
        <div className="flip-card-face flip-card-back">{back}</div>
      </motion.div>
    </div>
  );
}

export default FlipCard;
