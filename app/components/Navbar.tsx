"use client";
import { useState, useEffect, useRef } from "react";
import {
  Menu,
  X,
  ChevronDown,
  Search,
  User,
  Heart,
  ShoppingCart,
} from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import LoginSignupModal from "./LoginSignupModal";
import toast from "react-hot-toast";

type MenuName = "glasses" | "sunglasses";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<MenuName | null>(null);
  const [mobileDropdown, setMobileDropdown] = useState<MenuName | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [localUser, setLocalUser] = useState<any>(null);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const { data: session } = useSession();
  const user = session?.user || localUser; 

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const toggleDropdown = (menu: MenuName) =>
    setMobileDropdown(mobileDropdown === menu ? null : menu);
  const hoverMenu = (menu: MenuName) => setActiveMenu(menu);
  const leaveMenu = () => setActiveMenu(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setLocalUser(JSON.parse(storedUser));
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleUserClick = () => {
    if (!user) setIsModalOpen(true);
    else setDropdownOpen(!dropdownOpen);
  };

  const handleLogout = () => {
    if (session) {
      signOut(); 
    } else {
      localStorage.removeItem("jwt_token");
      localStorage.removeItem("user");
      setLocalUser(null);
      setDropdownOpen(false);
      setWishlist([]);
      toast.success("Logged out successfully");
    }
  };

  const handleAddWishlist = (productId: string) => {
    if (!user) {
      setIsModalOpen(true);
      toast("Please login to add items to wishlist", { icon: "⚠️" });
      return;
    }
    if (wishlist.includes(productId)) {
      toast("Already in wishlist", { icon: "❤️" });
      return;
    }
    setWishlist([...wishlist, productId]);
    toast.success("Added to wishlist!");
  };

  return (
    <>
      <nav
        className="w-full fixed top-0 left-0 z-50"
        style={{
          backgroundColor: "var(--color-background)",
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3 flex justify-between items-center">
        
          <div
            className="text-2xl font-bold tracking-wide cursor-pointer flex items-center gap-1"
            style={{ color: "var(--color-text)" }}
          >
            <span className="text-3xl">
              <span style={{ color: "var(--color-accent)" }}>G</span>lassify
            </span>
          </div>

          <div className="hidden md:flex space-x-6 font-medium relative">
            {["Designer Frames", "Premium Collection"].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors duration-300 hover:text-[var(--color-accent)]"
                style={{ color: "var(--color-text)" }}
              >
                {item}
              </a>
            ))}

            <div
              className="relative"
              onMouseEnter={() => hoverMenu("glasses")}
              onMouseLeave={leaveMenu}
            >
              <a
                href="#"
                className="flex items-center gap-1 transition-colors duration-300"
                style={{ color: "var(--color-text)" }}
              >
                Glasses <ChevronDown size={16} />
              </a>
              {activeMenu === "glasses" && (
                <div
                  className="absolute left-0 mt-2 rounded-lg p-6 grid grid-cols-4 gap-6"
                  style={{
                    width: "700px",
                    backgroundColor: "var(--color-background)",
                    border: "1px solid #D1D5DB",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  {[{ title: "Gender", links: ["Men", "Women", "Unisex"] },
                    { title: "Kids Collection", links: ["Shop All", "Boy", "Girl", "Baby"] },
                    { title: "Frame Type", links: ["Rimless", "Semi-Rimless", "Full Frame", "Progressive"] },
                    { title: "Trend", links: ["Light Weight", "With Stone", "Wired"] }].map((col) => (
                    <div key={col.title}>
                      <h4
                        className="font-semibold inline-block mb-2 pb-1 border-b-2 border-[var(--color-accent)]"
                        style={{ color: "var(--color-text)" }}
                      >
                        {col.title}
                      </h4>
                      <ul className="space-y-1 text-[var(--color-secondaryText)]">
                        {col.links.map((link) => (
                          <li key={link} className="hover:text-[var(--color-accent)]">
                            <a href="#">{link}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div
              className="relative"
              onMouseEnter={() => hoverMenu("sunglasses")}
              onMouseLeave={leaveMenu}
            >
              <a
                href="#"
                className="flex items-center gap-1 transition-colors duration-300"
                style={{ color: "var(--color-text)" }}
              >
                Sunglasses <ChevronDown size={16} />
              </a>
              {activeMenu === "sunglasses" && (
                <div
                  className="absolute left-0 mt-2 rounded-lg p-6 grid grid-cols-3 gap-6"
                  style={{
                    width: "550px",
                    backgroundColor: "var(--color-background)",
                    border: "1px solid #D1D5DB",
                    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
                  }}
                >
                  {[{ title: "Gender", links: ["Men", "Women", "Unisex"] },
                    { title: "Sport Sunglasses", links: ["All Sports", "Jogging", "Cycling"] },
                    { title: "Trend", links: ["With Stone", "Light Weight"] }].map((col) => (
                    <div key={col.title}>
                      <h4
                        className="font-semibold inline-block mb-2 pb-1 border-b-2 border-[var(--color-accent)]"
                        style={{ color: "var(--color-text)" }}
                      >
                        {col.title}
                      </h4>
                      <ul className="space-y-1 text-[var(--color-secondaryText)]">
                        {col.links.map((link) => (
                          <li key={link} className="hover:text-[var(--color-accent)]">
                            <a href="#">{link}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {["Contact Lenses", "Accessories", "Sale"].map((item) => (
              <a
                key={item}
                href="#"
                className="transition-colors duration-300 hover:text-[var(--color-accent)]"
                style={{ color: "var(--color-text)" }}
              >
                {item}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center space-x-5">
            <Search size={20} className="cursor-pointer" style={{ color: "var(--color-text)" }} />
            <div className="relative" ref={dropdownRef}>
              <User
                size={22}
                className="cursor-pointer"
                style={{ color: "var(--color-text)" }}
                onClick={handleUserClick}
              />
              {dropdownOpen && user && (
                <div
                  className="absolute right-0 mt-2 w-44 rounded-lg shadow-lg overflow-hidden animate-fade-in"
                  style={{
                    backgroundColor: "var(--color-background)",
                    border: "1px solid #D1D5DB",
                  }}
                >
                  <p
                    className="px-4 py-3 font-semibold relative bg-gray-100"
                    style={{ color: "var(--color-text)" }}
                  >
                    {user.name || user.email}
                    <span className="absolute bottom-0 left-4 right-4 border-b border-gray-200"></span>
                  </p>
                  <button
                    className="w-full text-left px-4 py-3 transition-colors duration-200 hover:bg-amber-100"
                    style={{ color: "var(--color-text)" }}
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
            <Heart size={22} className="cursor-pointer" style={{ color: "var(--color-text)" }} onClick={() => handleAddWishlist("demo-product-1")} />
            <ShoppingCart size={22} className="cursor-pointer" style={{ color: "var(--color-text)" }} />
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu}>
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </nav>

      <LoginSignupModal isOpen={isModalOpen} setIsOpen={setIsModalOpen} setUser={setLocalUser} />
    </>
  );
}
