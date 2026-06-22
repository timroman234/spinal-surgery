const stats = [
  { value: 'Since 1995', label: 'Neurosurgical practice' },
  { value: '≈ 1/3', label: 'of U.S. & Canada cost' },
  { value: 'Accredited', label: 'international hospitals' },
  { value: 'Financing', label: 'available on approval' },
]

export default function StatsStrip() {
  return (
    <section
      className="bg-deep-navy px-9"
      style={{ borderTop: '1px solid rgba(255,255,255,.06)' }}
    >
      <div className="max-w-[1128px] mx-auto grid grid-cols-2 md:grid-cols-4">
        {stats.map((s, i) => (
          <div
            key={s.value}
            className="py-[22px] px-6"
            style={i < stats.length - 1 ? { borderRight: '1px solid rgba(255,255,255,.08)' } : {}}
          >
            <div className="font-heading font-extrabold text-[20px] text-cyan">{s.value}</div>
            <div className="text-[13px] text-dark-muted mt-[3px]">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
