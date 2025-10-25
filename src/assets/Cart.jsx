import { useState, useEffect } from "react";
import axios from "axios";
import data from "./data";
import CheckoutModal from "./CheckoutModal";

let Cart = () => {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);

  const fetchCart = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get("http://localhost:3000/api/v1/cart/", {
        headers: {
          "x-auth-token": token,
        },
      });
      setCart(response.data);
    } catch (err) {
      setError("Failed to load cart (You need to have an Account)");
      console.error("Cart error:", err);
    } finally {
      setLoading(false);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(
        `http://localhost:3000/api/v1/cart/remove/${productId}`,
        {
          headers: {
            "x-auth-token": token,
          },
        }
      );

      fetchCart();
    } catch (err) {
      setError("Failed to remove item");
    }
  };

  const clearCart = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete("http://localhost:3000/api/v1/cart/clear", {
        headers: {
          "x-auth-token": token,
        },
      });
      setCart({ items: [] });
    } catch (err) {
      setError("Failed to clear cart");
    }
  };

  const getProductInfo = (productId) => {
    return data.find(
      (product) => product.id.toString() === productId.toString()
    );
  };

  const calculateTotal = () => {
    return cart.items.reduce((total, item) => {
      const product = getProductInfo(item.productId);
      if (product) {
        return total + parseFloat(product.price) * item.quantity;
      }
      return total;
    }, 0);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  if (loading) {
    return (
      <div className="w-full h-screen flex justify-center items-center">
        <div className="text-xl">Loading cart...</div>
      </div>
    );
  }

  return (
    <div className="w-full h-fit flex flex-col lg:flex-row justify-center py-8 md:py-[60px] gap-4 px-4">
      <div className="bg-gray-200 w-full lg:w-[850px] rounded-[10px] p-4 md:p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-[20px] md:text-[23px] font-semibold">
            Cart ({cart.items.length} items)
          </h1>
          {cart.items.length > 0 && (
            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-700 font-medium cursor-pointer text-sm md:text-base"
            >
              Clear Cart
            </button>
          )}
        </div>

        {cart.items.length === 0 ? (
          <div className="text-center py-8">
            <p className="text-gray-500 text-lg">
              {error && <div className="text-red-500 mb-4">{error}</div>}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {cart.items.map((item, index) => {
              const product = getProductInfo(item.productId);
              return (
                <div
                  key={item._id || index}
                  className="bg-white rounded-lg p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-gray-300 rounded flex items-center justify-center overflow-hidden">
                      {product && product.image ? (
                        <img
                          src={product.image}
                          alt={product.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-gray-500 text-sm">IMG</span>
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-sm md:text-base">
                        {product ? product.title : `Product ${item.productId}`}
                      </h3>
                      <p className="text-gray-600 text-sm md:text-base">
                        ${product ? product.price : "0.00"}
                      </p>
                      <p className="text-xs md:text-sm text-gray-500">
                        {product ? product.Cat : "Unknown Category"}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-medium text-sm md:text-base">Qty: {item.quantity}</span>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-red-500 hover:text-red-700 font-medium cursor-pointer text-sm md:text-base"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="w-full lg:w-[360px] bg-gray-200 flex flex-col gap-6 h-fit py-6 items-center justify-center px-4 md:px-[20px] rounded-[20px]">
        <h1 className="w-full font-semibold text-[20px] md:text-[24px]">Summary</h1>
        <div className="w-full space-y-2">
          <p className="flex justify-between w-full text-sm md:text-base">
            Subtotal
            <span>${calculateTotal().toFixed(2)}</span>
          </p>
          <p className="flex justify-between w-full text-xs md:text-sm text-gray-600">
            Items
            <span>{cart.items.length}</span>
          </p>
          <div className="border-t pt-2">
            <p className="flex justify-between w-full font-semibold text-base md:text-lg">
              Total
              <span>${calculateTotal().toFixed(2)}</span>
            </p>
          </div>
        </div>
        <button
          className={`duration-[0.6s] w-full md:w-[300px] h-[40px] rounded-[40px] text-white cursor-pointer font-semibold text-[16px] md:text-[18px] ${
            cart.items.length > 0
              ? "bg-[#5433EB] hover:bg-[#4529d4] hover:text-xl"
              : "bg-gray-400 cursor-not-allowed"
          }`}
          disabled={cart.items.length === 0}
          onClick={() => setShowCheckout(true)} 
        >
          {cart.items.length > 0 ? "Checkout" : "Cart Empty"}
        </button>
      </div>

      <CheckoutModal
        isOpen={showCheckout}
        onClose={() => setShowCheckout(false)}
        cartItems={cart.items}
        total={calculateTotal()}
        onOrderSuccess={() => {
          setShowCheckout(false);
          fetchCart(); 
        }}
      />
    </div>
  );
};

export default Cart;