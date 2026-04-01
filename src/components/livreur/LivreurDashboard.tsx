import { Link } from "react-router-dom";
import { Truck, PackageCheck } from "lucide-react";

export default function LivreurDashboard() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">
        Livreur Dashboard
      </h1>

      <div className="grid md:grid-cols-2 gap-6">

        <Link
          to="/livreur/orders"
          className="bg-blue-500 text-white p-6 rounded-xl shadow hover:scale-105 transition"
        >
          <Truck size={28} />
          <h2 className="text-xl mt-4 font-semibold">
            Commandes à livrer
          </h2>
        </Link>

        <Link
          to="/livreur/history"
          className="bg-green-500 text-white p-6 rounded-xl shadow hover:scale-105 transition"
        >
          <PackageCheck size={28} />
          <h2 className="text-xl mt-4 font-semibold">
            Historique livraisons
          </h2>
        </Link>

      </div>
    </div>
  );
}