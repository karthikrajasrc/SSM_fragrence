import { useRef, useState } from "react"
import logo from "../assets/images/logo.svg"

const Products = () => {

    const form = useRef();

    const addproductsbtn = () => {
        document.querySelector(".add-product-form").classList.add("active");
    }

    const removeproductsbtn = () => {
        document.querySelector(".add-product-form").classList.remove("active");
    }

    const [datas, setData] = useState([]);

    const addProduct = (e) => {
        e.preventDefault();
        const formData = new FormData(form.current);
        const data = {
            id: new Date(),
            image: URL.createObjectURL(formData.get("image")),
            name: formData.get("name"),
            description: formData.get("description"),
            price: formData.get("price"),
        };

        setData([...datas, data]);
        form.current.reset();
        removeproductsbtn();
    }



    return (
        <>
            <div><h1 className="product-header" id="products-header">
                Products
            </h1>
            </div>
            <div className="product-btn">
                <button className="add-products-btn" onClick={addproductsbtn}>Add Products</button>
            </div>
            <div className="add-product-form">
                <form className="product-form" ref={form}>
                    <div className="form-group">
                        <input type="file" id="image" name="image" />
                    </div>
                    <div className="form-group">
                        <input type="text" id="name" name="name" placeholder="Enter product name" />
                    </div>
                    <div className="form-group">
                        <textarea id="description" name="description" placeholder="Enter product description"></textarea>
                    </div>
                    <div className="form-group">
                        <input type="number" id="price" name="price" placeholder="Enter price" />
                    </div>
                    <button type="submit" className="add-product-btn" onClick={addProduct}>Add Product</button>
                    <button type="button" className="cancel" onClick={removeproductsbtn}>Cancel</button>
                </form>
            </div>
            <div className="products-list">
                {datas.map((product) => (
                    <div key={product.id} className="product">
                        <img src={product.image} alt={product.name} className="product-image" />
                        <h2 className="product-name">{product.name}</h2>
                        <p className="product-para">{product.description}</p>
                        <p className="product-price">₹{product.price}</p>
                        <button className="product-cart-btn">Add to Cart</button>
                    </div>
                ))}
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

export default Products
