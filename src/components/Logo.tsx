import { Link } from 'react-router-dom'

export function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2">
      <img src="../../public/assets/images/fintech-icon.png" alt="Logo" className="h-8 w-8" />
      <span className="text-lg font-semibold text-gray-900">Fintech</span>
    </Link>
  )
}


