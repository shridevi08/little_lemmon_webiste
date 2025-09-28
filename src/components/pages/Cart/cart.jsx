import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "./cartContext";
import { useNavigate } from "react-router-dom";
import "./cart.css";

const Cart = () => {
  const { cart, clearCart, increment, decrement } = useContext(CartContext);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [cookingStatus, setCookingStatus] = useState("");
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const handlePlaceOrder = () => {
    if (cart.length === 0) return;

    setOrderPlaced(true);
    setCookingStatus("Order received! Preparing your food...");
    setProgress(0);

    const duration = 8000; // total cooking time in ms
    const intervalTime = 50; // update interval
    const steps = duration / intervalTime;
    let currentStep = 0;

    clearCart();

    const interval = setInterval(() => {
      currentStep++;
      const newProgress = Math.min((currentStep / steps) * 100, 100);
      setProgress(newProgress);

      // Update status at milestones
      if (newProgress > 0 && newProgress <= 33) setCookingStatus("Preparing your food...");
      else if (newProgress > 33 && newProgress <= 66) setCookingStatus("Cooking in progress...");
      else if (newProgress > 66 && newProgress < 100) setCookingStatus("Almost ready...");
      else if (newProgress >= 100) setCookingStatus("Your order is ready! Enjoy!");

      if (newProgress >= 100) {
        clearInterval(interval);
        // Redirect to home after 2 seconds
        setTimeout(() => navigate("/home"), 2000);
      }
    }, intervalTime);
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (cart.length === 0 && !orderPlaced) {
    return <div className="empty-cart">Your cart is empty</div>;
  }

  return (
    <div className="cart-page">
      {orderPlaced && (
        <div className="order-message">
          <h2>✅ Order Placed!</h2>
          <p>{cookingStatus}</p>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
        </div>
      )}

      {cart.map((item, index) => (
        <div className="cart-item" key={index}>
          <span className="item-name">{item.title}</span>
          <div className="cart-controls">
            <button onClick={() => decrement(item.title)}>-</button>
            <span className="quantity">{item.quantity}</span>
            <button onClick={() => increment(item.title)}>+</button>
            <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
          </div>
        </div>
      ))}

      {!orderPlaced && cart.length > 0 && (
        <>
          <h3 className="total">Total: ${totalPrice.toFixed(2)}</h3>
          <button className="place-order" onClick={handlePlaceOrder}>
            Place Order
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
