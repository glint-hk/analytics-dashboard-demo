export default function CardHeader({ index, title, subtitle }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="eyebrow mb-2">
          <span className="text-indigo-600 dark:text-indigo-400">{index}</span>
          <span className="mx-2 text-zinc-300 dark:text-zinc-700">/</span>
          {subtitle}
        </p>
        <h2 className="font-display text-[2rem] leading-none text-zinc-900 dark:text-zinc-50">{title}</h2>
      </div>
    </div>
  )
}
