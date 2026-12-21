import { useEffect } from 'react'
import { Outlet, useLocation, useNavigationType } from 'react-router-dom'
import { CartDrawer } from '../components/CartDrawer/CartDrawer'
import { Footer } from '../components/Footer/Footer'
import { Header } from '../components/Header/Header'

export const Layout = () => {
  const { key } = useLocation()
  const navigation = useNavigationType()

  // start new pages at the top, but leave back/forward and filter changes alone
  useEffect(() => {
    if (navigation === 'PUSH') window.scrollTo(0, 0)
  }, [key, navigation])

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  )
}
