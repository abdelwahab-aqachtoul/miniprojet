
// import { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../api/Axios";
// import { CartContext } from "../../context/CartContext";
// import toast from "react-hot-toast";

// export default function Products() {

//   const [products, setProducts] = useState<any[]>([]);
//   const [search, setSearch] = useState("");

//   const { addToCart } = useContext(CartContext);
//   const navigate = useNavigate();

//   const imageUrl = "http://localhost:8000/products/";

//   useEffect(() => {
//     API.get("/products")
//       .then(res => setProducts(res.data))
//       .catch(err => console.log(err));
//   }, []);

//   const handleSearch = (e:any) => {

//     const value = e.target.value;
//     setSearch(value);

//     API.get("/products/search?search=" + value)
//       .then(res => setProducts(res.data))
//       .catch(err => console.log(err));

//   };

//   return (
//     <div style={{ padding: "40px", background: "#f5f5f5", minHeight: "100vh" }}>

//       {/* TITLE */}
//       <h1 style={{
//         fontSize: "32px",
//         fontWeight: "bold",
//         marginBottom: "20px"
//       }}>
//         🌾 Agricultural Products
//       </h1>

//       {/* SEARCH BAR */}
//       <input
//         type="text"
//         placeholder="🔍 Search agricultural products..."
//         value={search}
//         onChange={handleSearch}
//         style={{
//           width: "100%",
//           padding: "12px",
//           borderRadius: "8px",
//           border: "1px solid #ccc",
//           marginBottom: "30px",
//           fontSize: "16px"
//         }}
//       />

//       {/* PRODUCTS GRID */}
//       <div style={{
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
//         gap: "25px"
//       }}>

//         {products.map((product:any) => (

//           <div
//             key={product.id}
//             onClick={() => navigate(`/products/${product.id}`)}
//             style={{
//               background: "white",
//               borderRadius: "10px",
//               padding: "15px",
//               boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//               transition: "0.3s",
//               cursor: "pointer"
//             }}
//             onMouseEnter={(e:any)=> e.currentTarget.style.transform="scale(1.05)"}
//             onMouseLeave={(e:any)=> e.currentTarget.style.transform="scale(1)"}
//           >

//             {/* IMAGE */}
//             {product.image && (
//               <img
//                 src={imageUrl + product.image}
//                 alt={product.name}
//                 style={{
//                   width: "100%",
//                   height: "180px",
//                   objectFit: "cover",
//                   borderRadius: "8px"
//                 }}
//               />
//             )}

//             {/* NAME */}
//             <h3 style={{
//               fontSize: "18px",
//               marginTop: "10px",
//               fontWeight: "bold"
//             }}>
//               {product.name}
//             </h3>

//             {/* DESCRIPTION */}
//             <p style={{
//               fontSize: "14px",
//               color: "#666",
//               marginTop: "5px"
//             }}>
//               {product.description}
//             </p>

//             {/* PRICE */}
//             <p style={{
//               fontSize: "18px",
//               fontWeight: "bold",
//               marginTop: "10px",
//               color: "#2c7a7b"
//             }}>
//               {product.price} DH
//             </p>

//             {/* BUTTON */}
//             <button
//               onClick={(e)=>{
//                 e.stopPropagation();
//                 addToCart(product);
//                 toast.success(`${product.name} added to cart 🛒`);
//               }}
//               style={{
//                 marginTop: "10px",
//                 width: "100%",
//                 background: "#38a169",
//                 color: "white",
//                 border: "none",
//                 padding: "10px",
//                 borderRadius: "6px",
//                 cursor: "pointer",
//                 fontWeight: "bold"
//               }}
//             >
//               Add to Cart
//             </button>

//           </div>

//         ))}

//       </div>

//     </div>
//   );
// // }
// import { useEffect, useState, useContext } from "react";
// import { useNavigate } from "react-router-dom";
// import API from "../../api/Axios";
// import { CartContext } from "../../context/CartContext";
// import { FaWhatsapp } from "react-icons/fa";
// import { MdEmail } from "react-icons/md";
// import toast from "react-hot-toast";

// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import {
//   Card,
//   CardContent,
//   CardFooter,
//   CardHeader,
// } from "@/components/ui/card";
// import { Skeleton } from "@/components/ui/skeleton";
// import { ShoppingCart, Search, Leaf, SlidersHorizontal } from "lucide-react";

