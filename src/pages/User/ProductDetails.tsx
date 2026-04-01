// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../../api/Axios";

// export default function ProductDetails() {
//   const { id } = useParams();
//   const [product, setProduct] = useState<any>(null);

//   const imageUrl = "http://localhost:8000/products/";

//   useEffect(() => {
//     API.get(`/products/${id}`)
//       .then(res => setProduct(res.data))
//       .catch(err => console.error(err));
//   }, [id]);

//   if (!product) return (
//     <div style={{ textAlign: "center", marginTop: "50px", fontSize: "18px", color: "#555" }}>
//       Loading...
//     </div>
//   );

//   return (
//     <div 
//       style={{
//         maxWidth: "800px",
//         margin: "50px auto",
//         padding: "20px",
//         boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
//         borderRadius: "15px",
//         backgroundColor: "#fff",
//         transition: "transform 0.3s",
//       }}
//     >
//       <div style={{ overflow: "hidden", borderRadius: "15px" }}>
//         <img
//           src={imageUrl + product.image}
//           alt={product.name}
//           style={{
//             width: "100%",
//             height: "400px",
//             objectFit: "cover",
//             transition: "transform 0.3s",
//           }}
//         />
//       </div>

//       <div style={{ padding: "20px" }}>
//         <h1 style={{ fontSize: "32px", fontWeight: "700", color: "#1a202c" }}>
//           {product.name}
//         </h1>

//         <p style={{ fontSize: "16px", margin: "15px 0", color: "#4a5568", lineHeight: "1.6" }}>
//           {product.description || "No description available."}
//         </p>

//         <p style={{ fontSize: "24px", fontWeight: "700", color: "#2c7a7b" }}>
//           {product.price} DH
//         </p>
//       </div>
//     </div>
//   );
// }




// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import API from "../../api/Axios";
// import { Badge } from "@/components/ui/badge";
// import { Button } from "@/components/ui/button";
// import { Separator } from "@/components/ui/separator";
// import { Skeleton } from "@/components/ui/skeleton";
// import { ShoppingCart, Heart, Share2, ArrowLeft, Star, Shield, Truck, RotateCcw } from "lucide-react";

// export default function ProductDetails() {
//   const { id } = useParams();
//   const [product, setProduct] = useState<any>(null);
//   const [loading, setLoading] = useState(true);
//   const [wishlist, setWishlist] = useState(false);
//   const [quantity, setQuantity] = useState(1);
//   const imageUrl = "http://localhost:8000/products/";

