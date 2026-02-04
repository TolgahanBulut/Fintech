import { useAuthStore } from '@/store/auth'

type DashboardHeaderProps = { onMenuClick?: () => void }

export function DashboardHeader({ onMenuClick }: DashboardHeaderProps) {
  const user = useAuthStore((s) => s.user)

  return (
    <header className="flex h-16 shrink-0 items-center justify-between mt-8 pb-8 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 xl-custom:hidden"
            aria-label="Menüyü aç"
          >
            <MenuIcon />
          </button>
        )}
        <h1 className="text-lg sm:text-[25px] font-semibold leading-[100%] tracking-normal text-[#1B212D]">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-4 sm:gap-[45px]">
        <button
          type="button"
          className="hover:opacity-70"
          aria-label="Ara"
        >
          <img 
            src="/assets/images/search-icon.png" 
            alt="Search"
            className="h-5 w-5 sm:h-6 sm:w-6 object-contain"
          />
        </button>
        <button
          type="button"
          className="hover:opacity-70"
          aria-label="Bildirimler"
        >
          <img 
            src="/assets/images/notification-icon.png" 
            alt="Notifications"
            className="h-5 w-5 sm:h-6 sm:w-6 object-contain"
          />
        </button>
        <div className="flex h-9 sm:h-12 items-center justify-between gap-2 sm:gap-3 rounded-[100px] bg-[#FAFAFA] py-[4px] sm:py-[6px] pl-[4px] sm:pl-[7px] pr-[8px] sm:pr-[15px]">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="h-7 w-7 sm:h-9 sm:w-9 overflow-hidden rounded-full bg-fintech-green flex-shrink-0">
              <img
                src="/assets/images/mahfuzul.png"
                alt="User Avatar"
                className="h-full w-full object-cover"
              />
            </div>
            {/* İsim sadece 560px üzerinde görünsün */}
            <p className="hidden min-[560px]:block text-sm font-semibold leading-[100%] tracking-normal text-[#1B212D]">
              {user?.fullName ?? 'User'}
            </p>
          </div>
          <button type="button" className="text-gray-500 hidden min-[560px]:block">
            <ArrowDownIcon />
          </button>
        </div>
      </div>
    </header>
  )
}

function ArrowDownIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  )
}