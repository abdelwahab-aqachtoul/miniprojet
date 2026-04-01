import { Link } from "react-router-dom";
import { ShoppingCart, Package, Heart } from "lucide-react";

export default function UserDashboard() {
  return (
    <div className="p-8">

      <h1 className="text-3xl font-bold mb-8">
        Client Dashboard
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <Link
          to="/products"
          className="bg-blue-500 text-white p-6 rounded-xl shadow hover:scale-105 transition"
        >
          <ShoppingCart size={28} />
          <h2 className="text-xl mt-4 font-semibold">
            Browse Products
          </h2>
        </Link>

        <Link
          to="/cart"
          className="bg-green-500 text-white p-6 rounded-xl shadow hover:scale-105 transition"
        >
          <Package size={28} />
          <h2 className="text-xl mt-4 font-semibold">
            My Cart
          </h2>
        </Link>

        <Link
          to="/orders"
          className="bg-purple-500 text-white p-6 rounded-xl shadow hover:scale-105 transition"
        >
          <Heart size={28} />
          <h2 className="text-xl mt-4 font-semibold">
            My Orders
          </h2>
        </Link>

      </div>
    </div>
  );
}