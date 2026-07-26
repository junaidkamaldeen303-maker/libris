import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  FiHome, 
  FiBookmark, 
  FiStar, 
  FiUsers, 
  FiSettings, 
  FiLogOut,
  FiBookOpen
} from 'react-icons/fi';
import { auth } from '../../services/firebase';
import toast from 'react-hot-toast';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const navItems = [
    { path: '/reader', icon: FiHome, label: 'Home' },
    { path: '/highlights', icon: FiBookmark, label: 'Highlights' },
    { path: '/saved', icon: FiStar, label: 'Saved' },
    { path: '/vip', icon: FiUsers, label: 'VIP Subscription' },
    { path: '/favorites', icon: FiStar, label: 'Favorite Authors' },
    { path: '/settings', icon: FiSettings, label: 'Settings' },
  ];

  return (
    <aside className="w-64 bg-[#F5EAD8] flex flex-col justify-between border-r border-[#E8DDD0]">
      {/* Logo Section */}
      <div className="pt-8 pb-6 px-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#D4883B] rounded-md flex items-center justify-center">
            <FiBookOpen className="text-white text-lg" />
          </div>
          <h1 className="text-xl font-serif font-bold text-[#4A3B32] tracking-wide">Libris</h1>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 px-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                isActive
                  ? 'bg-[#E8DDD0] text-[#D4883B] shadow-sm'
                  : 'text-[#8B7355] hover:bg-[#EDE3D4] hover:text-[#4A3B32]'
              }`
            }
          >
            <item.icon className="text-xl" />
            <span className="text-sm font-medium">{item.label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Logout Button - Bottom Anchored */}
      <div className="p-4 mb-6 border-t border-[#E8DDD0] mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full rounded-xl text-[#8B7355] hover:bg-[#EDE3D4] hover:text-[#4A3B32] transition-all duration-200"
        >
          <FiLogOut className="text-xl" />
          <span className="text-sm font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;