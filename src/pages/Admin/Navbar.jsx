import React from "react";
import { FaUser, FaPlus, FaList, FaFolder, FaMap, FaEnvelope, FaShoppingCart } from "react-icons/fa";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navbarMenu = [
    { id: 1, name: "Admin Details", link: "/admin/details", icon: <FaUser /> },
    // { id: 2, name: "Create Post", link: "/admin/create-post", icon: <FaPlus /> },
    // { id: 3, name: "All Posts", link: "/admin/all-post", icon: <FaList /> },
    // {
    //   id: 4,
    //   name: "Create Category",
    //   link: "/admin/create-category",
    //   icon: <FaFolder />,
    // },
    { id: 5, name: "All Orders", link: "/admin/all-orders", icon: <FaShoppingCart /> },
    { 
      id: 6, 
      name: "Contact Messages", 
      link: "/admin/contacts", 
      icon: <FaEnvelope /> 
    },
  ];

  const isActiveLink = (link) => {
    return location.pathname === link;
  };

  return (
    <div className="bg-gray-800 text-white w-[15rem] h-full min-h-screen border-r border-gray-700">
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-xl font-bold">Admin Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Hotel Management</p>
      </div>
      <nav className="flex flex-col p-5 space-y-2">
        {navbarMenu.map((item) => (
          <Link
            key={item.id}
            to={item.link}
            className={`flex items-center p-3 rounded-lg transition-colors duration-300 ${
              isActiveLink(item.link) 
                ? "bg-blue-600 text-white" 
                : "hover:bg-gray-700"
            }`}
          >
            <span className="mr-3 text-lg">{item.icon}</span>
            <span className="text-md">{item.name}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default Navbar;