import { FaAward, FaHeadset, FaShippingFast, FaShieldAlt, FaUndoAlt, } from "react-icons/fa";
export default function About() {
  return (
    <>
      <div className="about">
        <div className="about-text">
          <h1>About Our <span>MyShop</span> </h1>
          <p>Welcome to our online store! We are passionate about providing high-quality products and exceptional customer service. Our mission is to make your shopping experience enjoyable and convenient.</p>
          <p>We carefully curate our product selection to ensure that you have access to the latest trends and timeless classics. Whether you're looking for fashion, beauty, accessories, or home essentials, we have something for everyone.</p>
          <p>Thank you for choosing us as your go-to destination for all your shopping needs. We look forward to serving you and exceeding your expectations!</p>
          <a href="">See more</a>
        </div>
        <img src="../src/assets/Img/store.jpg" alt="store" />
      </div>

      <div className="about-mission">
        <h2>Why Choose Us</h2>
        <div className="mission-cards">

          <div className="mission-card">
            <FaAward className="mission-icon" />
            <h3>Quality Products</h3>
            <p>
              We source our products from trusted suppliers to ensure that you
              receive only the best quality items.
            </p>
          </div>

          <div className="mission-card">
            <FaHeadset className="mission-icon" />
            <h3>Exceptional Service</h3>
            <p>
              Our dedicated customer service team is here to assist you with any
              questions or concerns you may have.
            </p>
          </div>

          <div className="mission-card">
            <FaShippingFast className="mission-icon" />
            <h3>Fast Shipping</h3>
            <p>
              We offer fast and reliable shipping options to get your orders to you
              as quickly as possible.
            </p>
          </div>

          <div className="mission-card">
            <FaShieldAlt className="mission-icon" />
            <h3>Secure Shopping</h3>
            <p>
              Your privacy and security are our top priorities. We use advanced
              encryption technology to protect your personal information.
            </p>
          </div>

          <div className="mission-card">
            <FaUndoAlt className="mission-icon" />
            <h3>Easy Returns</h3>
            <p>
              We want you to be completely satisfied with your purchase. If you're
              not happy, we offer hassle-free returns and exchanges.
            </p>
          </div>

        </div>
      </div>
    </>
  );
}