import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./components/pages/Home/Home";
import Reservations from "./components/pages/Reservations/Reservations";
import ConfirmedReservation from "./components/pages/Reservations/confirmedReservation";
import NotFound from "./components/pages/NotFound/NotFound";
import Menu from "./components/pages/Menu/menu";
import Cart from "./components/pages/Cart/cart";
import { CartProvider } from "./components/pages/Cart/cartContext";
import { AuthProvider } from "./components/pages/Login/authContext";
import Login from "./components/pages/Login/login";

const App = () => {
  return (
    <AuthProvider>
    <CartProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/home" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/reservations" element={<Reservations />} />
          <Route
            path="/confirmedReservation"
            element={<ConfirmedReservation />}
          />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Layout>
    </CartProvider>
    </AuthProvider>
  );
};

export default App;
