import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import CategoryMegaMenu from "../components/common/CategoryMegaMenu";
import TopHeader from "../components/common/TopHeader";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
    <TopHeader />
      <Navbar />
      <CategoryMegaMenu />

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
};

export default MainLayout;
