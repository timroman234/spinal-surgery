import SectionEyebrow from '@/components/ui/SectionEyebrow'
import CheckList from '@/components/ui/CheckList'

const bars = [
  { label: 'United States', pct: '100%', height: 200, bgClass: 'bg-chart-us', valueColor: 'text-body' },
  { label: 'Canada',        pct: '~90%', height: 180, bgClass: 'bg-chart-ca', valueColor: 'text-body' },
  {
    label: 'Mexico · Dr. Salmon',
    pct: '~33%',
    height: 66,
    bgClass: 'bg-cyan',
    valueColor: 'text-red',
    labelClass: 'text-navy font-bold',
  },
]

export default function CostDifferenceSection() {
  return (
    <section id="cost" className="bg-white py-[66px] px-9">
      <div
        className="max-w-[1128px] mx-auto grid gap-[54px] items-center"
        style={{ gridTemplateColumns: '1fr 1fr' }}
      >
        {/* Left: copy */}
        <div>
          <SectionEyebrow className="mb-[14px]">The cost difference</SectionEyebrow>
          <h2
            className="font-heading font-extrabold text-ink mb-4"
            style={{ fontSize: 38, lineHeight: 1.08, letterSpacing: '-0.01em' }}
          >
            Pay roughly a third — for the same surgery
          </h2>
          <p className="text-[16.5px] leading-[1.6] text-body mb-[22px]">
            High overhead drives spine-surgery prices in the U.S. and Canada. In Mexico,
            Dr. Salmon delivers equivalent neurosurgical care at internationally accredited
            hospitals — so patients commonly pay about one-third of what they would at home.
          </p>
          <CheckList
            items={[
              'Transparent, all-inclusive surgical quotes',
              'No multi-month waitlists',
              'Financing for those who qualify',
            ]}
          />
        </div>

        {/* Right: bar chart card */}
        <div className="bg-section-bg border border-card-border rounded-card px-[30px] pt-[30px] pb-[24px]">
          <div className="flex items-end gap-[26px]" style={{ height: 230 }}>
            {bars.map((b) => (
              <div key={b.label} className="flex-1 flex flex-col items-center h-full justify-end">
                <div
                  className={`font-heading font-extrabold text-[15px] mb-2 ${b.valueColor}`}
                >
                  {b.pct}
                </div>
                <div
                  className={`w-full ${b.bgClass} rounded-t-[6px]`}
                  style={{ height: b.height }}
                />
                <div
                  className={`text-[12.5px] mt-[10px] text-center font-semibold ${b.labelClass ?? 'text-body-muted'}`}
                >
                  {b.label}
                </div>
              </div>
            ))}
          </div>
          <div
            className="text-chart-note mt-4 pt-3"
            style={{
              font: '500 11px ui-monospace,monospace',
              borderTop: '1px dashed #d4dde5',
            }}
          >
            Illustrative comparison — exact quote provided on consultation.
          </div>
        </div>
      </div>
    </section>
  )
}
