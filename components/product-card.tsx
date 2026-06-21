'use client';

import { Product } from '@/lib/api';
// import Image from 'next/image';
import Link from 'next/link';
// import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  // const imageSrc = product.images?.[0] || '/placeholder-product.jpg';



  const imageSrc = product.images?.[0] || '/placeholder.svg';

  if (process.env.NODE_ENV === 'development') {
    console.log('[ProductCard] render', {
      id: product.id,
      name: product.name,
      imageSrc,
      imageCount: product.images?.length ?? 0,
    });
  }

  return (
    <Link href={`/products/${product.id}`}>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col">
        {/* Image Container */}
        <div className="relative w-full aspect-square bg-light overflow-hidden">

          {/* image path: {imageSrc} */}
          {/* <Image
            src={imageSrc}
            alt={product.name}
            fill
            className="object-cover hover:scale-1ss05 transition-transform duration-300"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            // unoptimized
          /> */}
          <div className="relative w-full aspect-square overflow-hidden">
            <img src={imageSrc} className="absolute inset-0 w-full h-full object-cover" sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"/>
          </div>
          {/* C:\Users\Tarun\Desktop\projects\shree{imageSrc} */}
        </div>

        {/* Content */}
        <div className="p-4 flex-1 flex flex-col">
          {/* Brand & Category */}
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-primary uppercase tracking-wide">
              {product.brand}
            </span>
            <span className="text-xs text-gray-500 bg-light px-2 py-1 rounded">
              {product.category}
            </span>
          </div>

          {/* Name */}
          <h3 className="font-semibold text-tertiary text-lg mb-2 line-clamp-2">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-sm text-gray-600 mb-4 line-clamp-2 flex-1">
            {product.description}
          </p>

          {/* Price & Button */}
          {/* <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <span className="text-xl font-bold text-primary">
              ${product.price || '99.99'}
            </span>
            <button className="p-2 bg-primary text-white rounded-full hover:bg-secondary transition-colors">
              <ShoppingCart className="w-5 h-5" />
            </button>
          </div> */}
        </div>
      </div>
    </Link>
  );
}
