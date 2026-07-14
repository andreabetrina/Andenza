import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Women from "./pages/Women";
import Men from "./pages/Men";
import Wishlist from "./pages/Wishlist";
import Cart from "./pages/Cart";
import Search from "./pages/Search";
import Kids from "./pages/Kids";
import Beauty from "./pages/Beauty";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/women" element={<Women />} />
      <Route path="/Women" element={<Women />} />
      <Route path="/WOmen" element={<Women />} />
      <Route path="/men" element={<Men />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/search" element={<Search />} />
      <Route path="/kids" element={<Kids />} />
      <Route path="/beauty" element={<Beauty />} />
    </Routes>
  );
}

export default App;
