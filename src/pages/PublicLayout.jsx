import React from "react";
import { Link } from "react-router-dom";

const PublicLayout = ({ children, fullWidth = false }) => (
  <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/home" aria-label="Pidmetric home">
          <img src="/logo.png" alt="Pidmetric" className="h-12 w-auto" />
        </Link>
        <nav className="flex gap-6 text-sm font-medium">
          <Link to="/home" className="hover:text-[#2F5D99]">Home</Link>
          <Link to="/privacy" className="hover:text-[#2F5D99]">Privacy</Link>
          <Link to="/" className="hover:text-[#2F5D99]">Login</Link>
        </nav>
      </div>
    </header>
    <main className={fullWidth ? "flex-1" : "flex-1 max-w-5xl w-full mx-auto px-6 py-10"}>{children}</main>
    <footer className="border-t border-slate-200 bg-white text-center text-xs text-slate-500 py-4">
      © {new Date().getFullYear()} Pidmetric. All rights reserved.
    </footer>
  </div>
);

export default PublicLayout;
