import { useState } from 'react';
import { CartProvider, useCart } from './context/CartContext.jsx';
import { FlyCartProvider } from './context/FlyCartContext.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import Hero from './components/Hero.jsx';
import WhyUs from './components/WhyUs.jsx';
import MenuSection from './components/MenuSection.jsx';
import HowToOrder from './components/HowToOrder.jsx';
import FAQ from './components/FAQ.jsx';
import Footer from './components/Footer.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import StickyCartButton from './components/StickyCartButton.jsx';
import CheckoutForm from './components/CheckoutForm.jsx';
import PaymentScreen from './components/PaymentScreen.jsx';
import SuccessScreen from './components/SuccessScreen.jsx';

const VIEWS = {
  SHOP: 'shop',
  CHECKOUT: 'checkout',
  PAYMENT: 'payment',
  SUCCESS: 'success',
};

function AppShell() {
  const [view, setView] = useState(VIEWS.SHOP);
  const [activeOrder, setActiveOrder] = useState(null);
  const [paidStatus, setPaidStatus] = useState(null);
  const { clearCart } = useCart();

  const onOrderCreated = (data) => {
    setActiveOrder(data);
    setView(VIEWS.PAYMENT);
  };

  const onPaid = (statusData) => {
    setPaidStatus(statusData);
    clearCart();
    setView(VIEWS.SUCCESS);
  };

  const onDone = () => {
    setActiveOrder(null);
    setPaidStatus(null);
    setView(VIEWS.SHOP);
  };

  if (view === VIEWS.CHECKOUT) {
    return (
      <>
        <CheckoutForm onBack={() => setView(VIEWS.SHOP)} onOrderCreated={onOrderCreated} />
      </>
    );
  }

  if (view === VIEWS.PAYMENT && activeOrder) {
    return (
      <PaymentScreen
        order={activeOrder}
        onPaid={onPaid}
        onExpire={() => {
          /* tetap di layar; polling akan update status */
        }}
      />
    );
  }

  if (view === VIEWS.SUCCESS && activeOrder) {
    return <SuccessScreen order={activeOrder} orderStatus={paidStatus} onDone={onDone} />;
  }

  return (
    <>
      <SiteHeader />
      <main className="overflow-x-hidden">
        <Hero />
        <WhyUs />
        <MenuSection />
        <HowToOrder />
        <FAQ />
      </main>
      <Footer />
      <CartDrawer onCheckout={() => setView(VIEWS.CHECKOUT)} />
      <StickyCartButton />
    </>
  );
}

export default function App() {
  return (
    <CartProvider>
      <FlyCartProvider>
        <AppShell />
      </FlyCartProvider>
    </CartProvider>
  );
}