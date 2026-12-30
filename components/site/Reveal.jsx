/* A plain wrapper. The site-wide reveal is done by Motion.jsx, so nothing here needs a script. */
export default function Reveal({ children, className = '' }) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
