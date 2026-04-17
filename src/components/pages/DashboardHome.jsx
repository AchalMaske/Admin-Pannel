
// // export default DashboardHome;
// import React from "react";
// import {
//   LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
//   PieChart, Pie, Cell
// } from "recharts";

// const DashboardHome = () => {

//   // Line Chart Data
//   const data = [
//     { name: "Jan", users: 30 },
//     { name: "Feb", users: 50 },
//     { name: "Mar", users: 70 },
//     { name: "Apr", users: 60 },
//     { name: "May", users: 90 },
//   ];

//   // Pie Chart Data
//   const pieData = [
//     { name: "Completed", value: 60 },
//     { name: "Pending", value: 25 },
//     { name: "Cancelled", value: 15 },
//   ];

//   const COLORS = ["#4CAF50", "#FFC107", "#F44336"];

//   return (
//     <div className="p-6 space-y-8 bg-gradient-to-br from-gray-100 to-blue-50 min-h-screen">

//       {/* Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         <div className="bg-white p-5 rounded-2xl shadow border-l-4 border-blue-500 hover:shadow-xl">
//           <h3 className="text-gray-500 text-sm uppercase">Users</h3>
//           <p className="text-3xl font-bold mt-2">120</p>
//         </div>

//         <div className="bg-white p-5 rounded-2xl shadow border-l-4 border-green-500 hover:shadow-xl">
//           <h3 className="text-gray-500 text-sm uppercase">Sales</h3>
//           <p className="text-3xl font-bold mt-2">₹50,000</p>
//         </div>

//         <div className="bg-white p-5 rounded-2xl shadow border-l-4 border-yellow-500 hover:shadow-xl">
//           <h3 className="text-gray-500 text-sm uppercase">Orders</h3>
//           <p className="text-3xl font-bold mt-2">320</p>
//         </div>
//       </div>

//       {/* Charts Section */}
//       <div className="grid md:grid-cols-2 gap-6">

//         {/* Line Chart */}
//         <div className="bg-white p-5 rounded-2xl shadow">
//           <h3 className="text-gray-700 font-semibold mb-4">User Growth</h3>
//           <LineChart width={400} height={250} data={data}>
//             <CartesianGrid strokeDasharray="3 3" />
//             <XAxis dataKey="name" />
//             <YAxis />
//             <Tooltip />
//             <Line type="monotone" dataKey="users" stroke="#3b82f6" strokeWidth={3} />
//           </LineChart>
//         </div>

//         {/* Pie Chart */}
//         <div className="bg-white p-5 rounded-2xl shadow flex flex-col items-center">
//           <h3 className="text-gray-700 font-semibold mb-4">Order Status</h3>
//           <PieChart width={300} height={250}>
//             <Pie
//               data={pieData}
//               cx="50%"
//               cy="50%"
//               outerRadius={80}
//               dataKey="value"
//               label
//             >
//               {pieData.map((entry, index) => (
//                 <Cell key={index} fill={COLORS[index]} />
//               ))}
//             </Pie>
//             <Tooltip />
//           </PieChart>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default DashboardHome;
import React from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid,
  PieChart, Pie, Cell, ResponsiveContainer
} from "recharts";

const DashboardHome = () => {

  const data = [
    { name: "Jan", users: 30 },
    { name: "Feb", users: 50 },
    { name: "Mar", users: 70 },
    { name: "Apr", users: 60 },
    { name: "May", users: 90 },
  ];

  const pieData = [
    { name: "Completed", value: 60 },
    { name: "Pending", value: 25 },
    { name: "Cancelled", value: 15 },
  ];

  const COLORS = ["#22c55e", "#facc15", "#ef4444"];

  return (
    <div className="p-6 bg-gradient-to-br from-indigo-100 via-white to-blue-100 min-h-screen space-y-8">

      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 text-sm">Welcome back 👋</p>
        </div>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-lg border hover:scale-105 transition">
          <h3 className="text-gray-500 text-sm">Users</h3>
          <p className="text-4xl font-bold text-blue-600 mt-2">120</p>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-lg border hover:scale-105 transition">
          <h3 className="text-gray-500 text-sm">Sales</h3>
          <p className="text-4xl font-bold text-green-500 mt-2">₹50K</p>
        </div>

        <div className="bg-white/70 backdrop-blur-lg p-6 rounded-2xl shadow-lg border hover:scale-105 transition">
          <h3 className="text-gray-500 text-sm">Orders</h3>
          <p className="text-4xl font-bold text-yellow-500 mt-2">320</p>
        </div>

      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* Line Chart */}
        <div className="bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border">
          <h3 className="text-gray-700 font-semibold mb-4">📈 User Growth</h3>

          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#6366f1"
                strokeWidth={4}
                dot={{ r: 5 }}
                activeDot={{ r: 8 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white/80 backdrop-blur-lg p-6 rounded-2xl shadow-xl border flex flex-col items-center">
          <h3 className="text-gray-700 font-semibold mb-4">📊 Order Status</h3>

          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={50}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* Legend */}
          <div className="flex gap-4 mt-4 text-sm">
            {pieData.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ background: COLORS[i] }}
                ></span>
                {item.name}
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default DashboardHome;
