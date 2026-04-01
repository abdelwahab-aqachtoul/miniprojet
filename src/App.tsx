// import React from "react";
// import type { JSX } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";
// import { AuthProvider, AuthContext } from "./context/AuthContext";
// import { CartProvider } from "./context/CartContext";

// import Navbar from "./components/Navbar";

// // Pages
// import Login from "./pages/Login";
// import Register from "./pages/Register";
// import Dashboard from "./pages/Dashboard";
// import ListeCategories from "./pages/AdminCatégories/ListeCategories";
// import CreateProduct from "./pages/AdminProducts/CreateProduct";
// import EditProduct from "./pages/AdminProducts/EditProduct";
// import ListeProducts from "./pages/AdminProducts/ListeProducts";

// import Products from "./pages/User/Products";
// import Cart from "./pages/User/Cart";
// import Checkout from "./pages/User/Checkout";
// import Success from "./pages/User/Success";
// import LivreurOrders from "./pages/Livreur/Orders";
// import ProductDetails from "./pages/User/ProductDetails";
// import CreateCategory from "./pages/AdminCatégories/CreateCategory";
// import EditCategory from "./pages/AdminCatégories/EditCategory";
// import AdminDashboard from "./components/admin/AdminDashboard";
// import UserDashboard from "./components/client/ClientDashboard";
// import LivreurDashboard from "./components/livreur/LivreurDashboard";


// import { Toaster } from "react-hot-toast";

// function App() {
//   return (
//     <AuthProvider>
//       <CartProvider>
//         <Navbar />
//         <Toaster position="top-right" />

//         <Routes>
//           {/* Public routes */}
//           <Route path="/login" element={<Login />} />
//           <Route path="/register" element={<Register />} />
//           <Route path="/products" element={<Products />} />

//           {/* User routes */}
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/checkout" element={<Checkout />} />
//           <Route path="/success" element={<Success/>} />
//           <Route path="/products/:id" element={<ProductDetails />} />

//           {/* Protected routes */}
//           <Route
//             path="/dashboard"
//             element={
//               <RequireAuth>
//                 <Dashboard />
//               </RequireAuth>
//             }
//           />

//           <Route
//             path="/livreur/orders"
//             element={
//               <RequireAuth>
//                 <LivreurOrders />
//               </RequireAuth>
//             }
//           />

//           {/* Admin routes */}
//           <Route
//             path="/admin/categories"
//             element={
//               <RequireAuth>
//                 <ListeCategories />
//               </RequireAuth>
//             }
//           />
//           <Route
//             path="/admin/categories"
//             element={
//               <RequireAuth>
//                 <ListeCategories />
//               </RequireAuth>
//             }
//           />
//           <Route
//             path="/admin/categories/create"
//             element={
//               <RequireAuth>
//                 <CreateCategory />
//               </RequireAuth>
//             }
//           />
//           <Route
//             path="/admin/categories/edit/:id"
//             element={
//               <RequireAuth>
//                 <EditCategory />
//               </RequireAuth>
//             }
//           />

//           <Route
//             path="/admin/products"
//             element={
//               <RequireAuth>
//                 <ListeProducts />
//               </RequireAuth>
//             }
//           />

//           <Route
//             path="/admin/products/create"
//             element={
//               <RequireAuth>
//                 <CreateProduct />
//               </RequireAuth>
//             }
//           />

//           <Route
//             path="/admin/products/edit/:id"
//             element={
//               <RequireAuth>
//                 <EditProduct />
//               </RequireAuth>
//             }
//           />
//           {/* Dashboard */}
//           <Route path="/admin" element={<AdminDashboard />} />
//           <Route path="/client" element={<UserDashboard />} />
//           <Route path="/livreur" element={<LivreurDashboard />} />
//         </Routes>
//       </CartProvider>
//     </AuthProvider>
//   );
// }

// // Auth guard
// // function RequireAuth({ children }: { children: JSX.Element }) {
// //   const auth = React.useContext(AuthContext);
// //   console.log('====================================');
// //   console.log(auth);
// //   console.log('====================================');
// //   if (!auth?.user) return <Navigate to="/login" replace />;
// //   return children;
// // }