// export default function Products() {
//   const [products, setProducts] = useState<any[]>([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   const { addToCart } = useContext(CartContext);
//   const navigate = useNavigate();

//   const imageUrl = "http://localhost:8000/products/";

//   useEffect(() => {
//     setLoading(true);
//     API.get("/products")
//       .then((res) => setProducts(res.data))
//       .catch((err) => console.log(err))
//       .finally(() => setLoading(false));
//   }, []);

//   const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setSearch(value);
//     API.get("/products/search?search=" + value)
//       .then((res) => setProducts(res.data))
//       .catch((err) => console.log(err));
//   };

//   return (
//     <div className="min-h-screen bg-[#f7f5f0]">

//       {/* ── HERO HEADER ── */}
//       <div className="bg-gradient-to-br from-[#1a3c2e] via-[#2d5a40] to-[#1a3c2e] text-white px-8 py-14">
//         <div className="max-w-6xl mx-auto">

//           {/* Eyebrow */}
//           <div className="flex items-center gap-2 mb-4">
//             <Leaf className="h-5 w-5 text-[#7eca9c]" />
//             <span className="text-[#7eca9c] text-sm font-semibold tracking-widest uppercase">
//               Fresh from the Field
//             </span>
//           </div>

//           {/* Title */}
//           <h1 className="text-5xl font-extrabold tracking-tight mb-3 leading-tight">
//             Agricultural Products
//           </h1>
//           <p className="text-[#a8c4b0] text-lg max-w-xl mb-8">
//             Discover premium quality crops, seeds, and harvest goods sourced
//             directly from trusted local farmers.
//           </p>

//           {/* Search */}
//           <div className="relative max-w-lg">
//             <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a8c4b0]" />
//             <Input
//               type="text"
//               placeholder="Search products…"
//               value={search}
//               onChange={handleSearch}
//               className="pl-11 pr-4 py-5 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-[#a8c4b0] focus-visible:ring-[#7eca9c] focus-visible:border-[#7eca9c] text-base backdrop-blur"
//             />
//           </div>
//         </div>
//       </div>

//       {/* ── TOOLBAR ── */}
//       <div className="max-w-6xl mx-auto px-8 py-5 flex items-center justify-between">
//         <p className="text-sm text-muted-foreground">
//           {loading ? "Loading…" : `${products.length} products found`}
//         </p>
//         <Button variant="outline" size="sm" className="gap-2 text-sm">
//           <SlidersHorizontal className="h-4 w-4" />
//           Filters
//         </Button>
//       </div>

//       {/* ── GRID ── */}
//       <div className="max-w-6xl mx-auto px-8 pb-16">
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

//           {/* Loading Skeletons */}
//           {loading &&
//             Array.from({ length: 8 }).map((_, i) => (
//               <Card key={i} className="overflow-hidden border-0 shadow-sm">
//                 <Skeleton className="h-48 w-full rounded-none" />
//                 <CardContent className="pt-4 space-y-2">
//                   <Skeleton className="h-5 w-3/4" />
//                   <Skeleton className="h-4 w-full" />
//                   <Skeleton className="h-4 w-2/3" />
//                 </CardContent>
//                 <CardFooter>
//                   <Skeleton className="h-10 w-full" />
//                 </CardFooter>
//               </Card>
//             ))}

//           {/* Product Cards */}
//           {!loading &&
//             products.map((product: any) => (
//               <Card
//                 key={product.id}
//                 onClick={() => navigate(`/products/${product.id}`)}
//                 className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-white rounded-2xl flex flex-col"
//               >
//                 {/* Image */}
//                 <div className="relative h-48 overflow-hidden bg-[#eef4ee]">
//                   {product.image ? (
//                     <img
//                       src={imageUrl + product.image}
//                       alt={product.name}
//                       className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                     />
//                   ) : (
//                     <div className="w-full h-full flex items-center justify-center">
//                       <Leaf className="h-12 w-12 text-[#7eca9c] opacity-40" />
//                     </div>
//                   )}

