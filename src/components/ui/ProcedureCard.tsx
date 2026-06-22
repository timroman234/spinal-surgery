interface ProcedureCardProps {
  title: string
  description: string
}

export default function ProcedureCard({ title, description }: ProcedureCardProps) {
  return (
    <div className="border border-card-border rounded-card p-[22px]">
      <div className="font-heading font-extrabold text-[18px] text-ink mb-2">{title}</div>
      <p className="text-[14px] leading-[1.55] text-body m-0">{description}</p>
    </div>
  )
}
