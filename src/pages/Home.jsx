import { Link, Outlet } from "react-router"
import "./page.css"
import logo from "../assets/images/logo.svg"


const Home = () => {
    return (
        <>
            <div className="hero-image">
            </div>
            <div className="hero-para">
                <p>SSM Fragrance is a premium spiritual and aromatic products brand dedicated to bringing purity, positivity, and peace into every home. We specialize in high-quality traditional products like Oodhupathi (Incense Sticks) and Sambarani, crafted to create a divine and soothing atmosphere.</p>
                <p>
                    At SSM Fragrance, we believe fragrance is not just a scent — it’s an emotion, a tradition, and a connection to spirituality.
                </p>
            </div>
            <div className="shop-btn">
                <Link to={"products"}><button className="btn">Shop Now</button></Link>
            </div>
            <Outlet />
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

export default Home
