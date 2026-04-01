import { useNavigate } from "react-router-dom";

export default function Success() {
  const navigate = useNavigate();

  return (
    <div className="bg-gray-100 min-h-screen flex justify-center items-center">
      
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-md">
        
        {/* Icon */}
        <div className="text-green-500 text-6xl mb-4">
          ✅
        </div>

        {/* Title */}
        <h2 className="text-2xl font-bold mb-2">
          Commande réussie !
        </h2>

        {/* Text */}
        <p className="text-gray-600 mb-6">
          Merci pour votre commande ❤️ <br />
          Nous allons la traiter rapidement.
        </p>

        {/* Button */}
        <button
          onClick={() => navigate("/products")}
          className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
        >
          Continuer vos achats
        </button>
      </div>

    </div>
  );
}