// function RequireAuth({ children }: { children: JSX.Element }) {
//   const auth = React.useContext(AuthContext);

//   if (!auth) return null;

//   if (auth.loading) return <div>Loading...</div>;

//   if (!auth.user) return <Navigate to="/login" replace />;

//   return children;
// }

// export default App;
import React from "react";
import type { JSX } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, AuthContext } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";

// Auth pages
import Login from "./pages/Login";
import Register from "./pages/Register";

// dashboards
import Dashboard from "./pages/Dashboard";
import AdminDashboard from "./components/admin/AdminDashboard";
import UserDashboard from "./components/client/ClientDashboard";
import LivreurDashboard from "./components/livreur/LivreurDashboard";

// admin categories
import ListeCategories from "./pages/AdminCatégories/ListeCategories";
import CreateCategory from "./pages/AdminCatégories/CreateCategory";
import EditCategory from "./pages/AdminCatégories/EditCategory";

// admin products
import ListeProducts from "./pages/AdminProducts/ListeProducts";
import CreateProduct from "./pages/AdminProducts/CreateProduct";
import EditProduct from "./pages/AdminProducts/EditProduct";

// user pages
import Products from "./pages/User/Products";
import Cart from "./pages/User/Cart";
import Checkout from "./pages/User/Checkout";
import Success from "./pages/User/Success";
import ProductDetails from "./pages/User/ProductDetails";

// livreur
import LivreurOrders from "./pages/Livreur/Orders";
import AdminUsers from "./components/admin/AdminUsers";
import AdminOrders from "./components/admin/AdminOrders";
import Info from "./pages/Infos";

function App() {
  return (
    <AuthProvider>
      <CartProvider>

        <Navbar />
        <Toaster position="top-right" />

        <Routes>

          {/* PUBLIC ROUTES */}

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetails />} />

          {/* USER */}

          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/success" element={<Success />} />
          <Route path="/infos" element={<Info />} />

          {/* GENERAL DASHBOARD */}

          <Route
            path="/dashboard"
            element={
              <RequireAuth>
                <Dashboard />
              </RequireAuth>
            }
          />

          {/* ADMIN DASHBOARD */}

          <Route
            path="/admin"
            element={
              <RequireAuth>
                <AdminDashboard />
              </RequireAuth>
            }
          />

          {/* CLIENT DASHBOARD */}

          <Route
            path="/client"
            element={
              <RequireAuth>
                <UserDashboard />
              </RequireAuth>
            }
          />

          {/* LIVREUR DASHBOARD */}

          <Route
            path="/livreur"
            element={
              <RequireAuth>
                <LivreurDashboard />
              </RequireAuth>
            }
          />

          {/* LIVREUR ORDERS */}

          <Route
            path="/livreur/orders"
            element={
              <RequireAuth>
                <LivreurOrders />
              </RequireAuth>
            }
          />

          {/* ADMIN CATEGORIES */}

          <Route
            path="/admin/categories"
            element={
              <RequireAuth>
                <ListeCategories />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/categories/create"
            element={
              <RequireAuth>
                <CreateCategory />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/categories/edit/:id"
            element={
              <RequireAuth>
                <EditCategory />
              </RequireAuth>
            }
          />

          {/* ADMIN PRODUCTS */}

          <Route
            path="/admin/products"
            element={
              <RequireAuth>
                <ListeProducts />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/products/create"
            element={
              <RequireAuth>
                <CreateProduct />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/products/edit/:id"
            element={
              <RequireAuth>
                <EditProduct />
              </RequireAuth>
            }
          />

          <Route
            path="/admin/users"
            element={
            <RequireAuth>
            <AdminUsers />
         </RequireAuth>
        }
       />

        <Route
         path="/admin/orders"
         element={
          <RequireAuth>
         <AdminOrders />
        </RequireAuth>
       }
      />

        </Routes>
        

      </CartProvider>
    </AuthProvider>
  );
}

// AUTH GUARD

function RequireAuth({ children }: { children: JSX.Element }) {
  const auth = React.useContext(AuthContext);

  if (!auth) return null;

  if (auth.loading) return <div>Loading...</div>;

  if (!auth.user) return <Navigate to="/login" replace />;

  return children;
}

export default App;
