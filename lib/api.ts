const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
const IMAGE_BASE_URL =
  process.env.NEXT_PUBLIC_IMAGE_BASE_URL || 'http://127.0.0.1:5000';

/** Normalize API/DB image paths to backend URLs the /images route can serve. */
// export function normalizeProductImageUrl(img: string): string {
//   if (!img) return '/placeholder.svg';

//   let path = img.replace(/\\/g, '/');

//   // Fix legacy broken URLs: /images//product_images/1/1.jpeg
//   const legacyMatch = path.match(
//     /\/images\/+\/?product_images\/(.+)$/i
//   );
//   if (legacyMatch) {
//     return `${IMAGE_BASE_URL}/images/${legacyMatch[1]}`;
//   }

//   if (path.startsWith('http')) {
//     try {
//       const { pathname } = new URL(path);
//       path = pathname;
//     } catch {
//       return path;
//     }
//   }

//   path = path.replace(/^\/+/, '');

//   // Already normalized (e.g. images/12/1.jpeg from the API)
//   if (path.startsWith('images/')) {
//     return `${IMAGE_BASE_URL}/${path}`;
//   }

//   if (path.startsWith('product_images/')) {
//     path = path.slice('product_images/'.length);
//   }

//   if (!path) return '/placeholder.svg';
//   return `${IMAGE_BASE_URL}/images/${path}`;
// }

// export function normalizeProductImages(product: Product): Product {
//   return {
//     ...product,
//     images: product.images?.map(normalizeProductImageUrl) ?? [],
//   };
// }

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  images: string[];
  price?: number;
}

export function mapBackendProduct(item: any): Product {
  if (Array.isArray(item)) {
    return {
      id: String(item[0]),
      name: item[1] || '',
      brand: item[2] || '',
      category: item[3] || '',
      description: item[4] || '',
      images: Array.isArray(item[5]) ? item[5] : [],
    };
  }
  return item as Product;
}

export async function fetchProducts(): Promise<Product[]> {
  const url = `${API_BASE_URL}/api/products`;
  console.log('[API] fetchProducts', { url });

  try {
    const response = await fetch(url);
    console.log('[API] fetchProducts response', {
      url,
      status: response.status,
      ok: response.ok,
    });

    if (!response.ok) throw new Error('Failed to fetch products');

    const data = await response.json();
    console.log('[API] fetchProducts data raw count', {
      count: Array.isArray(data) ? data.length : 0,
    });
    
    if (Array.isArray(data)) {
      return data.map(mapBackendProduct);
    }
    return [];
  } catch (error) {
    console.error('[API] fetchProducts error', { url, error });
    return [];
  }
}



export async function fetchProductById(id: string): Promise<Product | null> {
  const url = `${API_BASE_URL}/api/products/${id}`;
  console.log('[API] fetchProductById', { id, url });

  try {
    const response = await fetch(url);
    console.log('[API] fetchProductById response', {
      id,
      url,
      status: response.status,
      ok: response.ok,
    });

    if (!response.ok) throw new Error('Failed to fetch product');

    const data = await response.json();
    // Backend might return an array of arrays, or a single array, or an object
    let rawProduct = data;
    if (Array.isArray(data) && Array.isArray(data[0])) {
      rawProduct = data[0];
    } else if (Array.isArray(data) && typeof data[0] !== 'object' && !Array.isArray(data[0])) {
      rawProduct = data;
    }
    
    const product = mapBackendProduct(rawProduct);

    console.log('[API] fetchProductById data', {
      id,
      found: Boolean(product),
      images: product?.images,
    });

    return product;
  } catch (error) {
    console.error('[API] fetchProductById error', { id, url, error });
    return null;
  }
}

export function getUniqueBrands(products: Product[]): string[] {
  return Array.from(new Set(products.map(p => p.brand))).sort();
}

export function getUniqueCategories(products: Product[]): string[] {
  return Array.from(new Set(products.map(p => p.category))).sort();
}

export function filterProducts(
  products: Product[],
  {
    search = '',
    brands = [],
    categories = [],
  }: {
    search?: string;
    brands?: string[];
    categories?: string[];
  }
): Product[] {
  return products.filter(product => {
    const matchesSearch =
      search === '' ||
      product.name.toLowerCase().includes(search.toLowerCase()) ||
      product.description.toLowerCase().includes(search.toLowerCase());

    const matchesBrand = brands.length === 0 || brands.includes(product.brand);
    const matchesCategory =
      categories.length === 0 || categories.includes(product.category);

    return matchesSearch && matchesBrand && matchesCategory;
  });
}
