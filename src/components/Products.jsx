import "../styles/Product.css";
import Navbar from "./Navbar";
import ProductList from "./ProductList";
import Footer from "./Footer";

function Products() {
  return (
    <div className="products-page">
      <Navbar />
      <div className="heading">
        <h1>Eco-Friendly Products</h1>
        <p>Shop sustainable and environment-friendly products</p>
      </div>
      <ProductList />
      <Footer />
    </div>
  );
}

export default Products;