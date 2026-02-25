import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div className="bg-white text-gray-900 selection:bg-purple-200 selection:text-purple-900 min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <div className="sm:px-6 max-w-[1440px] mr-auto ml-auto pr-4 pb-20 pl-4 w-full">
        <Footer />
      </div>
    </div>
  );
}
