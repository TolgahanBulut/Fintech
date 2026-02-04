export function Placeholder({ name }: { name: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-gray-200 bg-white p-12 text-center">
      <p className="text-gray-500">{name} — Yakında</p>
    </div>
  )
}
