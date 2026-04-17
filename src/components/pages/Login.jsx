
// // export default Login;

// import { useNavigate } from "react-router-dom";
// import { useState } from "react";

// const Login = () => {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();

//     // Directly navigate to dashboard since only frontend flow is required
//     localStorage.setItem("token", "dummy-token-for-frontend");
//     navigate("/dashboard");
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">
      
//       <div className="bg-white shadow-2xl rounded-2xl flex w-[800px] overflow-hidden">
        
//         {/* Left Side */}
//         <div className="w-1/2 bg-blue-600 text-white flex flex-col justify-center items-center p-8">
//           <h1 className="text-3xl font-bold mb-3">Welcome Back 👋</h1>
//           <p className="text-sm text-center">
//             Login to access your admin dashboard and manage your system easily.
//           </p>
//         </div>

//         {/* Right Side (Form) */}
//         <div className="w-1/2 p-8">
//           <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>

//           {error && (
//             <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
//           )}

//           <form onSubmit={handleLogin}>
//             <div className="mb-4">
//               <label className="block text-sm mb-1">Email</label>
//               <input
//                 type="email"
//                 placeholder="Enter your email"
//                 className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 onChange={(e) => setEmail(e.target.value)}
//               />
//             </div>

//             <div className="mb-5">
//               <label className="block text-sm mb-1">Password</label>
//               <input
//                 type="password"
//                 placeholder="Enter your password"
//                 className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
//                 onChange={(e) => setPassword(e.target.value)}
//               />
//             </div>

//             <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-300">
//               Login
//             </button>
//           </form>

//           <p className="text-xs text-center text-gray-500 mt-4">
//             © 2026 Admin Panel. All rights reserved.
//           </p>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Login;
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:5000/api/auth/login",
        {
          email,
          password,
        }
      );

      // ✅ token save
      localStorage.setItem("token", res.data.token);

      // ✅ redirect
      navigate("/dashboard");

    } catch (err) {
      console.log(err);
      setError(
        err.response?.data?.message || "Login failed"
      );
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-blue-500 to-indigo-600">
      
      <div className="bg-white shadow-2xl rounded-2xl flex w-[800px] overflow-hidden">
        
        {/* Left Side */}
        <div className="w-1/2 bg-blue-600 text-white flex flex-col justify-center items-center p-8">
          <h1 className="text-3xl font-bold mb-3">Welcome Back 👋</h1>
          <p className="text-sm text-center">
            Login to access your admin dashboard and manage your system easily.
          </p>
        </div>

        {/* Right Side */}
        <div className="w-1/2 p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">Admin Login</h2>

          {error && (
            <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
          )}

          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label className="block text-sm mb-1">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-5">
              <label className="block text-sm mb-1">Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition duration-300">
              Login
            </button>
          </form>

          <p className="text-xs text-center text-gray-500 mt-4">
            © 2026 Admin Panel. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;