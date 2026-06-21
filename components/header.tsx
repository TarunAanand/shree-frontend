'use client';
import { FaWhatsapp } from "react-icons/fa";
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import Image from "next/image";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}

          <Link href="/" className="flex items-center gap-2">
            {/* <Image src="/SMlogo.jpeg" alt="logo" width={20} height={20} /> */}
            <div className="relative h-8 w-8">
              <Image
                src="/SMlogo.jpeg"
                alt="logo"
                fill
                className="object-contain"
                unoptimized
              />
            </div>
            <span className="text-2xl font-bold text-secondary">ShreeMobiles</span>
          </Link>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-tertiary hover:text-primary transition-colors font-medium"
            >
              Home
            </Link>
            <Link
              href="/products"
              className="text-tertiary hover:text-primary transition-colors font-medium"
            >
              Products
            </Link>
            <Link
              href="/about"
              className="text-tertiary hover:text-primary trsansition-colors font-medium"
            >
              About
            </Link>
            <Link href="https://wa.me/919381048554"
              target='_blank'>
              <FaWhatsapp
                className="text-[#25D366] hover:scale-105 transition"
                size={32}
              />
              <span className="text-2xl font-bold text-secondary"></span>
            </Link> 
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <Link
              href="/products"
              className="p-2 text-tertiary hover:text-primary"
            >
              <ShoppingBag className="w-6 h-6" />
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
