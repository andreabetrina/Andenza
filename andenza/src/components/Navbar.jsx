
import "../styles/Navbar.css";
import { FaRegUser } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
function Navbar() {
  return (
    <nav className="navbar">
     
        <div className="logo">
  <h1>ANDENZA</h1>
  <p>STYLE THAT SPEAKS</p>

      </div>
      <div className="nav-links">
        <a>MEN</a>
        <a>WOMEN</a>
        <a>KIDS</a>
        <a>BEAUTY</a>
        <a>HOME</a>
      </div>

      <div className="search">
        <input type="text" placeholder="Search for products..." />
      </div>

    
       <div className="icons">
        <FaRegUser />
        <FaRegHeart />
        <FaShoppingBag />
      </div>

    </nav>
  );
}

export default Navbar;