import axios from 'axios';

/* ================= AXIOS INSTANCE ================= */
const api = axios.create({
  baseURL: 'https://modern-mahal-api.onrender.com/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/* ================= TYPES (FROM YOUR API) ================= */

export interface ProductImage {
  id: string;
  media_url: string;
  media_type: string;
  variant_id: string | null;
  display_order: number;
}

export interface ProductVariantAttribute {
  colour: string;
  finish: string;
  weight_capacity: string;
}

export interface ProductVariant {
  id: string;
  mrp: number;
  sub_code: string;
  status: string;
  attributes: ProductVariantAttribute[];
}

export interface ProductReviews {
  avg_rating: number;
  total_reviews: number;
  five_star: number;
  four_star: number;
  three_star: number;
  two_star: number;
  one_star: number;
}

export interface Product {
  id: string;
  product_name: string;
  brand: string;
  brand_image: string;
  product_code: string;
  description: string;
  segment: string;
  warranty: string;
  product_category: string[];
  segments: string[];
  product_attributes: {
    colours: string[];
    finishes: string[];
    weight_capacities: string[];
  };
  variants: ProductVariant[];
  images: ProductImage[];
  highlights: string[];
  reviews: ProductReviews;
}

/* ================= API CALL ================= */

export const getProductById = async (
  productId: string
): Promise<Product> => {
  try {
    const response = await api.get(
      `/products/${productId}`
    );

    // API structure: { message, data }
    return response.data.data;
  } catch (error) {
    console.error('❌ Failed to fetch product', error);
    throw error;
  }
};
