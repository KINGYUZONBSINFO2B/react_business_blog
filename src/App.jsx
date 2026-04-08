import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useState, useEffect, useTransition } from "react";
import { ClimbingBoxLoader, HashLoader } from "react-spinners";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Blog from "./pages/Blog";
import Contact from "./pages/Contact";
import Home from "./pages/Home";

function App() {
  const location = useLocation();
  const [showSpinner, setShowSpinner] = useState(false);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    startTransition(() => {
      setShowSpinner(true);
    });

    const timer = setTimeout(() => {
      startTransition(() => {
        setShowSpinner(false);
      });
    }, 400);

    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="flex-1 relative">
        {/* PAGE CONTENT */}
        <div
          className={`transition-opacity duration-900 ${
            showSpinner ? "opacity-0" : "opacity-100"
          }`}
        >
          <Routes>
            <Route path="/" element={<Navigate to="/home" replace />} />
            <Route path="/home" element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </div>

        {/* SPINNER OVERLAY */}
        {(isPending || showSpinner) && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/80 backdrop-blur-sm z-10">
            <HashLoader color="#2563eb" size={64} />
            <p className="mt-4 text-gray-500 text-sm font-medium animate-pulse">
              Loading...
            </p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;
