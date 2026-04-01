
import { useState } from "react";
import { data, Link, useNavigate } from "react-router-dom";
import { profile } from "../services/authService.ts";
export default function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));
  
  console.log(user);



  const [name, setName] = useState(user.name)
  const [email, setEmail] = useState(user.email)
  const [password, setPassword] = useState('')
  const [confirmed_password, setConfirmed_password] = useState('')
  const [errors, setErrors] = useState([])
  const navigate = useNavigate();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrors([]);

    profile({name:name, email:email, password:password, confirmed_password:confirmed_password}, user.token).then(response =>{
      if(response.data.errors){
        setErrors(response.data.errors)
      } else{
        console.log({response,data});
        localStorage.setItem("user" ,JSON.stringify({
          ...user,
          name: response.data.name,
          email: response.data.email,


        }));

      

      navigate("/Dashboard");

      }
    })
  }

  return (
    <>
      <div className="flex h-screen bg-gray-100">

        <aside className="w-64 bg-white shadow-md p-5">
          <h2 className="text-xl font-bold mb-6">Dashboard</h2>

          <nav className="flex flex-col space-y-3">
            <Link to="/dashboard"  className="text-gray-700 hover:text-blue-600">Dashboard</Link>
            <Link to="/profile"  className="text-gray-700 hover:text-blue-600">Profile</Link>
        
          </nav>
        </aside>

        <div className="flex-1 flex flex-col">

          <header className="bg-white shadow px-6 py-4">
            <h1 className="text-2xl font-semibold text-gray-800">
              Profile
            </h1>
          </header>

          <main className="flex-1 p-6">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-lg w-96">
               <h2 className="text-2xl font-bold mb-4 text-center">
             Profile</h2>
             {errors.length > 0 &&
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          <ul className="list-disc pl-5 space-y-1 text-sm">
            {errors.map((errors, index)  =>
            <li key={index}>{errors}</li>
            )}
          </ul>
        </div>}
       
       
       <input
          id="name"
          name="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Name"
          className="border w-full p-2 mb-4 rounded"
        />

        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="border w-full p-2 mb-4 rounded"
        />

        <input
          id="password"
          name="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="border w-full p-2 mb-4 rounded"
        />
        <input
          id=" confirmed_password"
          name=" confirmed_password"
          type="password"
          value={confirmed_password}
          onChange={(e) => setConfirmed_password(e.target.value)}
          placeholder="confirmed_password"
          className="border w-full p-2 mb-4 rounded"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600"
        >
          Register
        </button>
      </form>
            <p className="text-gray-700 text-lg">
              Hi 👋 {user.name}__{user.email}
            </p>
          </main>

        </div>

      </div>
    </>
  )
}