// import { useEffect, useState } from "react";
// import API from "../../api/Axios";

// export default function AdminOrders() {
//   const [orders,setOrders] = useState<any[]>([]);

//   useEffect(()=>{
//     API.get("/admin/orders").then(res=>setOrders(res.data));
//   },[]);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Liste des commandes</h1>
//       <table className="w-full border-collapse">
//         <thead>
//           <tr>
//             <th className="border p-2">ID</th>
//             <th className="border p-2">User</th>
//             <th className="border p-2">Total</th>
//             <th className="border p-2">Status</th>
//           </tr>
//         </thead>
//         <tbody>
//           {orders.map(o => (
//             <tr key={o.id}>
//               <td className="border p-2">{o.id}</td>
//               <td className="border p-2">{o.user?.name}</td>
//               <td className="border p-2">{o.total}</td>
//               <td className="border p-2">{o.status}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../api/Axios";

export default function AdminOrders() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    API.get("/admin/orders")
      .then(res => setOrders(res.data))
      .catch(() => setError("Erreur lors du chargement des commandes"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-6 text-gray-500">Chargement des commandes...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des commandes</h1>
      <div className="overflow-auto max-h-[70vh]">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Utilisateur</th>
              <th className="border p-2">Total</th>
              <th className="border p-2">Statut</th>
            </tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id} className="hover:bg-gray-50 transition-colors">
                <td className="border p-2">{o.id}</td>
                <td className="border p-2">{o.user?.name || "–"}</td>
                <td className="border p-2">{o.total} DH</td>
                <td className={`border p-2 font-semibold ${
                  o.status === "completed" ? "text-green-600" :
                  o.status === "pending" ? "text-yellow-600" :
                  "text-red-600"
                }`}>
                  {o.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}