import { useContext, useState } from "react";
import { CartContext } from "../../context/CartContext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  const handleOrder = async () => {
    if (!name || !phone || !address) {
      alert("⚠️ Merci de remplir tous les champs.");
      return;
    }

    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:8000/api/orders",
        {
          cart,
          name,
          phone,
          address,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      localStorage.removeItem("cart");
      alert("✅ Votre commande a été confirmée !");
      navigate("/success");

    } catch (error) {
      console.error(error);
      alert("❌ Une erreur est survenue lors de la commande.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen p-6 flex justify-center items-center">
      <div className="bg-white shadow-xl rounded-2xl p-6 w-full max-w-4xl grid md:grid-cols-2 gap-6">

        {/* 🧍 Formulaire */}
        <div>
          <h2 className="text-2xl font-bold mb-4">🧾 Informations de livraison</h2>

          <input
            type="text"
            placeholder="Nom complet"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-3 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Numéro de téléphone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full border p-3 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="text"
            placeholder="Adresse complète"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full border p-3 rounded mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* 🛒 Récapitulatif */}
        <div>
          <h2 className="text-2xl font-bold mb-4">📦 Résumé de la commande</h2>

          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>
                {item.name} x {item.quantity || 1}
              </span>
              <span>
                {Number(item.price) * (item.quantity || 1)} DH
              </span>
            </div>
          ))}

          <hr className="my-3" />

          <h3 className="text-xl font-bold text-right">
            Total: {total} DH
          </h3>

          <button
            onClick={handleOrder}
            disabled={loading}
            className={`w-full mt-4 py-3 rounded-lg text-white transition ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {loading ? "En cours..." : "Confirmer la commande"}
          </button>
        </div>
      </div>
    </div>
  );
}