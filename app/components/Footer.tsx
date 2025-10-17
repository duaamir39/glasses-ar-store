"use client";
import { useState } from "react";
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt, FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import toast, { Toaster } from "react-hot-toast";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter a valid email");
      return;
    }

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();

      if (data.success) {
        toast.success("🎉 You have successfully subscribed! Check your email.");
        setEmail("");
      } else {
        toast.error(data.message || "Something went wrong");
      }
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong. Try again.");
    }
  };

  return (
    <footer className="bg-primary text-background py-12 px-6 relative">
      <Toaster position="top-right" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8">
        <div>
          <h3 className="text-lg font-semibold mb-4 text-accent">Get in Touch</h3>
          <ul className="space-y-3 text-sm text-background">
            <li className="flex items-center gap-3"><FaMapMarkerAlt className="text-accent" /> Karachi, Pakistan</li>
            <li className="flex items-center gap-3"><FaEnvelope className="text-accent" /> support@glassify.com</li>
            <li className="flex items-center gap-3"><FaPhoneAlt className="text-accent" /> +92 300 1234567</li>
          </ul>
          <div className="flex gap-4 mt-5 text-background">
            <a href="#" className="hover:text-accent transition"><FaFacebookF /></a>
            <a href="#" className="hover:text-accent transition"><FaInstagram /></a>
            <a href="#" className="hover:text-accent transition"><FaTwitter /></a>
          </div>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-accent">Customer Care</h3>
          <ul className="space-y-2 text-sm text-background">
            <li><a href="#" className="hover:text-accent">My Account</a></li>
            <li><a href="#" className="hover:text-accent">Order Tracking</a></li>
            <li><a href="#" className="hover:text-accent">Contact Us</a></li>
            <li><a href="#" className="hover:text-accent">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-accent">Policies</h3>
          <ul className="space-y-2 text-sm text-background">
            <li><a href="#" className="hover:text-accent">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-accent">Return & Exchange</a></li>
            <li><a href="#" className="hover:text-accent">Terms of Service</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-accent">Our Company</h3>
          <ul className="space-y-2 text-sm text-background">
            <li><a href="#" className="hover:text-accent">About Us</a></li>
            <li><a href="#" className="hover:text-accent">Bulk Purchase</a></li>
            <li><a href="#" className="hover:text-accent">Programs</a></li>
          </ul>
        </div>

        <div>
          <h3 className="text-lg font-semibold mb-4 text-accent">Newsletter</h3>
          <p className="text-sm mb-4 text-background">
            Subscribe to our newsletter and get <span className="text-accent font-medium">5% off</span> your first purchase.
          </p>

<form onSubmit={handleSubscribe} className="flex flex-col gap-3 w-full max-w-lg mx-auto">

  <input
    type="email"
    placeholder="Enter your email"
    value={email}
    onChange={(e) => setEmail(e.target.value)}
    required
    className="w-full px-4 py-2 rounded-lg text-text placeholder-secondaryText 
               focus:outline-none focus:ring-2 focus:ring-accent bg-background"
  />

  <button
    type="submit"
    className="self-start bg-accent text-primary font-semibold px-4 py-2 rounded-lg 
               hover:bg-hover hover:text-background transition"
  >
    Subscribe
  </button>
</form>


        </div>
      </div>

      <div className="border-t border-accent mt-10 pt-4 text-center text-sm text-background/70">
        © {new Date().getFullYear()} Glassify. All rights reserved.
      </div>
    </footer>
  );
}
