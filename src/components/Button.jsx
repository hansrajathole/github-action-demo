const VARIANTS = {
  number: 'bg-slate-700 text-white hover:bg-slate-600',
  function: 'bg-slate-400 text-slate-900 hover:bg-slate-300',
  operator: 'bg-amber-500 text-white hover:bg-amber-400',
  equals: 'bg-emerald-500 text-white hover:bg-emerald-400',
}

export default function Button({ label, variant = 'number', onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`aspect-square cursor-pointer rounded-2xl text-xl font-medium transition active:scale-95 focus-visible:outline-2 focus-visible:outline-white ${VARIANTS[variant]}`}
    >
      {label}
    </button>
  )
}