//   useEffect(() => {
//     API.get(`/products/${id}`)
//       .then((res) => setProduct(res.data))
//       .catch((err) => console.error(err))
//       .finally(() => setLoading(false));
//   }, [id]);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#f8f6f2] flex items-center justify-center p-6">
//         <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10">
//           <Skeleton className="w-full h-[480px] rounded-3xl" />
//           <div className="space-y-5 pt-4">
//             <Skeleton className="h-6 w-24 rounded-full" />
//             <Skeleton className="h-10 w-3/4 rounded-xl" />
//             <Skeleton className="h-5 w-1/2 rounded-xl" />
//             <Skeleton className="h-24 w-full rounded-xl" />
//             <Skeleton className="h-12 w-full rounded-xl" />
//             <Skeleton className="h-12 w-full rounded-xl" />
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (!product) {
//     return (
//       <div className="min-h-screen bg-[#f8f6f2] flex items-center justify-center">
//         <p className="text-[#8b7355] text-lg font-medium">Product not found.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#f8f6f2]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
//       {/* Top nav bar */}
//       <div className="sticky top-0 z-10 bg-[#f8f6f2]/80 backdrop-blur-md border-b border-[#e8e0d4] px-6 py-4 flex items-center justify-between">
//         <button
//           onClick={() => window.history.back()}
//           className="flex items-center gap-2 text-[#6b5c45] hover:text-[#3d2f1f] transition-colors text-sm font-medium"
//         >
//           <ArrowLeft size={16} />
//           Back
//         </button>
//         <span className="text-[#3d2f1f] font-semibold tracking-tight text-sm uppercase">
//           Product Details
//         </span>
//         <button className="text-[#6b5c45] hover:text-[#3d2f1f] transition-colors">
//           <Share2 size={18} />
//         </button>
//       </div>

//       {/* Main content */}
//       <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-12">
//         {/* Image section */}
//         <div className="relative group">
//           <div className="absolute inset-0 bg-gradient-to-br from-[#d4c4a8] to-[#b8a88a] rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
//           <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl">
//             <img
//               src={imageUrl + product.image}
//               alt={product.name}
//               className="w-full h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
//             />
//             {/* Wishlist button on image */}
//             <button
//               onClick={() => setWishlist(!wishlist)}
//               className="absolute top-4 right-4 p-2.5 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:scale-110 transition-transform"
//             >
//               <Heart
//                 size={18}
//                 className={wishlist ? "fill-rose-500 text-rose-500" : "text-[#8b7355]"}
//               />
//             </button>
//             {/* Stock badge */}
//             <div className="absolute bottom-4 left-4">
//               <Badge className="bg-[#3d2f1f]/80 text-white backdrop-blur-sm border-0 text-xs px-3 py-1 rounded-full">
//                 ✦ In Stock
//               </Badge>
//             </div>
//           </div>
//         </div>

//         {/* Info section */}
//         <div className="flex flex-col justify-center space-y-6">
//           {/* Category / tag */}
//           <Badge
//             variant="outline"
//             className="w-fit border-[#c8b89a] text-[#8b7355] text-xs uppercase tracking-widest px-3 py-1 rounded-full"
//           >
//             {product.category || "Premium Product"}
//           </Badge>

//           {/* Product name */}
//           <h1
//             className="text-4xl font-bold text-[#1f1610] leading-tight tracking-tight"
//             style={{ fontFamily: "'Playfair Display', serif" }}
//           >
//             {product.name}
//           </h1>

//           {/* Rating row */}
//           <div className="flex items-center gap-3">
//             <div className="flex gap-0.5">
//               {[...Array(5)].map((_, i) => (
//                 <Star
//                   key={i}
//                   size={14}
//                   className={i < 4 ? "fill-amber-400 text-amber-400" : "fill-[#e8e0d4] text-[#e8e0d4]"}
//                 />
//               ))}
//             </div>
//             <span className="text-sm text-[#8b7355]">4.0 · 128 reviews</span>
//           </div>

//           {/* Price */}
//           <div className="flex items-end gap-3">
//             <span
//               className="text-5xl font-bold text-[#1f1610]"
//               style={{ fontFamily: "'Playfair Display', serif" }}
//             >
//               {product.price}
//             </span>
//             <span className="text-2xl text-[#8b7355] font-medium mb-1">DH</span>
//           </div>

//           <Separator className="bg-[#e8e0d4]" />

//           {/* Description */}
//           <p className="text-[#6b5c45] text-[15px] leading-relaxed">
//             {product.description || "No description available for this product."}
//           </p>

//           {/* Quantity selector */}
//           <div className="flex items-center gap-4">
//             <span className="text-sm font-medium text-[#3d2f1f]">Quantity</span>
//             <div className="flex items-center border border-[#d4c4a8] rounded-xl overflow-hidden">
//               <button
//                 onClick={() => setQuantity((q) => Math.max(1, q - 1))}
//                 className="px-4 py-2 text-[#6b5c45] hover:bg-[#e8e0d4] transition-colors text-lg font-light"
//               >
//                 −
//               </button>
//               <span className="px-5 py-2 text-[#1f1610] font-semibold text-sm border-x border-[#d4c4a8]">
//                 {quantity}
//               </span>
//               <button
//                 onClick={() => setQuantity((q) => q + 1)}
//                 className="px-4 py-2 text-[#6b5c45] hover:bg-[#e8e0d4] transition-colors text-lg font-light"
//               >
//                 +
//               </button>
//             </div>
//           </div>

//           {/* CTA Buttons */}
//           <div className="flex gap-3 pt-1">
//             <Button
//               className="flex-1 bg-[#3d2f1f] hover:bg-[#1f1610] text-white rounded-2xl h-12 text-sm font-semibold tracking-wide shadow-lg shadow-[#3d2f1f]/20 transition-all duration-200 hover:scale-[1.02]"
//             >
//               <ShoppingCart size={16} className="mr-2" />
//               Add to Cart
//             </Button>
//             <Button
//               variant="outline"
//               onClick={() => setWishlist(!wishlist)}
//               className="px-4 h-12 rounded-2xl border-[#d4c4a8] hover:bg-[#e8e0d4] hover:border-[#c8b89a] transition-all"
//             >
//               <Heart
//                 size={16}
//                 className={wishlist ? "fill-rose-500 text-rose-500" : "text-[#8b7355]"}
//               />
//             </Button>
//           </div>

//           {/* Trust badges */}
//           <div className="grid grid-cols-3 gap-3 pt-2">
//             {[
//               { icon: <Truck size={15} />, label: "Free Delivery" },
//               { icon: <Shield size={15} />, label: "Secure Pay" },
//               { icon: <RotateCcw size={15} />, label: "Easy Returns" },
//             ].map((item, i) => (
//               <div
//                 key={i}
//                 className="flex flex-col items-center gap-1.5 p-3 bg-white rounded-2xl border border-[#e8e0d4] shadow-sm"
//               >
//                 <span className="text-[#8b7355]">{item.icon}</span>
//                 <span className="text-[10px] font-medium text-[#6b5c45] text-center">{item.label}</span>
//               </div>
//             ))}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }


import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import API from "../../api/Axios";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingCart, Heart, Share2, ArrowLeft, Star, Shield, Truck, RotateCcw } from "lucide-react";

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const cart = useContext(CartContext);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [wishlist, setWishlist] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const imageUrl = "http://localhost:8000/products/";

  useEffect(() => {
    API.get(`/products/${id}`)
      .then((res) => setProduct(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#f8f6f2] flex items-center justify-center p-6">
        <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-10">
          <Skeleton className="w-full h-[480px] rounded-3xl" />
          <div className="space-y-5 pt-4">
            <Skeleton className="h-6 w-24 rounded-full" />
            <Skeleton className="h-10 w-3/4 rounded-xl" />
            <Skeleton className="h-5 w-1/2 rounded-xl" />
            <Skeleton className="h-24 w-full rounded-xl" />
            <Skeleton className="h-12 w-full rounded-xl" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#f8f6f2] flex items-center justify-center">
        <p className="text-[#8b7355] text-lg font-medium">Produit introuvable.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f8f6f2]" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Top nav bar */}
      <div className="sticky top-0 z-10 bg-[#f8f6f2]/80 backdrop-blur-md border-b border-[#e8e0d4] px-6 py-4 flex items-center justify-between">
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 text-[#6b5c45] hover:text-[#3d2f1f] transition-colors text-sm font-medium"
        >
          <ArrowLeft size={16} />
          Retour
        </button>
        <span className="text-[#3d2f1f] font-semibold tracking-tight text-sm uppercase">
          Détails du produit
        </span>
        <button className="text-[#6b5c45] hover:text-[#3d2f1f] transition-colors">
          <Share2 size={18} />
        </button>
      </div>

      {/* Main content */}
      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Image section */}
        <div className="relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-[#d4c4a8] to-[#b8a88a] rounded-3xl blur-2xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
          <div className="relative overflow-hidden rounded-3xl bg-white shadow-xl">
            <img
              src={imageUrl + product.image}
              alt={product.name}
              className="w-full h-[460px] object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Wishlist button */}
            <button
              onClick={() => setWishlist(!wishlist)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-white/80 backdrop-blur-sm shadow-md hover:scale-110 transition-transform"
            >
              <Heart
                size={18}
                className={wishlist ? "fill-rose-500 text-rose-500" : "text-[#8b7355]"}
              />
            </button>
            {/* Stock badge */}
            <div className="absolute bottom-4 left-4">
              <Badge className="bg-[#3d2f1f]/80 text-white backdrop-blur-sm border-0 text-xs px-3 py-1 rounded-full">
                ✦ En stock
              </Badge>
            </div>
          </div>
        </div>

        {/* Info section */}
        <div className="flex flex-col justify-center space-y-6">
          {/* Category / tag */}
          <Badge
            variant="outline"
            className="w-fit border-[#c8b89a] text-[#8b7355] text-xs uppercase tracking-widest px-3 py-1 rounded-full"
          >
            {product.category?.name || "Produit Premium"}
          </Badge>

          {/* Product name */}
          <h1
            className="text-4xl font-bold text-[#1f1610] leading-tight tracking-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {product.name}
          </h1>

          {/* Rating row */}
          <div className="flex items-center gap-3">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < 4 ? "fill-amber-400 text-amber-400" : "fill-[#e8e0d4] text-[#e8e0d4]"}
                />
              ))}
            </div>
            <span className="text-sm text-[#8b7355]">4.0 · 128 avis</span>
          </div>

          {/* Price */}
          <div className="flex items-end gap-3">
            <span
              className="text-5xl font-bold text-[#1f1610]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {product.price}
            </span>
            <span className="text-2xl text-[#8b7355] font-medium mb-1">DH</span>
          </div>

          <Separator className="bg-[#e8e0d4]" />

          {/* Description */}
          <p className="text-[#6b5c45] text-[15px] leading-relaxed">
            {product.description || "Aucune description disponible pour ce produit."}
          </p>

          {/* Quantity selector */}
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-[#3d2f1f]">Quantité</span>
            <div className="flex items-center border border-[#d4c4a8] rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-4 py-2 text-[#6b5c45] hover:bg-[#e8e0d4] transition-colors text-lg font-light"
              >
                −
              </button>
              <span className="px-5 py-2 text-[#1f1610] font-semibold text-sm border-x border-[#d4c4a8]">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-4 py-2 text-[#6b5c45] hover:bg-[#e8e0d4] transition-colors text-lg font-light"
              >
                +
              </button>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-3 pt-1">
            <Button
              onClick={() => {
                cart?.addToCart(product, quantity);
                navigate("/cart");
              }}
              className="flex-1 bg-[#3d2f1f] hover:bg-[#1f1610] text-white rounded-2xl h-12 text-sm font-semibold tracking-wide shadow-lg shadow-[#3d2f1f]/20 transition-all duration-200 hover:scale-[1.02]"
            >
              <ShoppingCart size={16} className="mr-2" />
              Ajouter au panier
            </Button>
            <Button
              variant="outline"
              onClick={() => setWishlist(!wishlist)}
              className="px-4 h-12 rounded-2xl border-[#d4c4a8] hover:bg-[#e8e0d4] hover:border-[#c8b89a] transition-all"
            >
              <Heart
                size={16}
                className={wishlist ? "fill-rose-500 text-rose-500" : "text-[#8b7355]"}
              />
            </Button>
          </div>

          {/* Trust badges */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            {[
              { icon: <Truck size={15} />, label: "Livraison gratuite" },
              { icon: <Shield size={15} />, label: "Paiement sécurisé" },
              { icon: <RotateCcw size={15} />, label: "Retours faciles" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-1.5 p-3 bg-white rounded-2xl border border-[#e8e0d4] shadow-sm"
              >
                <span className="text-[#8b7355]">{item.icon}</span>
                <span className="text-[10px] font-medium text-[#6b5c45] text-center">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}