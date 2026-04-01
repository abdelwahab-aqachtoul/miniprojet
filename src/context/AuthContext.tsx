// import { createContext, useState, useEffect, type ReactNode,  } from "react";
// import API from "../api/Axios";

// interface User { name: string; email: string; }

// interface AuthContextType {
//   user: User | null;
//   login: (token: string) => void;
//   logout: () => void;
// }

// export const AuthContext = createContext<AuthContextType | undefined>(undefined);

// export function AuthProvider({ children }: { children: ReactNode }) {
//   const [user, setUser] = useState<User | null>(null);

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if(token){
//       API.get("/user")
//         .then(res => setUser(res.data))
//         .catch(() => setUser(null));
//     }
//   }, []);

//   const login = (token: string) => {
//     localStorage.setItem("token", token);
//     API.get("/user").then(res => setUser(res.data));
//   };

//   const logout = () => {
//     localStorage.removeItem("token");
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

import { createContext, useState, useEffect, type ReactNode } from "react";
import API from "../api/Axios";

interface User {
  name: string;
  email: string;
  role: "admin" | "user" | "livreur";
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (token: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {

  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (token) {
      API.get("/user")
        .then(res => setUser(res.data))
        .catch(() => setUser(null))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }

  }, []);

  const login = (token: string) => {
    localStorage.setItem("token", token);

    setLoading(true);
    API.get("/user")
      .then(res => setUser(res.data))
      .finally(() => setLoading(false));
  };

  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  localStorage.removeItem("cart");

  setUser(null);
};

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}