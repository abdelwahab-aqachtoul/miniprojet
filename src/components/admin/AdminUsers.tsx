// import { useEffect, useState } from "react";
// import API from "../../api/Axios";

// export default function AdminUsers() {
//   const [users,setUsers] = useState<any[]>([]);

//   useEffect(()=>{
//     API.get("/admin/users").then(res=>setUsers(res.data));
//   },[]);

//   return (
//     <div className="p-6">
//       <h1 className="text-2xl font-bold mb-4">Liste des utilisateurs</h1>
//       <table className="w-full border-collapse">
//         <thead>
//           <tr>
//             <th className="border p-2">ID</th>
//             <th className="border p-2">Name</th>
//             <th className="border p-2">Email</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.map(u => (
//             <tr key={u.id}>
//               <td className="border p-2">{u.id}</td>
//               <td className="border p-2">{u.name}</td>
//               <td className="border p-2">{u.email}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import API from "../../api/Axios";

export default function AdminUsers() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    API.get("/admin/users")
      .then(res => setUsers(res.data))
      .catch(() => setError("Erreur lors du chargement des utilisateurs"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="p-6 text-gray-500">Chargement des utilisateurs...</p>;
  if (error) return <p className="p-6 text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Liste des utilisateurs</h1>
      <div className="overflow-auto max-h-[70vh]">
        <table className="w-full border-collapse text-sm">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              <th className="border p-2">ID</th>
              <th className="border p-2">Nom</th>
              <th className="border p-2">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="hover:bg-gray-50 transition-colors">
                <td className="border p-2">{u.id}</td>
                <td className="border p-2">{u.name}</td>
                <td className="border p-2">{u.email}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}