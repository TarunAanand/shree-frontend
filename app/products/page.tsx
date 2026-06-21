'use client';

import { useEffect, useMemo, useState } from 'react';

import Header from '@/components/header';
import Footer from '@/components/footer';
import ProductCard from '@/components/product-card';
import SearchBar from '@/components/search-bar';
import FilterSidebar from '@/components/filter-sidebar';

import {
  fetchProducts,
  Product,
  getUniqueBrands,
  getUniqueCategories,
  filterProducts,
  normalizeProductImages,
} from '@/lib/api';

export default function ProductsPage() {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  // Fetch products
  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);

        const products = await fetchProducts();
        
        setAllProducts(products.map(normalizeProductImages));
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  // Brands
  const brands = useMemo(
    () => getUniqueBrands(allProducts),
    [allProducts]
  );

  // Categories
  const categories = useMemo(
    () => getUniqueCategories(allProducts),
    [allProducts]
  );

  // Filtered products
  const filteredProducts = useMemo(() => {
    return filterProducts(allProducts, {
      search,
      brands: selectedBrands,
      categories: selectedCategories,
    });
  }, [allProducts, search, selectedBrands, selectedCategories]);

  // Reset filters
  const handleReset = () => {
    setSearch('');
    setSelectedBrands([]);
    setSelectedCategories([]);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      {/* Header */}
      <section className="bg-light py-8 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-bold text-tertiary mb-2">
            Our Products
          </h1>

          <p className="text-gray-600">
            Browse our complete collection and find exactly what
            you&apos;re looking for
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Search */}
          <div className="mb-8">
            <SearchBar
              value={search}
              onChange={setSearch}
              placeholder="Search products by name or description..."
            />
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <FilterSidebar
              brands={brands}
              categories={categories}
              selectedBrands={selectedBrands}
              selectedCategories={selectedCategories}
              onBrandChange={setSelectedBrands}
              onCategoryChange={setSelectedCategories}
              onReset={handleReset}
            />

            {/* Products */}
            <div className="flex-1">
              {/* Count */}
              <div className="mb-6 flex items-center justify-between">
                <p className="text-gray-600">
                  Showing{' '}
                  <span className="font-semibold text-tertiary">
                    {filteredProducts.length}
                  </span>{' '}
                  {filteredProducts.length === 1
                    ? 'product'
                    : 'products'}
                </p>
              </div>

              {/* Loading */}
              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="bg-light rounded-lg aspect-square animate-pulse"
                    />
                  ))}
                </div>
              ) : filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-16">
                  <p className="text-gray-500 text-lg mb-4">
                    No products found matching your criteria.
                  </p>

                  <button
                    onClick={handleReset}
                    className="text-primary hover:text-secondary font-semibold transition-colors"
                  >
                    Clear filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}