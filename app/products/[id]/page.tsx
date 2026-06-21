"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ShoppingCart } from "lucide-react";

import Header from "@/components/header";
import Footer from "@/components/footer";
import { fetchProductById, normalizeProductImages, Product } from "@/lib/api";

export default function ProductDetailPage() {
  const params = useParams();
  const id = typeof params.id === "string" ? params.id : params.id?.[0];

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    if (!id) {
      console.warn(
        "[ProductDetail] Missing product id in route params",
        params,
      );
      setError("Invalid product link");
      setLoading(false);
      return;
    }

    const loadProduct = async () => {
      console.log("[ProductDetail] Loading product", { id });
      setLoading(true);
      setError(null);

      try {
        const data = await fetchProductById(id);

        if (!data) {
          console.warn("[ProductDetail] Product not found", { id });
          setProduct(null);
          setError("Product not found");
          return;
        }

        const normalized = normalizeProductImages(data);
        console.log("[ProductDetail] Loaded product", {
          id: normalized.id,
          name: normalized.name,
          imageCount: normalized.images.length,
          images: normalized.images,
        });

        setProduct(normalized);
        setActiveImage(0);
      } catch (err) {
        console.error("[ProductDetail] Failed to load product", { id, err });
        setError("Failed to load product");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [id, params]);

  const images = product?.images?.length
    ? product.images
    : ["/placeholder.svg"];

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Header />

      <section className="flex-1 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 text-primary hover:text-secondary font-medium mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>

          {loading ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              <div className="aspect-square bg-light rounded-lg animate-pulse" />
              <div className="space-y-4">
                <div className="h-8 bg-light rounded animate-pulse w-3/4" />
                <div className="h-4 bg-light rounded animate-pulse w-1/2" />
                <div className="h-24 bg-light rounded animate-pulse" />
              </div>
            </div>
          ) : error || !product ? (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg mb-4">
                {error || "Product not found"}
              </p>
              <Link
                href="/products"
                className="text-primary hover:text-secondary font-semibold"
              >
                Browse all products
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
              {/* Images */}
              <div>
                <div className="relative aspect-square bg-light rounded-lg overflow-hidden border border-gray-200">
                  {/* <Image
                    src={images[activeImage]}
                    alt={product.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onLoad={() =>
                      console.log("[ProductDetail] Main image loaded", {
                        src: images[activeImage],
                      })
                    }
                    onError={() =>
                      console.error("[ProductDetail] Main image failed", {
                        src: images[activeImage],
                      })
                    }
                  /> */}

                  {/* <img
                    src={images[activeImage]}
                    alt={product.name}

                  /> */}

                  <div className="relative w-full aspect-square overflow-hidden">
                    <img src={images[activeImage]} className="absolute inset-0 w-full h-full object-contain" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" alt="img not loaded" />
                  </div>
                </div>
              </div>

              {/* Details */}
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span className="text-sm font-semibold text-primary uppercase tracking-wide">
                    {product.brand}
                  </span>
                  <span className="text-xs text-gray-500 bg-light px-2 py-1 rounded">
                    {product.category}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl font-bold text-tertiary mb-4">
                  {product.name}
                </h1>

                <p className="text-gray-600 mb-8 leading-relaxed">
                  {product.description || "No description available."}
                </p>

                {images.length > 1 && (
                  <div className="mt-4 flex gap-3 overflow-x-auto">
                    {images.map((src, index) => (
                      <button
                        key={`${src}-${index}`}
                        type="button"
                        onClick={() => {
                          console.log("[ProductDetail] Thumbnail selected", {
                            index,
                            src,
                          });
                          setActiveImage(index);
                        }}
                        className={`relative shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${activeImage === index
                          ? "border-primary"
                          : "border-gray-200"
                          }`}
                      >
                        {/* <Image
                          src={src}
                          alt={`${product.name} ${index + 1}`}
                          fill
                          className="object-cover"
                          sizes="80px" 
                        /> */}

                        <img src={src} />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
