import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import AuthModal from "./components/AuthModal";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";
import { ToastProvider } from "./context/ToastContext";
import { RouterProvider, useRouter } from "./context/RouterContext";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import About from "./pages/About";

function Page() {
  const { route } = useRouter();
  switch (route.name) {
    case "home":
      return <Home />;
    case "products":
      return <Products />;
    case "product":
      return <ProductDetail id={route.id} />;
    case "cart":
      return <Cart />;
    case "checkout":
      return <Checkout />;
    case "contact":
      return <Contact />;
    case "about":
      return <About />;
    default:
      return <Home />;
  }
}

export default function App() {
  return (
    <RouterProvider>
      <AuthProvider>
        <CartProvider>
          <ToastProvider>
          <div className="min-h-screen flex flex-col bg-coffee-50 dark:bg-coffee-950">
            <Navbar />
            <main className="flex-1 bg-coffee-50 dark:bg-coffee-950">
              <Page />
            </main>
            <Footer />
          </div>
          <AuthModal />
          </ToastProvider>
        </CartProvider>
      </AuthProvider>
    </RouterProvider>
  );
}
