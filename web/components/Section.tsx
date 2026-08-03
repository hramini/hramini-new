interface SectionProps {
  title: string
  children: React.ReactNode
  className?: string
}

export default function Section({ title, children, className = '' }: SectionProps) {
  return (
    <section className={`py-16 ${className}`}>
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="mb-10 text-2xl font-bold uppercase tracking-wider">{title}</h2>
        {children}
      </div>
    </section>
  )
}
