import "../styles/Home.css";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Hero from "./Hero";
import Footer from "./Footer";

function Home(){
  const [offers, setOffers] = useState([]);

  // Fetch some products for special offers
  useEffect(() => {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        // Show first 6 products as special offers
        setOffers(data.slice(0, 6));
      })
      .catch(err => console.error("Error:", err));
  }, []);

  return(
    <div className="home-page">

      <Navbar/>

      <section className="hero">
        <h1>Eco-Friendly Products</h1>
        <p>Sustainable products for a greener future</p>
        <Link to="/products">
          <button className="primary-btn">Shop Now</button>
        </Link>
      </section>

      <section className="special-offers">
        <h2>Special Offers</h2>
        <div className="offers-scroll">
          {offers.map((product) => (
            <div key={product.id} className="offer-card">
              <img 
                src={getProductImage(product.name)} 
                alt={product.name} 
                className="offer-image"
              />
              <h3>{product.name}</h3>
              <p className="offer-price">₹{product.price}</p>
              <Link to="/products">
                <button className="offer-btn">View Details</button>
              </Link>
            </div>
          ))}
        </div>
      </section>

      <Footer/>

    </div>
  )
}

// Function to get product image (same as in ProductList)
const getProductImage = (productName) => {
  const name = productName.toLowerCase();
  
  if (name.includes('bamboo') && name.includes('bottle')) {
    return 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=300&h=300&fit=crop&crop=center';
  }
  if (name.includes('bamboo') && name.includes('toothbrush')) {
    return 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=300&h=300&fit=crop&crop=center';
  }
  if (name.includes('reusable') && name.includes('water bottle')) {
    return 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=300&h=300&fit=crop&crop=center';
  }
  if (name.includes('cotton') && name.includes('shopping bag')) {
    return 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=300&fit=crop&crop=center';
  }
  if (name.includes('bamboo')) {
    return 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center';
  }
  if (name.includes('organic') || name.includes('cotton')) {
    return 'https://images.unsplash.com/photo-1506629905607-0b5ab9a9e21a?w=300&h=300&fit=crop&crop=center';
  }
  
  return 'https://via.placeholder.com/150';
};

export default Home;