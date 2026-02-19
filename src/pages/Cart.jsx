import logo from "../assets/images/logo.svg"
import { Link } from "react-router"

const Cart = () => {
    return (
        <>

            <h1 className="cart-header">Your cart is empty Now!!</h1>
            <div className="shop-btn">
                <Link to={"products"}><button className="btn">Shop Now</button></Link>
            </div>
            <footer className="footer-main">
                <div className="footer-logo">
                    <div>
                        <img src={logo} className="logo"></img>
                    </div>
                    <div className="footer-details">
                        <p>Contact Details</p>
                        <p>+91 1234567890</p>
                        <p>[EMAIL_ADDRESS]</p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Cart