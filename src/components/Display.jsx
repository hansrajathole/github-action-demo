export default function Display({ current, previous, operator }) {
  return (
    <div className="mb-4 flex min-h-28 flex-col items-end justify-end px-2">
      <div className="h-6 text-sm text-slate-400">
        {operator && `${previous} ${operator}`}
      </div>
      <output
        className={`w-full break-all text-right font-light text-white ${
          current.length > 10 ? 'text-3xl' : 'text-5xl'
        }`}
      >
        {current}
      </output>
    </div>
  )
}
