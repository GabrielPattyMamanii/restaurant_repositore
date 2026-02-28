import { useState } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import MenuPage from './pages/client/MenuPage'
import CheckoutPage from './pages/client/CheckoutPage'
import AdminLayout from './pages/admin/AdminLayout'
import DishesPage from './pages/admin/DishesPage'
import NewDishForm from './pages/admin/NewDishForm'
import OrdersPage from './pages/admin/OrdersPage'

function AppContent() {
    const [cartOpen, setCartOpen] = useState(false)

    return (
        <div className="min-h-screen bg-crema">
            <Navbar onOpenCart={() => setCartOpen(true)} />
            <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />

            <Routes>
                {/* Client routes */}
                <Route path="/" element={<MenuPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />

                {/* Admin routes */}
                <Route path="/admin" element={<AdminLayout />}>
                    <Route index element={<Navigate to="/admin/platos" replace />} />
                    <Route path="platos" element={<DishesPage />} />
                    <Route path="nuevo" element={<NewDishForm />} />
                    <Route path="pedidos" element={<OrdersPage />} />
                </Route>

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </div>
    )
}

export default function App() {
    return (
        <BrowserRouter>
            <CartProvider>
                <AppContent />
            </CartProvider>
        </BrowserRouter>
    )
}
