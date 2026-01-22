import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import ForgotPassword from "./ForgotPassword";
import Home from "./Home";
import AboutUs from "./AboutUs";
import Contact from "./Contact";
import ProductDisplay from "./productDisplay";
import OrderConfirmation from "./OrderConfirmation";
import Checkout from "./Checkout";
import ResetPassword from "./ResetPassword";
import FAQ from "./FAQ";
import LiveChat from "./LiveChat";
import Offers from "./Offers";
import TrackOrder from "./TrackOrder";







function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/faq" element={<FAQ />} /> 
        <Route path="/home" element={<Home />} />
        <Route path="/livechat" element={<LiveChat />} />  {/* WORKS */}
        <Route path="/offers" element={<Offers />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/contact" element={<Contact />}/>
        <Route path="/product/:id" element={<ProductDisplay />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="/track-order" element={<TrackOrder />} />

      

       
      </Routes>
    </Router>
  );
}

export default App;
