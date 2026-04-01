
// import { useEffect, useState } from "react";
// import { Link } from "react-router-dom";
// import API from "../../api/Axios";

// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import { Skeleton } from "@/components/ui/skeleton";
// import {
//   Users,
//   ShoppingCart,
//   Package,
//   TrendingUp,
//   ArrowUpRight,
// } from "lucide-react";

// interface StatCardProps {
//   title: string;
//   value: number | null;
//   icon: React.ReactNode;
//   href: string;
//   badge?: string;
//   color: string;
// }

// function StatCard({ title, value, icon, href, badge, color }: StatCardProps) {
//   const isLoading = value === null;

//   return (
//     <Link to={href} className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl">
//       <Card className="relative overflow-hidden border border-border/60 bg-card transition-all duration-200 hover:shadow-md hover:border-border group-hover:-translate-y-0.5">
//         {/* Subtle color accent bar */}
//         <div className={`absolute inset-x-0 top-0 h-0.5 ${color}`} />

//         <CardHeader className="flex flex-row items-center justify-between pb-2 pt-5">
//           <CardTitle className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
//             {title}
//           </CardTitle>
//           <div className="flex items-center gap-2">
//             {badge && (
//               <Badge variant="secondary" className="text-xs font-normal">
//                 {badge}
//               </Badge>
//             )}
//             <div className={`p-2 rounded-lg bg-muted/60`}>
//               {icon}
//             </div>
//           </div>
//         </CardHeader>

//         <CardContent className="pb-5">
//           {isLoading ? (
//             <Skeleton className="h-9 w-20 rounded-md" />
//           ) : (
//             <div className="flex items-end justify-between">
//               <span className="text-4xl font-bold tracking-tight text-foreground">
//                 {value.toLocaleString()}
//               </span>
//               <span className="flex items-center gap-1 text-xs text-muted-foreground mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
//                 View all
//                 <ArrowUpRight className="w-3 h-3" />
//               </span>
//             </div>
//           )}
//         </CardContent>
//       </Card>
//     </Link>
//   );
// }

// export default function AdminDashboard() {
//   const [users, setUsers] = useState<any[] | null>(null);
//   const [orders, setOrders] = useState<any[] | null>(null);
//   const [products, setProducts] = useState<any[] | null>(null);

//   useEffect(() => {
//     API.get("/admin/users").then((res) => setUsers(res.data));
//     API.get("/admin/orders").then((res) => setOrders(res.data));
//     API.get("/products").then((res) => setProducts(res.data));
//   }, []);

//   const stats: StatCardProps[] = [
//     {
//       title: "Total Users",
//       value: users?.length ?? null,
//       icon: <Users className="w-4 h-4 text-blue-500" />,
//       href: "/admin/users",
//       badge: "Registered",
//       color: "bg-blue-500",
//     },
//     {
//       title: "Total Orders",
//       value: orders?.length ?? null,
//       icon: <ShoppingCart className="w-4 h-4 text-emerald-500" />,
//       href: "/admin/orders",
//       badge: "All time",
//       color: "bg-emerald-500",
//     },
//     {
//       title: "Total Products",
//       value: products?.length ?? null,
//       icon: <Package className="w-4 h-4 text-violet-500" />,
//       href: "/admin/products",
//       badge: "Active",
//       color: "bg-violet-500",
//     },
//   ];

//   return (
//     <div className="min-h-screen bg-background">
//       <div className="max-w-6xl mx-auto p-8 space-y-8">

//         {/* Header */}
//         <div className="flex items-center justify-between">
//           <div>
//             <div className="flex items-center gap-2 mb-1">
//               <TrendingUp className="w-5 h-5 text-muted-foreground" />
//               <span className="text-sm text-muted-foreground font-medium uppercase tracking-widest">
//                 Overview
//               </span>
//             </div>
//             <h1 className="text-3xl font-bold tracking-tight text-foreground">
//               Admin Dashboard
//             </h1>
//           </div>

//           <Badge variant="outline" className="text-xs text-muted-foreground gap-1.5 px-3 py-1.5">
//             <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
//             Live
//           </Badge>
//         </div>

//         {/* Stats Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
//           {stats.map((stat) => (
//             <StatCard key={stat.title} {...stat} />
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../../api/Axios";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Users, ShoppingCart, Package, TrendingUp, ArrowUpRight } from "lucide-react";

interface StatCardProps {
  title: string;
  value: number | null;
  icon: React.ReactNode;
  href: string;
  badge?: string;
  color: string;
}

function StatCard({ title, value, icon, href, badge, color }: StatCardProps) {
  const isLoading = value === null;

  return (
    <Link
      to={href}
      className="group block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-xl"
    >
      <Card className="relative overflow-hidden border border-border/60 bg-card transition-all duration-200 hover:shadow-md hover:border-border group-hover:-translate-y-0.5">
        <div className={`absolute inset-x-0 top-0 h-0.5 ${color}`} />

        <CardHeader className="flex flex-row items-center justify-between pb-2 pt-5">
          <CardTitle className="text-sm font-medium text-muted-foreground tracking-wide uppercase">
            {title}
          </CardTitle>
          <div className="flex items-center gap-2">
            {badge && (
              <Badge variant="secondary" className="text-xs font-normal">
                {badge}
              </Badge>
            )}
            <div className="p-2 rounded-lg bg-muted/60">{icon}</div>
          </div>
        </CardHeader>

        <CardContent className="pb-5">
          {isLoading ? (
            <Skeleton className="h-9 w-20 rounded-md" />
          ) : (
            <div className="flex items-end justify-between">
              <span className="text-4xl font-bold tracking-tight text-foreground">
                {value.toLocaleString()}
              </span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
                Voir tout
                <ArrowUpRight className="w-3 h-3" />
              </span>
            </div>
          )}
        </CardContent>
      </Card>
    </Link>
  );
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<any[] | null>(null);
  const [orders, setOrders] = useState<any[] | null>(null);
  const [products, setProducts] = useState<any[] | null>(null);

  useEffect(() => {
    API.get("/admin/users").then((res) => setUsers(res.data));
    API.get("/admin/orders").then((res) => setOrders(res.data));
    API.get("/products").then((res) => setProducts(res.data));
  }, []);

  const stats: StatCardProps[] = [
    {
      title: "Utilisateurs",
      value: users?.length ?? null,
      icon: <Users className="w-4 h-4 text-blue-500" />,
      href: "/admin/users",
      badge: "Enregistrés",
      color: "bg-blue-500",
    },
    {
      title: "Commandes",
      value: orders?.length ?? null,
      icon: <ShoppingCart className="w-4 h-4 text-emerald-500" />,
      href: "/admin/orders",
      badge: "Toutes",
      color: "bg-emerald-500",
    },
    {
      title: "Produits",
      value: products?.length ?? null,
      icon: <Package className="w-4 h-4 text-violet-500" />,
      href: "/admin/products",
      badge: "Actifs",
      color: "bg-violet-500",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-6xl mx-auto p-8 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="w-5 h-5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground font-medium uppercase tracking-widest">
                Aperçu
              </span>
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Dashboard Admin
            </h1>
          </div>

          <Badge
            variant="outline"
            className="text-xs text-muted-foreground gap-1.5 px-3 py-1.5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            En direct
          </Badge>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>
      </div>
    </div>
  );
}