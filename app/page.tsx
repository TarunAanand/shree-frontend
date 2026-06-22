'use client';

import { useEffect, useState } from 'react';
import Header from '@/components/header';
import Footer from '@/components/footer';
import ProductCard from '@/components/product-card';
// import { fetchProducts, Product, normalizeProductImages } from '@/lib/api';
import { fetchProducts, Product } from '@/lib/api';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      const products = await fetchProducts();
      setFeaturedProducts(products);
      setLoading(false);
    };
    loadProducts();
  }, []);



  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      {/* Hero Section - Full viewport height */}
      <section className="relative flex-grow bg-gradient-to-br from-primary via-primary to-secondary text-white min-h-[calc(100vh-80px)] flex items-center justify-center px-4 sm:px-6 lg:px-8">
        {/* Animated background elements for polish */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance bg-gradient-to-r from-white to-gray-200 bg-clip-text text-transparent">
            ShreeMobiles Product Showcase
          </h1>

          <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto text-balance leading-relaxed">
            Discover our curated collection of premium products from top brands.
            Shop with confidence and enjoy exceptional customer service.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="group inline-flex items-center justify-center gap-2 bg-white text-primary font-semibold px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Shop Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>

            <Link
              href="https://wa.me/919381048554"
              target='_blank'
              className="group inline-flex items-center justify-center gap-2 bg-transparent border-2 border-white text-white font-semibold px-8 py-4 rounded-xl hover:bg-white hover:text-primary transition-all duration-300"
            >
              Contact Us
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
}
