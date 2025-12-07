// import { useEffect, useState } from "react";
// import api from "../api/axiosClient";

// export default function Cart() {
//   const [cart, setCart] = useState(null);

//   const loadCart = () => {
//     api.get("/cart").then((res) => setCart(res.data));
//   };

//   useEffect(() => {
//     loadCart();
//   }, []);

//   const placeOrder = async () => {
//     await api.post("/orders", {
//       orderType: "delivery",
//       deliveryAddress: {
//         street: "MG Road",
//         city: "Delhi",
//         pincode: "110001",
//       },
//       paymentMethod: "COD",
//     });

//     alert("Order placed!");
//     window.location.href = "/orders";
//   };

//   if (!cart) return "Loading...";

//   return (
//     <div>
//       <h2>Your Cart</h2>
//       {cart.items.map((it) => (
//         <div key={it.itemId}>
//           {it.name} — {it.quantity} x ₹{it.price}
//         </div>
//       ))}
//       <h3>Total: ₹{cart.totalAmount}</h3>
//       <button onClick={placeOrder}>Place Order</button>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import api from "../api/axiosClient";

export default function Cart() {
  const [cart, setCart] = useState(null);

  const loadCart = () => {
    api.get("/cart").then((res) => setCart(res.data));
  };

  useEffect(() => {
    loadCart();
  }, []);

  // Increase Quantity
  const increaseQty = async (itemId, qty) => {
    await api.patch(`/cart/item/${itemId}`, { quantity: qty + 1 });
    loadCart();
  };

  // Decrease Quantity
  const decreaseQty = async (itemId, qty) => {
    if (qty <= 1) {
      removeItem(itemId);
      return;
    }
    await api.patch(`/cart/item/${itemId}`, { quantity: qty - 1 });
    loadCart();
  };

  // Remove Single Item
  const removeItem = async (itemId) => {
    await api.patch(`/cart/item/${itemId}`, { quantity: 0 });
    loadCart();
  };

  // Place Order
  const placeOrder = async () => {
    await api.post("/orders", {
      orderType: "delivery",
      deliveryAddress: {
        street: "MG Road",
        city: "Delhi",
        pincode: "110001",
      },
      paymentMethod: "COD",
    });

    alert("Order placed!");
    window.location.href = "/orders";
  };

  if (!cart) return "Loading...";

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Your Cart</h2>

      {cart.items.map((it) => (
        <div
          key={it.itemId}
          style={{
            border: "1px solid #ccc",
            padding: "10px",
            margin: "10px 0",
            borderRadius: "8px",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div>
            <h4>{it.name}</h4>
            <p>
              {it.quantity} x ₹{it.price}
            </p>
          </div>

          {/* Buttons */}
          <div>
            <button
              onClick={() => decreaseQty(it.itemId, it.quantity)}
              style={{ marginRight: "5px" }}
            >
              -
            </button>

            <button
              onClick={() => increaseQty(it.itemId, it.quantity)}
              style={{ marginRight: "5px" }}
            >
              +
            </button>

            <button
              onClick={() => removeItem(it.itemId)}
              style={{ background: "red", color: "white" }}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <h3>Total: ₹{cart.totalAmount}</h3>
      <button
        onClick={placeOrder}
        style={{
          marginTop: "15px",
          padding: "10px 20px",
          background: "black",
          color: "white",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Place Order
      </button>
    </div>
  );
}
