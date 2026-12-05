// Íconos SVG inline — sin dependencias externas, tree-shakeable al 100 %
// Todos siguen strokeWidth 1.7 de Hugeicons para coherencia visual

const BASE = { xmlns: 'http://www.w3.org/2000/svg', fill: 'none', stroke: 'currentColor', strokeLinecap: 'round', strokeLinejoin: 'round' };

function Icono({ size = 20, children, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...BASE} strokeWidth="1.7" aria-hidden="true" {...props}>
      {children}
    </svg>
  );
}

export function ArrowDown({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M12 5v14M5 12l7 7 7-7" /></Icono>;
}
export function ArrowUpRight({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M7 17 17 7M7 7h10v10" /></Icono>;
}
export function ArrowLeft({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M19 12H5M11 18l-6-6 6-6" /></Icono>;
}
export function ArrowRight({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M5 12h14M13 6l6 6-6 6" /></Icono>;
}
export function Briefcase({ size, ...p }) {
  return <Icono size={size} {...p}><rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2M12 12v4M10 14h4" /></Icono>;
}
export function Check({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M20 6 9 17l-5-5" /></Icono>;
}
export function ChevronDown({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M6 9l6 6 6-6" /></Icono>;
}
export function Copy({ size, ...p }) {
  return <Icono size={size} {...p}><rect x="9" y="9" width="13" height="13" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></Icono>;
}
export function Github({ size, ...p }) {
  return (
    <Icono size={size} stroke="none" fill="currentColor" {...p}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </Icono>
  );
}
export function Layers({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M12 2 2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /></Icono>;
}
export function Layout({ size, ...p }) {
  return <Icono size={size} {...p}><rect x="3" y="4" width="18" height="16" rx="2" /><path d="M3 9h18M9 9v11" /></Icono>;
}
export function Linkedin({ size, ...p }) {
  return (
    <Icono size={size} stroke="none" fill="currentColor" {...p}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </Icono>
  );
}
export function Mail({ size, ...p }) {
  return <Icono size={size} {...p}><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></Icono>;
}
export function MapPin({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></Icono>;
}
export function Menu({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M4 6h16M4 12h16M4 18h16" /></Icono>;
}
export function Moon({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></Icono>;
}
export function Sun({ size, ...p }) {
  return <Icono size={size} {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" /></Icono>;
}
export function Trophy({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M6 9H3.5a2.5 2.5 0 0 1 0-5H6M18 9h2.5a2.5 2.5 0 0 0 0-5H18M4 22h16M9 22v-4M15 22v-4" /><rect x="6" y="2" width="12" height="13" rx="2" /><path d="M12 17v-6" /></Icono>;
}
export function User({ size, ...p }) {
  return <Icono size={size} {...p}><circle cx="12" cy="8" r="4" /><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" /></Icono>;
}
export function X({ size, ...p }) {
  return <Icono size={size} {...p}><path d="M18 6 6 18M6 6l12 12" /></Icono>;
}
