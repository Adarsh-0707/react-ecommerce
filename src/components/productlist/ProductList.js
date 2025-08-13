import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./productlist.css";

function ProductList() {
  const [product, setProduct] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((response) => response.json())
      .then((data) => setProduct(data));
  }, []);

  const handleBuyNow = (item) => {
    navigate("/cart", { state: { product: item } });
  };


  const filteredProducts = product.filter((prod) =>
    prod.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h2>
        <b>Product List</b>
      </h2>

    
      <div className="text-center mb-4">
        <input
          type="text"
          placeholder="Search product..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="p-2 w-50 border rounded"
        />
      </div>

      <div className="d-flex flex-wrap gap-5 justify-content-center align-items-center p-5">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((products) => (
            <div
              key={products.id}
              className="item border border-dark d-flex flex-column justify-content-center align-items-center p-2 gap-2"
            >
              <img src={products.image} width={100} alt={products.title} />
              <Link to={`/products/${products.id}?price=${products.price}`}>
                {products.title}
              </Link>
              <p>Price : $ {products.price}</p>

              <button
                onClick={() => handleBuyNow(products)}
                className="border-0 bg-warning p-2 text-white"
              >
                BUY NOW
              </button>
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
}

export default ProductList;
