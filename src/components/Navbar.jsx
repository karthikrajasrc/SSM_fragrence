import { Link, Outlet } from "react-router"
import logo from "../assets/images/logo.svg"
import "./Navbar.css"
import { MenuCollapseIcon } from "hugeicons-react"
import CancelIcon from '@mui/icons-material/Cancel';

const Navbar = () => {

  const handleIcon = () => {
    document.querySelector(".side-nav").classList.add("active");
  }

  const handlecancel = () => {
    document.querySelector(".side-nav").classList.remove("active");
  }

  return (
      <>
      <div className="navbar-main">
        <div className="side-nav">
          <CancelIcon fontSize="large" color="black" className="cancel-icon" onClick={handlecancel}/>
          <Link to={""} className="side-nav-links" onClick={handlecancel}>Home</Link>
          <Link to={"products"} className="side-nav-links" onClick={handlecancel}>Products</Link>
          <Link to={"cart"} className="side-nav-links" onClick={handlecancel}>Cart</Link>
          <Link to={"orders"} className="side-nav-links" onClick={handlecancel}>Orders</Link>
        </div>
              <div>
                 <Link to={""}> <img src={logo} className="logo"></img></Link>
        </div>
        <MenuCollapseIcon size={24} color="white" className="menu-collapse-icon" onClick={handleIcon}/>
            <div className="nav-main">
          <Link to={"products"}  className="nav-links">Products</Link>
                  <Link to={"cart"}className="nav-links">Cart</Link>
                  <Link to={"orders"}className="nav-links">Orders</Link>
                  </div>
          </div>
          <Outlet />
      </>
  )
}

export default Navbar
