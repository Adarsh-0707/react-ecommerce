import React, { useEffect, useState } from "react";
import { useParams, useSearchParams, useNavigate } from "react-router-dom";
import "./productdetails.css";

function ProductDetails() {
  const params = useParams();
  const prodId = params.productId;
  const [queryParams] = useSearchParams();
  const price = queryParams.get("price");
  const brand = queryParams.get("brand");
  const [product, setProduct] = useState({});
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${prodId}`)
      .then((response) => response.json())
      .then((data) => setProduct(data));
  }, [prodId]);

  const handleBuyNow = () => {
    navigate("/cart", { state: { product } });
  };

  return (
    <div className="p-5">
      <h2>
        <b>Product Details</b>
      </h2>
      <div className="item border p-2 gap-2 mt-3 border-dark d-flex flex-column justify-content-center align-items-center">
        <div>
          <img src={product.image} width={100} />
        </div>
        <h3>{product.title}</h3>

        <p>price: $ {product.price}</p>
        <button
          onClick={handleBuyNow}
          className="border-0 bg-warning p-2 text-white"
        >
          BUY NOW
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
