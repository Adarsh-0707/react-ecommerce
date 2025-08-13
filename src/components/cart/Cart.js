import React, { useState } from "react";
import { useLocation } from "react-router-dom";
import "./cart.css";

function Cart() {
  const location = useLocation();
  const { product } = location.state || {};
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => setQuantity((prev) => prev + 1);
  const decreaseQuantity = () =>
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="p-3 d-flex flex-column align-items-center">
      <h2>
        <b>Cart</b>
      </h2>
      {product ? (
        <div className="item border p-3 mt-3 gap-">
          <img src={product.image} width={100} alt={product.title} />
          <h4>{product.title}</h4>

          <p>
            <b> Price:</b> $ {product.price}
          </p>

          <div className="quantity-control d-flex align-items-center justify-content-center mt-3">
            <button onClick={decreaseQuantity} className="btn-qty">
              -
            </button>
            <span className="mx-3">{quantity}</span>
            <button onClick={increaseQuantity} className="btn-qty">
              +
            </button>
          </div>

          <p className="mt-3">
            <b>Total Price:</b> $ {(product.price * quantity).toFixed(2)}
          </p>
          <btton className="btn btn-primary">BUY NOW</btton>
        </div>
      ) : (
        <p>No product in cart.</p>
      )}
    </div>
  );
}

export default Cart;
