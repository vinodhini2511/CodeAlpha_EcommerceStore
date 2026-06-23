import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);

  const loadData = async () => {
    try {
      const productRes = await axios.get(
        "http://localhost:5002/api/products"
      );
      setProducts(productRes.data);

      const cartRes = await axios.get(
        "http://localhost:5002/api/cart"
      );
      setCartItems(cartRes.data);

      const orderRes = await axios.get(
        "http://localhost:5002/api/orders"
      );
      setOrders(orderRes.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const addToCart = async (product) => {
    try {
      await axios.post("http://localhost:5002/api/cart", {
        userEmail: "vino@gmail.com",
        productId: product._id,
        quantity: 1,
      });

      alert("Added To Cart");
      loadData();
    } catch (err) {
      console.log(err);
      alert("Error Adding To Cart");
    }
  };

  const removeFromCart = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5002/api/cart/${id}`
      );

      alert("Item Removed");
      loadData();
    } catch (err) {
      console.log(err);
    }
  };

  const placeOrder = async () => {
    try {
      await axios.post("http://localhost:5002/api/orders", {
        userEmail: "vino@gmail.com",
        totalAmount: cartItems.length * 50000,
      });

      alert("Order Placed Successfully");
      loadData();
    } catch (err) {
      console.log(err);
      alert("Order Failed");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>E-Commerce App</h1>

      <hr />

      <h2>Products</h2>

      {products.map((product) => (
        <div
          key={product._id}
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            marginBottom: "10px",
            borderRadius: "10px",
          }}
        >
          <h3>{product.name}</h3>
          <p>Price: ₹{product.price}</p>
          <p>{product.description}</p>

          <button onClick={() => addToCart(product)}>
            Add To Cart
          </button>
        </div>
      ))}

      <hr />

      <h2>Cart Items</h2>

      {cartItems.length === 0 ? (
        <p>No Cart Items</p>
      ) : (
        cartItems.map((item) => (
          <div
            key={item._id}
            style={{
              border: "1px solid green",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "10px",
            }}
          >
            <p>User: {item.userEmail}</p>
            <p>Product ID: {item.productId}</p>
            <p>Quantity: {item.quantity}</p>

            <button
              onClick={() => removeFromCart(item._id)}
            >
              Remove
            </button>
          </div>
        ))
      )}

      <button
        onClick={placeOrder}
        style={{
          padding: "10px 20px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          marginTop: "10px",
        }}
      >
        Place Order
      </button>

      <hr />

      <h2>My Orders</h2>

      {orders.length === 0 ? (
        <p>No Orders Yet</p>
      ) : (
        orders.map((order) => (
          <div
            key={order._id}
            style={{
              border: "1px solid blue",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "10px",
            }}
          >
            <p>User: {order.userEmail}</p>
            <p>Total Amount: ₹{order.totalAmount}</p>
            <p>Status: {order.status}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;