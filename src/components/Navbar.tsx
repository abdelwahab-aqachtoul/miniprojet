//import { Link, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { CartContext } from "../context/CartContext";
// import { AuthContext } from "../context/AuthContext";

// import { Button } from "@/components/ui/button";
// import { Badge } from "@/components/ui/badge";
// import { Separator } from "@/components/ui/separator";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuItem,
//   DropdownMenuLabel,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { ShoppingCart, Package, LogOut, User, ChevronDown } from "lucide-react";

// export default function Navbar() {
//   const { cart, clearCart } = useContext(CartContext);
//   const auth = useContext(AuthContext);
//   const navigate = useNavigate();

//   if (!auth || auth.user?.role === "admin") return null;

//   const { user, logout } = auth;

//   const totalItems = cart.reduce(
//     (sum: number, item: any) => sum + (item.quantity || 1),
//     0
//   );

//   const handleLogout = () => {
//     logout();
//     clearCart();
//     navigate("/login");
//   };

//   return (
//     <nav className="bg-gradient-to-r from-[#1a3c2e] via-[#2d5a40] to-[#1a3c2e] text-white shadow-lg border-b border-[#2d5a40]/50">
//       <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

//         {/* Logo */}
//         <Link
//           to="/infos"
//           className="flex items-center gap-2 bg-white px-2 py-1 rounded-md hover:opacity-90 transition"
//         >
//           <img src="/images/Logo.png" alt="YassinSolaire Logo" className="h-9 w-auto" />
//           <span className="text-xl font-bold text-[#1a3c2e] tracking-tight">
//             YassinSolaire
//           </span>
//         </Link>

//         {/* Right side */}
//         <div className="flex items-center gap-3">

//           {/* Products */}
//           <Button
//             variant="ghost"
//             className="text-white hover:text-[#a8c4b0] hover:bg-[#2d5a40]/50"
//             asChild
//           >
//             <Link to="/products">
//               <Package className="w-4 h-4 mr-2" />
//               Products
//             </Link>
//           </Button>

//           <Separator orientation="vertical" className="h-6 bg-[#2d5a40]" />

//           {/* Cart */}
//           <Button
//             variant="ghost"
//             className="text-white hover:text-[#a8c4b0] hover:bg-[#2d5a40]/50 relative"
//             asChild
//           >
//             <Link to="/cart">
//               <ShoppingCart className="w-4 h-4 mr-2" />
//               Cart
//               {totalItems > 0 && (
//                 <Badge className="ml-2 bg-[#7eca9c] hover:bg-[#7eca9c] text-[#1a3c2e] text-xs px-1.5 py-0 h-5 min-w-5 flex items-center justify-center">
//                   {totalItems}
//                 </Badge>
//               )}
//             </Link>
//           </Button>

//           <Separator orientation="vertical" className="h-6 bg-[#2d5a40]" />

//           {/* Auth */}
//           {!user ? (
//             <div className="flex items-center gap-2">
//               <Button
//                 variant="ghost"
//                 className="text-white hover:text-[#a8c4b0] hover:bg-[#2d5a40]/50"
//                 asChild
//               >
//                 <Link to="/login">Login</Link>
//               </Button>

//               <Button className="bg-[#7eca9c] hover:bg-[#6bb88b] text-[#1a3c2e]" asChild>
//                 <Link to="/register">Sign Up</Link>
//               </Button>
//             </div>
//           ) : (
//             <DropdownMenu>
//               <DropdownMenuTrigger asChild>
//                 <Button
//                   variant="ghost"
//                   className="text-white hover:text-[#a8c4b0] hover:bg-[#2d5a40]/50 gap-2"
//                 >
//                   <div className="w-7 h-7 rounded-full bg-[#7eca9c] flex items-center justify-center text-xs font-bold text-[#1a3c2e] uppercase">
//                     {user.name?.charAt(0)}
//                   </div>
//                   <span className="text-sm font-medium">{user.name}</span>
//                   <ChevronDown className="w-3 h-3 opacity-60" />
//                 </Button>
//               </DropdownMenuTrigger>

