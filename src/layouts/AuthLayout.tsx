import { Outlet } from 'react-router-dom'
import { Logo } from '@/components/Logo'

export function AuthLayout() {
  return (
    <div className="flex h-screen w-screen overflow-hidden">
      <main className="flex h-full w-full flex-col overflow-y-auto lg:w-[53.125%]">
        <div className="px-6 pt-8 sm:px-12 sm:pt-12 lg:pl-[135px] lg:pt-12">
          <Logo />
        </div>
        <div className="flex flex-1 items-start px-6 pt-12 sm:px-12 lg:pl-[135px] lg:pt-[175px]">
          <Outlet />
        </div>
      </main>
      <aside className="hidden h-full w-[46.875%] shrink-0 lg:block">
        <img
          src="../../public/assets/images/NodelabsPhoto.png"
          alt=""
          className="h-full w-full object-center"
        />
      </aside>
    </div>
  )
}