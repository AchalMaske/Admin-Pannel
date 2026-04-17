import { useNavigate, NavLink, Outlet } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  const navLinkClasses = ({ isActive }) =>
    `block p-3 rounded-lg font-semibold transition ${
      isActive ? "bg-blue-800 text-white shadow-md mx-2" : "hover:bg-blue-500 hover:text-white mx-2"
    }`;

  return (
    <div className="flex h-screen overflow-hidden">
      {/* Sidebar hai */}
      <div className="w-64 bg-blue-700 text-blue-50 shadow-xl flex flex-col">
        <div className="p-6 border-b border-blue-600">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="bg-white text-blue-700 rounded-md w-8 h-8 flex items-center justify-center shadow-sm">A</span>
            Admin Panel
          </h2>
        </div>

        <ul className="space-y-2 mt-6 flex-1 px-2">
          <li>
            <NavLink to="/dashboard" end className={navLinkClasses}>
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/register" className={navLinkClasses}>
              Provide Register
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/info" className={navLinkClasses}>
              Provide Info
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashboard/booking" className={navLinkClasses}>
              Booking Request Panel
            </NavLink>
          </li>
           <li>
  <NavLink to="/dashboard/blog" className={navLinkClasses}>
    Blog Page
  </NavLink>
</li>
        </ul>
        {/* <li>
  <NavLink to="/dashboard/blog" className={navLinkClasses}>
    Blog Page
  </NavLink>
</li> */}
        
        <div className="p-4 border-t border-blue-600 mt-auto">
          <p className="text-xs text-blue-300 text-center">© 2026 Admin System</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col bg-gray-50 h-screen overflow-y-auto">
        {/* Top Navbar */}
        <div className="bg-white shadow px-8 py-4 flex justify-between items-center sticky top-0 z-10">
          <h1 className="text-2xl font-bold text-gray-800 tracking-tight">Dashboard Overview</h1>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold border-2 border-white shadow-sm">
                A
              </div>
              <span className="font-medium text-gray-700 hidden md:block">Admin</span>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white border border-red-200 px-4 py-2 rounded-lg font-medium transition duration-200 shadow-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Dynamic Nested Routes */}
        <div className="p-8 pb-12 flex-1">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;