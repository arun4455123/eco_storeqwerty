function ProductCard({ product }) {

  return (
    <div className="product-card">

      <h3>{product.name}</h3>

      <p>Price: ₹{product.price}</p>

      <p>Stock: {product.stock}</p>

      <button>Buy</button>

    </div>
  );
}

export default ProductCard;