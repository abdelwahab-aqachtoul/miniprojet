// import { useEffect, useState } from "react";
// import axios from "axios";

// export default function LivreurOrders() {
//   const [orders, setOrders] = useState([]);

//   useEffect(() => {
//     const token = localStorage.getItem("token");

//     axios.get("http://localhost:8000/api/livreur/orders", {
//       headers: { Authorization: `Bearer ${token}` }
//     })
//     .then(res => setOrders(res.data))
//     .catch(err => console.log(err));
//   }, []);

//   const updateStatus = (id: number, status: string) => {
//     const token = localStorage.getItem("token");

//     axios.put(`http://localhost:8000/api/livreur/orders/${id}`, 
//       { status },
//       { headers: { Authorization: `Bearer ${token}` } }
//     ).then(() => {
//       alert("Updated ✅");
//     });
//   };

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">🚚 Orders</h2>

//       {orders.map((order: any) => (
//         <div key={order.id} className="bg-white p-4 mb-4 shadow rounded">
          
//           <p><b>Client:</b> {order.name}</p>
//           <p><b>Phone:</b> {order.phone}</p>
//           <p><b>Address:</b> {order.address}</p>

//           <button
//             onClick={() => updateStatus(order.id, "confirmed")}
//             className="bg-blue-500 text-white px-3 py-1 mr-2 rounded"
//           >
//             Confirm
//           </button>

//           <button
//             onClick={() => updateStatus(order.id, "delivered")}
//             className="bg-green-600 text-white px-3 py-1 rounded"
//           >
//             Delivered
//           </button>

//         </div>
//       ))}
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import axios from "axios";

export default function LivreurOrders() {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios.get("http://localhost:8000/api/livreur/orders", {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => setOrders(res.data))
    .catch(err => console.log(err));
  }, []);

  const updateStatus = (id: number, status: string) => {
    const token = localStorage.getItem("token");

    axios.put(`http://localhost:8000/api/livreur/orders/${id}`, 
      { status },
      { headers: { Authorization: `Bearer ${token}` } }
    ).then(() => {
      alert("Updated ✅");
      // Refresh orders after update
      setOrders(prev => prev.map(order => 
        order.id === id ? { ...order, status } : order
      ));
    }).catch(err => console.log(err));
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">🚚 Orders</h2>

      {orders.map((order: any) => (
        <div key={order.id} className="bg-white p-4 mb-4 shadow rounded">
          
          <p><b>Client:</b> {order.name}</p>
          <p><b>Phone:</b> {order.phone}</p>
          <p><b>Address:</b> {order.address}</p>

          <div className="mt-2">
            <button
              onClick={() => updateStatus(order.id, "confirmed")}
              className="bg-blue-500 text-white px-3 py-1 mr-2 rounded"
            >
              Confirm
            </button>

            <button
              onClick={() => updateStatus(order.id, "delivered")}
              className="bg-green-600 text-white px-3 py-1 rounded"
            >
              Delivered
            </button>
          </div>

        </div>
      ))}
    </div>
  );
}
