"use client";
import { useState } from "react";
import toast from "react-hot-toast";

interface Props {
  productId: string;
  user: any;
  openLoginModal: () => void;
}

export default function WishlistButton({ productId, user, openLoginModal }: Props) {
  const [loading, setLoading] = useState(false);

  const handleAddWishlist = async () => {
    if (!user) {
      openLoginModal();
      toast("Please login to add items to wishlist", { icon: "⚠️" });
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("jwt_token");

      const res = await fetch("/api/wishlist", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId }),
      });

      const data = await res.json();

      if (data.success) toast.success(data.message || "Added to wishlist!");
      else toast.error(data.message || "Failed to add to wishlist");
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleAddWishlist}
      disabled={loading}
      className="bg-accent text-primary px-3 py-1 rounded-md hover:bg-hover transition disabled:opacity-50"
    >
      {loading ? "Adding..." : "Add to Wishlist"}
    </button>
  );
}
