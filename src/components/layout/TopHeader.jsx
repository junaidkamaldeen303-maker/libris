import React, { useState, useEffect } from 'react';
import { FiSearch, FiChevronDown, FiUser } from 'react-icons/fi';
import { auth } from '../../services/firebase';

const TopHeader = () => {
  const [userName, setUserName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const user = auth.currentUser;
    if (user) {
      setUserName(user.displayName || user.email.split('@')[0]);
    }
  }, []);

  return (
    <header className="pt-8 px-8 pb-4 border-b border-[#E8DDD0] bg-[#FDF8F0]">
      <div className="flex items-center justify-between">
        {/* Search Bar - Centered */}
        <div className="flex-1 flex justify-center">
          <div className="relative w-full max-w-md">
            <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-[#C4B5A0] text-lg" />
            <input
              type="text"
              placeholder="Search books, authors..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white/50 border border-[#E8DDD0] rounded-full focus:outline-none focus:border-[#D4883B] focus:ring-1 focus:ring-[#D4883B] transition-all text-[#4A3B32] placeholder:text-[#C4B5A0]"
            />
          </div>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 ml-6">
          <div className="w-10 h-10 rounded-full bg-[#D4883B]/10 flex items-center justify-center">
            <FiUser className="text-[#D4883B] text-xl" />
          </div>
          <div className="flex items-center gap-1 cursor-pointer hover:opacity-80 transition">
            <span className="text-sm font-medium text-[#4A3B32]">{userName || 'Reader'}</span>
            <FiChevronDown className="text-[#C4B5A0] text-sm" />
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopHeader;