import logo from "../assets/images/logo.svg"

const Orders = () => {
    return (<>
        <h1 className="order-head">Your order will be shown here!!</h1>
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
    );
}

export default Orders;