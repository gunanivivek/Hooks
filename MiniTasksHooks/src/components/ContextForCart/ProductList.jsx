import React, { useContext } from "react";
import { CartContext } from "./CartContext";

const products = [
  { id: 1, name: "Apple", price: 20 },
  { id: 2, name: "Banana", price: 10 },
  { id: 3, name: "Mango", price: 30 },
];

const ProductList = () => {
  const { dispatch } = useContext(CartContext);

  return (
    <div className="p-4">
      <h2 className="text-lg text-white font-bold">Products</h2>
      {products.map((product) => (
        <div
          key={product.id}
          className="flex justify-between items-center p-2 border-b"
        >
          <div className="text-white font-bold">
            {product.name} - ₹{product.price}
          </div>
          <button
            onClick={() =>
              dispatch({ type: "ADD", payload: product })
            }
            className="bg-blue-500 text-white px-3 py-1 rounded"
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
