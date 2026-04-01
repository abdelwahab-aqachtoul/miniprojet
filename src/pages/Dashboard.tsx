// import { useContext } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { AuthContext } from "../context/AuthContext";

// export default function Dashboard() {
//   // const user = JSON.parse(localStorage.getItem("user"));

//   const navigate = useNavigate()
//   const auth = useContext(AuthContext);

//   if(!auth?.user) return <p>You are not logged in</p>;
//   const user = auth?.user;



//   const logout = () => {
//     localStorage.removeItem("user");
//     localStorage.removeItem("isAuthenticated");


//     navigate("/login")
//   }

//   return (
//     <>
//       <div className="flex h-screen bg-gray-100">

//         <aside className="w-64 bg-white shadow-md p-5">
//           <h2 className="text-xl font-bold mb-6">My App</h2>

//           <nav className="flex flex-col space-y-3">
//             <Link to="/dashboard"  className="text-gray-700 hover:text-blue-600">Dashboard</Link>
//             <Link to="/profile"  className="text-gray-700 hover:text-blue-600">Profile</Link>
//             <a onClick={logout} className="text-gray-700 hover:text-blue-600">logout</a>
//           </nav>
//         </aside>

//         <div className="flex-1 flex flex-col">

//           <header className="bg-white shadow px-6 py-4">
//             <h1 className="text-2xl font-semibold text-gray-800">
//               Dashboard
//             </h1>
//           </header>

//           <main className="flex-1 p-6">
//             <p className="text-gray-700 text-lg">
//               Hi 👋 {user.name}__{user.email}
//             </p>
//           </main>

//         </div>

//       </div>
//     </>
//   )
// }





import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function Dashboard() {
  const navigate = useNavigate();
  const auth = useContext(AuthContext);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if(auth?.user !== null) setLoading(false);
  }, [auth?.user]);

  if(loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="loader border-t-4 border-blue-500 border-solid rounded-full w-12 h-12 animate-spin"></div>
      </div>
    );
  }

  if(!auth?.user) {
    return <p className="text-center mt-20 text-red-500">You are not logged in</p>;
  }

  const user = auth.user;

  const handleLogout = () => {
    if(window.confirm("Are you sure you want to logout?")) {
      auth.logout();
      navigate("/login");
    }
  }

  return (
    <div className="flex h-screen bg-gray-100">

      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-5">
        <h2 className="text-xl font-bold mb-6">My App</h2>
        <nav className="flex flex-col space-y-3">
          <Link to="/dashboard" className="text-gray-700 hover:text-blue-600">Dashboard</Link>
          <Link to="/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
          <button 
            onClick={handleLogout} 
            className="text-gray-700 hover:text-red-600 text-left"
          >
            Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white shadow px-6 py-4">
          <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>
        </header>

        <main className="flex-1 p-6">
          <p className="text-gray-700 text-lg">
            Hi 👋 {user.name} __ {user.email}
          </p>
        </main>
      </div>

    </div>
  );
}