//               <DropdownMenuContent align="end" className="w-44">
//                 <DropdownMenuLabel className="flex items-center gap-2 text-muted-foreground font-normal">
//                   <User className="w-3.5 h-3.5" />
//                   {user.name}
//                 </DropdownMenuLabel>

//                 <DropdownMenuSeparator />

//                 <DropdownMenuItem
//                   onClick={handleLogout}
//                   className="text-red-500 focus:text-red-500 focus:bg-red-50 cursor-pointer gap-2"
//                 >
//                   <LogOut className="w-3.5 h-3.5" />
//                   Logout
//                 </DropdownMenuItem>
//               </DropdownMenuContent>
//             </DropdownMenu>
//           )}

//         </div>
//       </div>
//     </nav>
//   );
// }
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { AuthContext } from "../context/AuthContext";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ShoppingCart, Package, LogOut, User, ChevronDown } from "lucide-react";

export default function Navbar() {
  const { cart, clearCart } = useContext(CartContext);
  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  if (!auth || auth.user?.role === "admin") return null;

  const { user, logout } = auth;

  const totalItems = cart.reduce(
    (sum: number, item: any) => sum + (item.quantity || 1),
    0
  );

  const handleLogout = () => {
    logout();
    clearCart();
    navigate("/login");
  };

  return (
    <nav className="bg-gradient-to-r from-[#1a3c2e] via-[#2d5a40] to-[#1a3c2e] text-white shadow-lg border-b border-[#2d5a40]/50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-3">

        {/* Logo */}
        <Link
          to="/infos"
          className="flex items-center gap-2 bg-white px-2 py-1 rounded-md hover:opacity-90 transition"
        >
          <img src="/images/Logo.png" alt="YassinSolaire Logo" className="h-9 w-auto" />
          <span className="text-xl font-bold text-[#1a3c2e] tracking-tight">
            YassinSolaire
          </span>
        </Link>

        {/* Right side */}
        <div className="flex items-center gap-3">

          {/* Products → Produits */}
          <Button
            variant="ghost"
            className="text-white hover:text-[#a8c4b0] hover:bg-[#2d5a40]/50"
            asChild
          >
            <Link to="/products">
              <Package className="w-4 h-4 mr-2" />
              Produits
            </Link>
          </Button>

          <Separator orientation="vertical" className="h-6 bg-[#2d5a40]" />

          {/* Cart → Panier */}
          <Button
            variant="ghost"
            className="text-white hover:text-[#a8c4b0] hover:bg-[#2d5a40]/50 relative"
            asChild
          >
            <Link to="/cart">
              <ShoppingCart className="w-4 h-4 mr-2" />
              Panier
              {totalItems > 0 && (
                <Badge className="ml-2 bg-[#7eca9c] hover:bg-[#7eca9c] text-[#1a3c2e] text-xs px-1.5 py-0 h-5 min-w-5 flex items-center justify-center">
                  {totalItems}
                </Badge>
              )}
            </Link>
          </Button>

          <Separator orientation="vertical" className="h-6 bg-[#2d5a40]" />

          {/* Auth */}
          {!user ? (
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                className="text-white hover:text-[#a8c4b0] hover:bg-[#2d5a40]/50"
                asChild
              >
                <Link to="/login">Connexion</Link>
              </Button>

              <Button className="bg-[#7eca9c] hover:bg-[#6bb88b] text-[#1a3c2e]" asChild>
                <Link to="/register">Inscription</Link>
              </Button>
            </div>
          ) : (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="text-white hover:text-[#a8c4b0] hover:bg-[#2d5a40]/50 gap-2"
                >
                  <div className="w-7 h-7 rounded-full bg-[#7eca9c] flex items-center justify-center text-xs font-bold text-[#1a3c2e] uppercase">
                    {user.name?.charAt(0)}
                  </div>
                  <span className="text-sm font-medium">{user.name}</span>
                  <ChevronDown className="w-3 h-3 opacity-60" />
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="end" className="w-44">
                <DropdownMenuLabel className="flex items-center gap-2 text-muted-foreground font-normal">
                  <User className="w-3.5 h-3.5" />
                  {user.name}
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onClick={handleLogout}
                  className="text-red-500 focus:text-red-500 focus:bg-red-50 cursor-pointer gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}

        </div>
      </div>
    </nav>
  );
}