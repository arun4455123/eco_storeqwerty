import "../styles/Products.css";
import Navbar from "./Navbar";
import Footer from "./Footer";

function Products(){

  const products = [
    {
      id:1,
      name:"Eco Water Bottle",
      price:"₹299",
      image:"https://images.unsplash.com/photo-1526401485004-2fda9f0c9a1c"
    },
    {
      id:2,
      name:"Bamboo Toothbrush",
      price:"₹149",
      image:"https://images.unsplash.com/photo-1606813909027-bd8a3b3c13d1"
    },
    {
      id:3,
      name:"Reusable Bag",
      price:"₹199",
      image:"https://images.unsplash.com/photo-1618354691373-d851c5c3a990"
    },
    {
      id:4,
      name:"Eco Notebook",
      price:"₹249",
      image:"https://images.unsplash.com/photo-1524995997946-a1c2e315a42f"
    }
  ]

  return(
    <div className="products-page">
      <Navbar />
      <div className="products-container">
        <h1>Our Products</h1>
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h2>{product.name}</h2>
              <p>{product.price}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  )
}

export default Products;