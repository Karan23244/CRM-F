import React from "react";
import PublicHeader from "./PublicHeader";

const PublicLayout = ({ children, fullWidth = false }) => (
  <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col">
    <div className="pm">
      <PublicHeader />
    </div>
    <main className={fullWidth ? "flex-1" : "flex-1 max-w-5xl w-full mx-auto px-6 py-10"}>{children}</main>
    <footer className="border-t border-slate-200 bg-white text-center text-xs text-slate-500 py-4">
      © {new Date().getFullYear()} Pidmetric. All rights reserved.
    </footer>
  </div>
);

export default PublicLayout;
