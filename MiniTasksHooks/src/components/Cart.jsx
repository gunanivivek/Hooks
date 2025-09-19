import React, { useContext } from "react";
import { CartContext } from "./ContextForCart/CartContext";

const Cart = () => {
  const { cart, dispatch } = useContext(CartContext);

  return (
    <div className="p-4 mt-4 border-t">
      <h2 className="text-lg font-bold text-white">Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-gray-500">Cart is empty</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex text-white justify-between items-center p-2 border-b"
            >
              <div>
                {item.name} - ₹{item.price}
              </div>
              <button
                onClick={() => dispatch({ type: "REMOVE", payload: item.id })}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}
          <button
            onClick={() => dispatch({ type: "CLEAR" })}
            className="mt-3 bg-red-600 text-white px-4 py-2 rounded"
          >
            Clear Cart
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
