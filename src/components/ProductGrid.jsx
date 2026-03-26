import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

function ProductGrid(){

  const [products,setProducts] = useState([]);

  useEffect(()=>{

    fetch("http://localhost:8080/api/products")
      .then(res => res.json())
      .then(data => setProducts(data));

  },[])

  return(

    <div className="product-grid">

      {products.map(p => (
        <ProductCard key={p.id} product={p}/>
      ))}

    </div>

  )

}

export default ProductGrid;