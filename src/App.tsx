import { Route, Routes } from 'react-router'
import { Layout } from './Layout/Layout'
import { Article } from './pages/Article'
import { Checkout } from './pages/Checkout'
import { FitPage } from './pages/FitPage'
import { Home } from './pages/Home'
import { Journal } from './pages/Journal'
import { NotFound } from './pages/NotFound'
import { ProductPage } from './pages/ProductPage'
import { Shop } from './pages/Shop'
import { ThankYou } from './pages/ThankYou'
import { Wishlist } from './pages/Wishlist'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="shop" element={<Shop />} />
        <Route path="product/:slug" element={<ProductPage />} />
        <Route path="fit" element={<FitPage />} />
        <Route path="saved" element={<Wishlist />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="thank-you" element={<ThankYou />} />
        <Route path="journal" element={<Journal />} />
        <Route path="journal/:slug" element={<Article />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
