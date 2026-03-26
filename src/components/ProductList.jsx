import { useEffect, useState } from "react";

function ProductList() {

  const [products, setProducts] = useState([]);

  const API_URL = "http://localhost:8080/api/products";

  // Fetch products from backend
  const fetchProducts = () => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Error:", err));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Function to get product image
  const getProductImage = (productName) => {
    const name = productName.toLowerCase();
    
    // Specific product images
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
    if (name.includes('bamboo') && name.includes('cutting board')) {
      return 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('organic') && name.includes('cotton') && name.includes('t-shirt')) {
      return 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('recycled') && name.includes('paper') && name.includes('notebook')) {
      return 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('bamboo') && name.includes('soap dish')) {
      return 'https://images.unsplash.com/photo-1584202539003-e6c7c57d0ce7?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('solar') && name.includes('charger')) {
      return 'https://images.unsplash.com/photo-1590650046871-92c887180603?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('beeswax') && name.includes('food wraps')) {
      return 'https://images.unsplash.com/photo-1556909114-4c36e03f3b4f?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('bamboo') && name.includes('toothpicks')) {
      return 'https://images.unsplash.com/photo-1556909114-4c36e03f3b4f?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('recycled') && name.includes('glass') && name.includes('jar')) {
      return 'https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('hemp') && name.includes('rope') && name.includes('basket')) {
      return 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=300&fit=crop&crop=center';
    }
    
    // Category-based images
    if (name.includes('bamboo')) {
      return 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('organic') || name.includes('cotton')) {
      return 'https://images.unsplash.com/photo-1506629905607-0b5ab9a9e21a?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('recycled') || name.includes('reusable')) {
      return 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=300&h=300&fit=crop&crop=center';
    }
    if (name.includes('solar') || name.includes('eco')) {
      return 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=300&h=300&fit=crop&crop=center';
    }
    
    // Default placeholder
    return 'https://via.placeholder.com/150';
  };

  return (
    <div className="products-container">
      {products.length === 0 ? (
        <p style={{textAlign:"center"}}>No products available</p>
      ) : (
        products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={getProductImage(product.name)} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Eco friendly {product.name.toLowerCase()}</p>
            <p className="price">₹{product.price}</p>
            <button>Add to Cart</button>
          </div>
        ))
      )}
    </div>
  );
}

export default ProductList;