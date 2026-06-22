import ProcedureCard from '@/components/ui/ProcedureCard'
import { procedures } from '@/data/procedures'

export default function ProceduresSection() {
  return (
    <section className="bg-white py-[66px] px-9">
      <div className="max-w-[1128px] mx-auto">
        <h2
          className="font-heading font-extrabold text-ink mb-7"
          style={{ fontSize: 36, lineHeight: 1.05, letterSpacing: '-0.01em' }}
        >
          Specialized spinal procedures
        </h2>
        <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
          {procedures.map((p) => (
            <ProcedureCard key={p.title} title={p.title} description={p.description} />
          ))}
        </div>
      </div>
    </section>
  )
}