//                   {/* Organic badge */}
//                   <Badge className="absolute top-3 left-3 bg-[#1a3c2e]/80 text-white border-0 text-xs backdrop-blur-sm">
//                     🌿 Organic
//                   </Badge>
//                 </div>

//                 <CardHeader className="pb-1 pt-4 px-4">
//                   <h3 className="font-bold text-[#1a3c2e] text-base leading-snug line-clamp-1 group-hover:text-[#2d5a40] transition-colors">
//                     {product.name}
//                   </h3>
//                 </CardHeader>

//                 <CardContent className="px-4 pb-3 flex-1">
//                   <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
//                     {product.description}
//                   </p>
//                   <p className="mt-3 text-xl font-extrabold text-[#2d5a40]">
//                     {product.price}{" "}
//                     <span className="text-sm font-medium text-muted-foreground">
//                       DH
//                     </span>
//                   </p>
//                 </CardContent>

//                 <CardFooter className="px-4 pb-4 pt-0">
//                   <Button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       addToCart(product);
//                       toast.success(`${product.name} added to cart 🛒`);
//                     }}
//                     className="w-full bg-[#2d5a40] hover:bg-[#1a3c2e] text-white font-semibold rounded-xl transition-all duration-200 gap-2 group/btn"
//                   >
//                     <ShoppingCart className="h-4 w-4 transition-transform group-hover/btn:scale-110" />
//                     Add to Cart
//                   </Button>
//                 </CardFooter>
//               </Card>
//             ))}

//           {/* Empty state */}
//           {!loading && products.length === 0 && (
//             <div className="col-span-full flex flex-col items-center justify-center py-24 text-center text-muted-foreground">
//               <Leaf className="h-14 w-14 text-[#7eca9c] mb-4 opacity-50" />
//               <p className="text-lg font-semibold text-[#1a3c2e]">
//                 No products found
//               </p>
//               <p className="text-sm mt-1">
//                 Try adjusting your search or browse all categories.
//               </p>
//             </div>
//           )}
//           {/* Floating WhatsApp */}
//         <a
//          href="https://wa.me/212536694621"
//          target="_blank"
//          rel="noopener noreferrer"
//          className="fixed bottom-6 right-6 z-50"
//         >
//        <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce">

//         <FaWhatsapp className="text-white w-7 h-7" />
//        {/* Pulse effect */}
//          <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-40 animate-ping"></span>

//   </div>
// </a>
// {/* Floating Gmail */}
// <a
//   href="mailto:ykoulalia@gmail.com"
//   className="fixed bottom-24 right-6 z-50"
// >
//   <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-red-500 shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce">

//     <MdEmail className="text-white w-7 h-7" />

//     {/* Pulse effect */}
//     <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-40 animate-ping"></span>

//   </div>
// </a>
//         </div>
//       </div>
//     </div>
//   );
// }
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../api/Axios";
import { CartContext } from "../../context/CartContext";
import { FaWhatsapp } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import toast from "react-hot-toast";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ShoppingCart, Search, Leaf, SlidersHorizontal } from "lucide-react";

