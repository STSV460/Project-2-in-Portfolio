import { useState, useEffect } from 'react';
import { CartProvider } from './context/CartContext';
import { UIProvider } from './context/UIContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ProductGrid } from './components/shop/ProductGrid';
import { ProductModal } from './components/modal/ProductModal';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { ConfirmationScreen } from './components/confirmation/ConfirmationScreen';
import { Toast } from './components/Toast';

function AppInner() {
  const [view, setView] = useState('shop');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  return (
    <>
      <Navbar onLogoClick={() => setView('shop')} />

      {view === 'shop' && (
        <>
          <main>
            <ProductGrid />
          </main>
          <Footer />
          <ProductModal />
          <CartDrawer onCheckout={() => setView('checkout')} />
          <Toast />
        </>
      )}

      {view === 'checkout' && (
        <main>
          <CheckoutPage
            onBack={() => setView('shop')}
            onConfirm={() => setView('confirmation')}
          />
        </main>
      )}

      {view === 'confirmation' && (
        <main>
          <ConfirmationScreen onContinue={() => setView('shop')} />
        </main>
      )}
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <UIProvider>
        <AppInner />
      </UIProvider>
    </CartProvider>
  );
}
