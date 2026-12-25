export default function Modal({title,children,onClose}){return <div role="dialog" aria-modal="true"><h2>{title}</h2>{children}<button onClick={onClose}>Close</button></div>}
