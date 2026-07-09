import "../styles/Navbar.css";
import logo from "../assets/logo.png";

function Navbar(){
    return (
        <nav>
            <img src={logo} alt="Logo" />
        </nav>
    )
}
export default Navbar;