export default function Sidebar({items=[]}){return <aside><ul>{items.map(item=><li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul></aside>}
