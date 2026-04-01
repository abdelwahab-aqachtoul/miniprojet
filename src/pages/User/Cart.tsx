// // import { useContext } from "react";
// // import { CartContext } from "../../context/CartContext";
// // import { useNavigate } from "react-router-dom";

// // export default function Cart() {
// //   const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
// //   const navigate = useNavigate();

// //   const total = cart.reduce(
// //     (sum, item) => sum + Number(item.price) * (item.quantity || 1),
// //     0
// //   );

// //   return (
// //     <div className="bg-gray-100 min-h-screen p-6">
      
// //       <h2 className="text-3xl font-bold text-center mb-8">
// //         🛒 My Cart
// //       </h2>

// //       {cart.length === 0 ? (
// //         <p className="text-center text-gray-500">
// //           Your cart is empty 😢
// //         </p>
// //       ) : (
// //         <div className="max-w-4xl mx-auto">

// //           {/* Items */}
// //           {cart.map((item) => (
// //             <div
// //               key={item.id}
// //               className="bg-white rounded-xl shadow-md p-4 mb-4 flex justify-between items-center"
// //             >
              
// //               {/* Info */}
// //               <div>
// //                 <h3 className="font-semibold text-lg">
// //                   {item.name}
// //                 </h3>
// //                 <p className="text-gray-500">
// //                   {item.price} DH
// //                 </p>

// //                 {/* Quantity */}
// //                 <div className="flex items-center gap-3 mt-2">
                  
// //                   <button
// //                     onClick={() =>
// //                       updateQuantity(item.id, (item.quantity || 1) - 1)
// //                     }
// //                     disabled={(item.quantity || 1) <= 1}
// //                     className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
// //                   >
// //                     -
// //                   </button>

// //                   <span className="font-semibold">
// //                     {item.quantity || 1}
// //                   </span>

// //                   <button
// //                     onClick={() =>
// //                       updateQuantity(item.id, (item.quantity || 1) + 1)
// //                     }
// //                     className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
// //                   >
// //                     +
// //                   </button>
// //                 </div>
// //               </div>

// //               {/* Actions */}
// //               <div className="text-right">
// //                 <p className="font-bold mb-2">
// //                   {Number(item.price) * (item.quantity || 1)} DH
// //                 </p>

// //                 <button
// //                   onClick={() => removeFromCart(item.id)}
// //                   className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
// //                 >
// //                   Remove
// //                 </button>
// //               </div>
// //             </div>
// //           ))}

// //           {/* Total */}
// //           <div className="bg-white p-4 rounded-xl shadow-md mt-6 text-right">
// //             <h3 className="text-xl font-bold">
// //               Total: {total} DH
// //             </h3>

// //             <button
// //               onClick={() => navigate("/checkout")}
// //               className="mt-4 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
// //             >
// //               Commander
// //             </button>
// //           </div>

// //         </div>
// //       )}
// //     </div>
// //   );
// // }
// import { useContext } from "react";
// import { CartContext } from "../../context/CartContext";
// import { useNavigate } from "react-router-dom";

// export default function Cart() {
//   const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
//   const navigate = useNavigate();

//   const total = cart.reduce(
//     (sum, item) => sum + Number(item.price) * (item.quantity || 1),
//     0
//   );

//   return (
//     <div className="bg-gray-100 min-h-screen p-6">
//       <h2 className="text-3xl font-bold text-center mb-8">🛒 Mon Panier</h2>

//       {cart.length === 0 ? (
//         <p className="text-center text-gray-500">
//           Votre panier est vide 😢
//         </p>
//       ) : (
//         <div className="max-w-4xl mx-auto">
//           {/* Items */}
//           {cart.map((item) => (
//             <div
//               key={item.id}
//               className="bg-white rounded-xl shadow-md p-4 mb-4 flex justify-between items-center"
//             >
//               {/* Info */}
//               <div>
//                 <h3 className="font-semibold text-lg">{item.name}</h3>
//                 <p className="text-gray-500">{item.price} DH</p>

