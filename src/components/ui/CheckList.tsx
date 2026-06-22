interface CheckListProps {
  items: string[]
  className?: string
}

export default function CheckList({ items, className = '' }: CheckListProps) {
  return (
    <ul className={`list-none m-0 p-0 flex flex-col gap-3 ${className}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-[10px] text-[15.5px] text-deep-text">
          <span className="text-blue-accent font-extrabold shrink-0">✓</span>
          {item}
        </li>
      ))}
    </ul>
  )
}
