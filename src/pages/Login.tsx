
// import { useNavigate } from "react-router-dom";
// import { useContext, useState } from "react";
// import API from "../api/Axios";
// import { AuthContext } from "../context/AuthContext";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
// import { Alert, AlertDescription } from "@/components/ui/alert";
// import { AlertCircle } from "lucide-react";

// export default function Login() {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [errors, setErrors] = useState<any[]>([]);

//   const auth = useContext(AuthContext);
//   const navigate = useNavigate();

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     API.post("/login", { email, password })
//       .then(res => {
//         console.log(res.data);

//         localStorage.setItem("token", res.data.token);
//         localStorage.setItem("user", JSON.stringify(res.data.user));

//         auth?.login(res.data.token);

//         const role = res.data.user.role;

//         if (role === "admin") {
//           navigate("/admin");
//         } else if (role === "livreur") {
//           navigate("/livreur/orders");
//         } else {
//           navigate("/products");
//         }
//       })
//       .catch(err => {
//         console.log(err);
//         setErrors(["Email ou mot de passe incorrect"]);
//       });
//   }

//   return (
//     <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#D6D3CE" }}>
//       <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
//         <CardHeader className="text-center pb-2">
//           <CardTitle className="text-4xl font-bold" style={{ color: "#14532d" }}>
//             Welcome Back
//           </CardTitle>
//           <CardDescription className="text-lg text-gray-500 mt-1">
//             Sign in to your account
//           </CardDescription>
//         </CardHeader>

//         <CardContent className="pt-4">
//           {errors.length > 0 && (
//             <Alert variant="destructive" className="mb-5">
//               <AlertCircle className="h-4 w-4" />
//               <AlertDescription>
//                 <ul className="list-disc pl-4 space-y-1 text-base">
//                   {errors.map((err, i) => <li key={i}>{err}</li>)}
//                 </ul>
//               </AlertDescription>
//             </Alert>
//           )}

//           <form onSubmit={handleSubmit} className="space-y-5">
//             <div>
//               <Label style={{ color: "#14532d" }} className="font-semibold">Email</Label>
//               <Input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 placeholder="you@example.com"
//                 required
//                 style={{ borderColor: "#86efac" }}
//               />
//             </div>

//             <div>
//               <Label style={{ color: "#14532d" }} className="font-semibold">Password</Label>
//               <Input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 placeholder="••••••••"
//                 required
//                 style={{ borderColor: "#86efac" }}
//               />
//             </div>

//             <Button
//               type="submit"
//               className="w-full text-white font-semibold"
//               style={{ backgroundColor: "#14532d" }}
//             >
//               Login
//             </Button>
//           </form>

//           <p className="text-center text-base text-gray-500 mt-5">
//             Don't have an account?{" "}
//             <a href="/register" className="font-semibold hover:underline" style={{ color: "#14532d" }}>
//               Sign Up
//             </a>
//           </p>
//         </CardContent>
//       </Card>
//     </div>
//   );
// }
import { useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import API from "../api/Axios";
import { AuthContext } from "../context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<any[]>([]);

  const auth = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    API.post("/login", { email, password })
      .then(res => {
        console.log(res.data);

        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));

        auth?.login(res.data.token);

        const role = res.data.user.role;

        if (role === "admin") {
          navigate("/admin");
        } else if (role === "livreur") {
          navigate("/livreur/orders");
        } else {
          navigate("/products");
        }
      })
      .catch(err => {
        console.log(err);
        setErrors(["Email ou mot de passe incorrect"]);
      });
  }

  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: "#D6D3CE" }}>
      <Card className="w-full max-w-md shadow-xl border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-4xl font-bold" style={{ color: "#14532d" }}>
            Bienvenue
          </CardTitle>
          <CardDescription className="text-lg text-gray-500 mt-1">
            Connectez-vous à votre compte
          </CardDescription>
        </CardHeader>

        <CardContent className="pt-4">
          {errors.length > 0 && (
            <Alert variant="destructive" className="mb-5">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>
                <ul className="list-disc pl-4 space-y-1 text-base">
                  {errors.map((err, i) => <li key={i}>{err}</li>)}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label style={{ color: "#14532d" }} className="font-semibold">Email</Label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@exemple.com"
                required
                style={{ borderColor: "#86efac" }}
              />
            </div>

            <div>
              <Label style={{ color: "#14532d" }} className="font-semibold">Mot de passe</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                style={{ borderColor: "#86efac" }}
              />
            </div>

            <Button
              type="submit"
              className="w-full text-white font-semibold"
              style={{ backgroundColor: "#14532d" }}
            >
              Connexion
            </Button>
          </form>

          <p className="text-center text-base text-gray-500 mt-5">
            Vous n'avez pas de compte ?{" "}
            <a href="/register" className="font-semibold hover:underline" style={{ color: "#14532d" }}>
              Inscription
            </a>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}