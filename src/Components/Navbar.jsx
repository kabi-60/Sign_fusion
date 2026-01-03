import React, { useState, useEffect } from 'react';
import { getSessionUser, logoutUser } from '../util/userData';

const Navbar = () => {
  const [username, setUsername] = useState(null);

  useEffect(() => {
    setUsername(getSessionUser());
  }, []);

  const handleLogout = () => {
    logoutUser();
    window.location.reload(); // Or use your router's navigate/reload
  };

  return (
    <header className="fixed inset-x-0 top-0 z-30 mx-auto w-full max-w-screen-md border border-gray-100 bg-white/80 py-3 shadow backdrop-blur-lg md:rounded-3xl lg:max-w-screen-2xl">
      <div className="px-4">
        <div className="flex items-center justify-between">
          <div className="flex shrink-0">
            <a aria-current="page" className="flex items-center" href="/">
              <p className="font-bold text-3xl">GestureConnect</p>
            </a>
          </div>
          <div className="hidden md:flex md:items-center md:justify-center md:gap-5">
            <a className="inline-block rounded-lg px-2 py-1 text-lg font-medium text-black transition-all duration-200 hover:bg-gray-100 hover:text-[#2B788B]" href="/">Main</a>
            <a className="inline-block rounded-lg px-2 py-1 text-lg font-medium text-black transition-all duration-200 hover:bg-gray-100 hover:text-[#2B788B]" href="/guide">Guide</a>
            <a className="inline-block rounded-lg px-2 py-1 text-lg font-medium text-black transition-all duration-200 hover:bg-gray-100 hover:text-[#2B788B]" href="/statistics">Statistics</a>
            <a className="inline-block rounded-lg px-2 py-1 text-lg font-medium text-black transition-all duration-200 hover:bg-gray-100 hover:text-[#2B788B]" href="/leaderboard">Leaderboard</a>
            <a className="inline-block rounded-lg px-2 py-1 text-lg font-medium text-black transition-all duration-200 hover:bg-gray-100 hover:text-[#2B788B]" href="/quiz">Test</a>
          </div>
          <div className="flex items-center justify-end gap-5">
            {username ? (
              <>
                <span className="text-md font-medium uppercase text-[#2B788B]">{username}</span>
                <button
                  onClick={handleLogout}
                  className="inline-flex items-center justify-center rounded-xl bg-[#2B788B] px-8 py-3 text-md font-bold text-white shadow-sm transition-all duration-150 hover:bg-transparent hover:border-2 border-black hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B788B]"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <a className="hidden sm:inline-flex items-center justify-center rounded-xl bg-transparent hover:text-white px-8 py-3 text-md font-bold text-black shadow-sm ring-1 ring-inset ring-gray-300 transition-all duration-150 hover:bg-[#2B788B]" href="/signup">Sign in</a>
                <a className="inline-flex items-center justify-center rounded-xl bg-[#2B788B] px-8 py-3 text-md font-bold text-white shadow-sm transition-all duration-150 hover:bg-transparent hover:border-2 border-black hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B788B]" href="/login">Login</a>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
