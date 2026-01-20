"use client";

import { useEffect, useState } from "react";
import { FaUserCircle } from "react-icons/fa";
import ThemeToggle from "@/componet/share/ToggleTheme/ToggleTheme";
import Link from "next/link";

const Navbar = () => {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await fetch("/api/auth/status");
        const data = await res.json();
        setLoggedIn(data.loggedIn);
      } catch (error) {
        setLoggedIn(false);
      }
    }
    checkAuth();
  }, []);

  const user = loggedIn
    ? { name: "Siam", email: "siam@email.com", avatar: null }
    : null;

  const navmenu = (
    <>
      <Link href="/about" className="btn btn-ghost">
        About
      </Link>
      <Link href="/services" className="btn btn-ghost">
        Services
      </Link>
      <Link href="/use-case" className="btn btn-ghost">
        Use Case
      </Link>
      <Link href="/pricing" className="btn btn-ghost">
        Pricing
      </Link>
    </>
  );

  const authmenu = loggedIn ? (
    <div className="dropdown dropdown-end">
      <div tabIndex={0} className="avatar cursor-pointer">
        <div className="w-10 rounded-full">
          <FaUserCircle className="w-full h-full text-3xl" />
        </div>
      </div>

      <ul className="menu dropdown-content bg-base-100 rounded-box shadow mt-3 w-52 hidden md:block">
        <li className="px-4 py-2 text-sm opacity-70">{user.name}</li>
        <li>
          <Link href="/profile">Profile</Link>
        </li>
        <li>
          <button
            onClick={() => {
              document.cookie = "auth=; max-age=0; path=/; secure; samesite=strict;";
              window.location.reload();
            }}
          >
            Logout
          </button>
        </li>
      </ul>
    </div>
  ) : (
    <div className="hidden md:flex gap-2">
      <Link href="/login" className="btn btn-outline">
        Login
      </Link>
      <Link href="/register" className="btn btn-primary text-primary-content">
        Register
      </Link>
    </div>
  );

  return (
    <nav className=" bg-base-100 shadow-sm sticky top-0 z-50">
      <div className="navbar max-w-[1240px] mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={-1}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {navmenu}
            </ul>
          </div>
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Link href="/">✦ Navigate</Link>
          </h2>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{navmenu}</ul>
        </div>
        <div className="navbar-end space-x-2.5">
          {authmenu}
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
