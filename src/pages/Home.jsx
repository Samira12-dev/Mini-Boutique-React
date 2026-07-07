import { Link } from 'react-router-dom';
export default function Home() {
    return (
        <>
            <div className="home-banner">
                <div className="home-store">
                    <h1>Welcome to Our <span>Online</span> Store</h1>
                    <p>Discover a wide range of products and enjoy a seamless shopping experience.</p>
                    <Link to="/products" className="btn btn-primary">Shop Now</Link>
                </div>
                <img src="../src/assets/Img/shp.jpg" alt="Store" />
            </div>

            <div className="home-features">
                <h2>Our top categories</h2>
                <div className="home-feature">
                    <div className="features-home">
                        <h3>Sports</h3>
                        <p>Discover our latest sports equipment and apparel.</p>
                    </div>

                    <div className="features-home">
                        <h3>Fashion</h3>
                        <p>Stay stylish with our latest fashion trends.</p>
                    </div>
                    <div className="features-home">
                        <h3>Beauty</h3>
                        <p>Take care of your skin with our premium beauty products.</p>
                    </div>
                </div>

            </div>



            <div className="home-products">
                <h2>Popular Products</h2>
                <div className="home-category">
                    <div className="home-category-item">
                        <img src="../src/assets/Img/fashion1.jpg" alt="Fashion" />
                        <h3>Fashion</h3>
                    </div>
                    <div className="home-category-item">
                        <img src="../src/assets/Img/beauty1.jpg" alt="Beauty" />
                        <h3>Beauty</h3>
                    </div>
                    <div className="home-category-item">
                        <img src="../src/assets/Img/acc1.jpg" alt="Accessories" />
                        <h3>Accessories</h3>
                    </div>
                    <div className="home-category-item">
                        <img src="../src/assets/Img/sport3.jpg" alt="Sports" />
                        <h3>Sports</h3>
                    </div>
                    <div className="home-category-item">
                        <img src="../src/assets/Img/home1.jpg" alt="Home" />
                        <h3>Home</h3>
                    </div>
                </div>
            </div>
            
        </>
    )
}