//                 {/* Quantity */}
//                 <div className="flex items-center gap-3 mt-2">
//                   <button
//                     onClick={() =>
//                       updateQuantity(item.id, (item.quantity || 1) - 1)
//                     }
//                     disabled={(item.quantity || 1) <= 1}
//                     className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
//                   >
//                     −
//                   </button>

//                   <span className="font-semibold">{item.quantity || 1}</span>

//                   <button
//                     onClick={() =>
//                       updateQuantity(item.id, (item.quantity || 1) + 1)
//                     }
//                     className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300"
//                   >
//                     +
//                   </button>
//                 </div>
//               </div>

//               {/* Actions */}
//               <div className="text-right">
//                 <p className="font-bold mb-2">
//                   {Number(item.price) * (item.quantity || 1)} DH
//                 </p>
//                 <button
//                   onClick={() => removeFromCart(item.id)}
//                   className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
//                 >
//                   Supprimer
//                 </button>
//               </div>
//             </div>
//           ))}

//           {/* Total */}
//           <div className="bg-white p-4 rounded-xl shadow-md mt-6 text-right">
//             <h3 className="text-xl font-bold">Total : {total} DH</h3>
//             <button
//               onClick={() => navigate("/checkout")}
//               className="mt-4 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
//             >
//               Passer la commande
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ShoppingCart, Trash2 } from "lucide-react";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useContext(CartContext);
  const navigate = useNavigate();

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  return (
    <div className="min-h-screen p-6 md:p-10" style={{ backgroundColor: "#D6D3CE" }}>

      <h2 className="text-4xl font-bold text-center mb-8 flex items-center justify-center gap-3" style={{ color: "#14532d" }}>
        <ShoppingCart className="w-8 h-8" />
        Mon Panier
      </h2>

      {cart.length === 0 ? (
        <p className="text-center text-gray-500 text-lg mt-20">
          Votre panier est vide 😢
        </p>
      ) : (
        <div className="max-w-3xl mx-auto space-y-4">

          {/* Items */}
          {cart.map((item) => (
            <Card key={item.id} className="border-0 shadow-md bg-white/80 backdrop-blur-sm">
              <CardContent className="flex justify-between items-center p-5 gap-4">

                {/* Info */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg" style={{ color: "#14532d" }}>{item.name}</h3>
                  <p className="text-gray-500 text-sm mt-0.5">{item.price} DH / unité</p>

                  {/* Quantity */}
                  <div className="flex items-center gap-3 mt-3">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.id, (item.quantity || 1) - 1)}
                      disabled={(item.quantity || 1) <= 1}
                      className="h-8 w-8 p-0 font-bold border-gray-300"
                    >
                      −
                    </Button>

                    <span className="font-semibold text-base w-5 text-center">{item.quantity || 1}</span>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => updateQuantity(item.id, (item.quantity || 1) + 1)}
                      className="h-8 w-8 p-0 font-bold border-gray-300"
                    >
                      +
                    </Button>
                  </div>
                </div>

                {/* Actions */}
                <div className="text-right flex flex-col items-end gap-3">
                  <p className="font-bold text-lg" style={{ color: "#14532d" }}>
                    {Number(item.price) * (item.quantity || 1)} DH
                  </p>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => removeFromCart(item.id)}
                    className="flex items-center gap-1"
                  >
                    <Trash2 className="w-4 h-4" />
                    Supprimer
                  </Button>
                </div>

              </CardContent>
            </Card>
          ))}

          {/* Total */}
          <Card className="border-0 shadow-md bg-white/80 backdrop-blur-sm mt-4">
            <CardContent className="p-5">
              <Separator className="mb-4" />
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg text-gray-500">Total</span>
                <span className="text-2xl font-bold" style={{ color: "#14532d" }}>{total} DH</span>
              </div>
              <Button
                onClick={() => navigate("/checkout")}
                className="w-full text-white font-semibold h-12 text-base"
                style={{ backgroundColor: "#14532d" }}
              >
                Passer la commande
              </Button>
            </CardContent>
          </Card>

        </div>
      )}
    </div>
  );
}