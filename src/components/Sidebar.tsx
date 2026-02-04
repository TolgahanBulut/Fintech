import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/store/auth'
import { Logo } from '@/components/Logo'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: '../../public/assets/images/dashboard-icon.png' },
  { to: '/dashboard/transactions', label: 'Transactions', icon: '../../public/assets/images/transactions-icon.png' },
  { to: '/dashboard/invoices', label: 'Invoices', icon: '../../public/assets/images/invoices-icon.png' },
  { to: '/dashboard/wallets', label: 'My Wallets', icon: '../../public/assets/images/my-wallets-icon.png' },
  { to: '/dashboard/settings', label: 'Settings', icon: '../../public/assets/images/settings-icon.png' },
]

type SidebarProps = {
  mobileOpen?: boolean
  onMobileClose?: () => void
}

export function Sidebar(props: SidebarProps) {
  const { mobileOpen, onMobileClose } = props
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/sign-in')
  }

  const handleClick = () => {
    onMobileClose?.()
  }

  const handleLogoutClick = () => {
    onMobileClose?.()
    handleLogout()
  }

  const sidebarClass = mobileOpen 
    ? 'flex fixed inset-y-0 left-0 z-50 w-64 flex-col bg-[#FAFAFA] xl-custom:relative xl-custom:shrink-0' 
    : 'hidden xl-custom:flex fixed inset-y-0 left-0 z-50 w-64 flex-col bg-[#FAFAFA] xl-custom:relative xl-custom:shrink-0'

  return (
    <aside className={sidebarClass}>
      <div className="flex h-8 items-center gap-2 px-6 pt-12">
        <Logo />
      </div>

      <div className="flex flex-1 flex-col justify-between px-4 py-24">
        <nav className="flex flex-col space-y-0.5">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/dashboard'}
              onClick={handleClick}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-4 py-3 transition-colors ${
                  isActive
                    ? 'bg-fintech-green text-[#1B212D] font-semibold'
                    : 'text-[#929EAE] font-medium hover:bg-gray-100'
                }`
              }
              style={{
                fontFamily: 'Kumbh Sans',
                fontSize: '14px',
                lineHeight: '100%',
                letterSpacing: '0',
              }}
            >
              <img 
                src={item.icon} 
                className="h-5 w-5 object-contain" 
                alt="" 
              />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-col space-y-0.5">
          <button
            type="button"
            onClick={handleClick}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 font-medium text-[#929EAE] transition-colors hover:bg-gray-100"
            style={{
              fontFamily: 'Kumbh Sans',
              fontSize: '14px',
              lineHeight: '100%',
              letterSpacing: '0',
            }}
          >
            <img 
              src="/assets/images/help-icon.png" 
              className="h-5 w-5 object-contain" 
              alt="" 
            />
            Help
          </button>
          <button
            type="button"
            onClick={handleLogoutClick}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 font-medium text-[#929EAE] transition-colors hover:bg-gray-100"
            style={{
              fontFamily: 'Kumbh Sans',
              fontSize: '14px',
              lineHeight: '100%',
              letterSpacing: '0',
            }}
          >
            <img 
              src="/assets/images/logout-icon.png" 
              className="h-5 w-5 object-contain" 
              alt="" 
            />
            Logout
          </button>
        </div>
      </div>
    </aside>
  )
}