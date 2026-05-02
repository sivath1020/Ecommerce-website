import { BrowserRouter, Route, Routes } from "react-router-dom";

import Index from "./Pages/index";
import About from "./Pages/About";
import Register from "./Pages/Register";
import Mens from "./MainItems/Mens";
import Payment from "./Back/Payment";
import Women from "./MainItems/Women";
import Kids from "./MainItems/Kids";
import Accessories from "./MainItems/Accessories";
import Address from "./Back/Address";
import OrderSuccess from "./Back/OrderSuccess";
import Discount from "./MainItems/Discount";
import Profile from "./Pages/Profile";
import Home from "./Main/Home";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Index />} />
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<About />} />
        <Route path="/mens" element={<Mens />} />
        <Route path="/women" element={<Women />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/accessories" element={<Accessories />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/address" element={<Address />} />
        <Route path="/order-success" element={<OrderSuccess />} />
        <Route path="/discount" element={<Discount />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;