export default function Products() {
  const [products, setProducts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  const imageUrl = "http://localhost:8000/products/";

  useEffect(() => {
    setLoading(true);
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearch(value);
    API.get("/products/search?search=" + value)
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen bg-[#f7f5f0]">

      {/* ── HERO HEADER ── */}
      <div className="bg-gradient-to-br from-[#1a3c2e] via-[#2d5a40] to-[#1a3c2e] text-white px-8 py-14">
        <div className="max-w-6xl mx-auto">

          {/* Eyebrow */}
          <div className="flex items-center gap-2 mb-4">
            <Leaf className="h-5 w-5 text-[#7eca9c]" />
            <span className="text-[#7eca9c] text-sm font-semibold tracking-widest uppercase">
              Frais du champ
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl font-extrabold tracking-tight mb-3 leading-tight">
            Produits agricoles
          </h1>
          <p className="text-[#a8c4b0] text-lg max-w-xl mb-8">
            Découvrez des récoltes, graines et produits de haute qualité provenant directement de producteurs locaux de confiance.
          </p>

          {/* Search */}
          <div className="relative max-w-lg">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a8c4b0]" />
            <Input
              type="text"
              placeholder="Rechercher des produits…"
              value={search}
              onChange={handleSearch}
              className="pl-11 pr-4 py-5 rounded-xl bg-white/10 border-white/20 text-white placeholder:text-[#a8c4b0] focus-visible:ring-[#7eca9c] focus-visible:border-[#7eca9c] text-base backdrop-blur"
            />
          </div>
        </div>
      </div>

      {/* ── TOOLBAR ── */}
      <div className="max-w-6xl mx-auto px-8 py-5 flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          {loading ? "Chargement…" : `${products.length} produits trouvés`}
        </p>
        <Button variant="outline" size="sm" className="gap-2 text-sm">
          <SlidersHorizontal className="h-4 w-4" />
          Filtres
        </Button>
      </div>

      {/* ── GRID ── */}
      <div className="max-w-6xl mx-auto px-8 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

          {/* Loading Skeletons */}
          {loading &&
            Array.from({ length: 8 }).map((_, i) => (
              <Card key={i} className="overflow-hidden border-0 shadow-sm">
                <Skeleton className="h-48 w-full rounded-none" />
                <CardContent className="pt-4 space-y-2">
                  <Skeleton className="h-5 w-3/4" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
                <CardFooter>
                  <Skeleton className="h-10 w-full" />
                </CardFooter>
              </Card>
            ))}

          {/* Product Cards */}
          {!loading &&
            products.map((product: any) => (
              <Card
                key={product.id}
                onClick={() => navigate(`/products/${product.id}`)}
                className="group overflow-hidden border-0 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer bg-white rounded-2xl flex flex-col"
              >
                {/* Image */}
                <div className="relative h-48 overflow-hidden bg-[#eef4ee]">
                  {product.image ? (
                    <img
                      src={imageUrl + product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Leaf className="h-12 w-12 text-[#7eca9c] opacity-40" />
                    </div>
                  )}

               
                </div>

                <CardHeader className="pb-1 pt-4 px-4">
                  <h3 className="font-bold text-[#1a3c2e] text-base leading-snug line-clamp-1 group-hover:text-[#2d5a40] transition-colors">
                    {product.name}
                  </h3>
                </CardHeader>

                <CardContent className="px-4 pb-3 flex-1">
                  <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>
                  <p className="mt-3 text-xl font-extrabold text-[#2d5a40]">
                    {product.price}{" "}
                    <span className="text-sm font-medium text-muted-foreground">
                      DH
                    </span>
                  </p>
                </CardContent>

                <CardFooter className="px-4 pb-4 pt-0">
                  <Button
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart(product);
                      toast.success(`${product.name} ajouté au panier 🛒`);
                    }}
                    className="w-full bg-[#2d5a40] hover:bg-[#1a3c2e] text-white font-semibold rounded-xl transition-all duration-200 gap-2 group/btn"
                  >
                    <ShoppingCart className="h-4 w-4 transition-transform group-hover/btn:scale-110" />
                    Ajouter au panier
                  </Button>
                </CardFooter>
              </Card>
            ))}

          {/* Empty state */}
          {!loading && products.length === 0 && (
            <div className="col-span-full flex flex-col items-center justify-center py-24 text-center text-muted-foreground">
              <Leaf className="h-14 w-14 text-[#7eca9c] mb-4 opacity-50" />
              <p className="text-lg font-semibold text-[#1a3c2e]">
                Aucun produit trouvé
              </p>
              <p className="text-sm mt-1">
                Essayez d’ajuster votre recherche ou parcourez toutes les catégories.
              </p>
            </div>
          )}

          {/* Floating WhatsApp */}
          <a
            href="https://wa.me/212536694621"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50"
          >
            <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-green-500 shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce">
              <FaWhatsapp className="text-white w-7 h-7" />
              <span className="absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-40 animate-ping"></span>
            </div>
          </a>

          {/* Floating Gmail */}
          <a
            href="mailto:ykoulalia@gmail.com"
            className="fixed bottom-24 right-6 z-50"
          >
            <div className="relative flex items-center justify-center w-14 h-14 rounded-full bg-red-500 shadow-lg hover:scale-110 transition-transform duration-300 animate-bounce">
              <MdEmail className="text-white w-7 h-7" />
              <span className="absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-40 animate-ping"></span>
            </div>
          </a>

        </div>
      </div>
    </div>
  );
}