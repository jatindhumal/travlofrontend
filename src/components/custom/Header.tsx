"use client";
import { useSelector } from "react-redux";
import { RootState } from "@/store/store";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import InitialsAvatar from "./InitialsAvatar";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function Header() {
  const cartCount = useSelector((state: RootState) => state.cart.items.length);
  let isLoggedIn = false;
  if (typeof window !== "undefined") {
    const jwt = localStorage.getItem("jwt");
    isLoggedIn = !!jwt;
  }

  return (
    <header className="w-full bg-blue-600 py-4 px-8 flex items-center justify-between">
      <Link href="/" className="text-white text-2xl font-bold">
        Travlo
      </Link>
      <div className="flex items-center gap-6">
        <Link href="/cart" className="relative">
          <ShoppingCart className="text-white w-7 h-7" />
          {cartCount > 0 && (
            <Badge className="absolute -top-2 -right-2 bg-red-600 text-white rounded-full px-2 py-1 text-xs">
              {cartCount}
            </Badge>
          )}
        </Link>
        {isLoggedIn ? (
          <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow">
            <img
              src="/user.png"
              alt="Profile"
              className="w-8 h-8 rounded-full"
            />
          </div>
        ) : (
          <Link href="/login" className="text-white font-semibold">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}
