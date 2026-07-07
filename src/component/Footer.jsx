import { Link } from 'react-router-dom';
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";

export default function Footer() {
    return (
        <>
            <div className="footer">
                <div className="footer-items">
                    <div className="footer-card-item">
                        <h4>My <span>Shop</span></h4>
                        <p>Discover a wide range of products and enjoy a seamless shopping experience.</p>
                        <div className="social-iconss">
                            <a href="#"><FaFacebookF /></a>
                            <a href="#"><FaInstagram /></a>
                            <a href="#"><FaTiktok /></a>
                            <a href="#"><FaYoutube /></a>
                        </div>
                    </div>
                    <div className="footer-card-item">
                        <h4>Navigation</h4>
                        <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/products">Products</Link></li>
                            <li><Link to="/about">About</Link></li>
                            <li><Link to="/about">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer-card-item">
                        <h4>Customer Services</h4>
                        <ul>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Shipping</a></li>
                            <li><a href="#">Returns</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms & Conditions</a></li>
                        </ul>
                    </div>

                    <div className="footer-card-item">
                        <h4>Contact</h4>
                        <p>Email : contact@shopwithus.ma</p>
                        <p>Telephone :098765432</p>
                        <p>Adress : Med5, shop Morocco</p>
                    </div>
                </div>
            </div>
        </>
    )
}