import { create } from 'zustand';
import { Product } from '@/types';
import { INITIAL_PRODUCTS } from '@/data/mock-products';

interface ProductState {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Product;
  placeBid: (productId: number, bidAmount: number) => { success: boolean; message: string };
  makeOffer: (productId: number, offerAmount: number) => { success: boolean; message: string };
  getProductById: (id: number) => Product | undefined;
}

export const useProductStore = create<ProductState>((set, get) => ({
  products: INITIAL_PRODUCTS,
  addProduct: (productData) => {
    const newId = Date.now();
    const newProduct: Product = {
      ...productData,
      id: newId,
    };
    set((state) => ({
      products: [newProduct, ...state.products],
    }));
    return newProduct;
  },
  placeBid: (productId: number, bidAmount: number) => {
    const product = get().products.find((p) => p.id === productId);
    if (!product) return { success: false, message: 'Product not found.' };

    const minBid = product.price + 5;
    if (bidAmount < minBid) {
      return {
        success: false,
        message: `Your bid must be at least $${minBid.toFixed(2)}.`,
      };
    }

    set((state) => ({
      products: state.products.map((p) =>
        p.id === productId
          ? {
              ...p,
              price: bidAmount,
              bids: (p.bids || 0) + 1,
            }
          : p
      ),
    }));

    return {
      success: true,
      message: `High bid of $${bidAmount.toFixed(2)} placed successfully!`,
    };
  },
  makeOffer: (productId: number, offerAmount: number) => {
    const product = get().products.find((p) => p.id === productId);
    if (!product) return { success: false, message: 'Product not found.' };

    return {
      success: true,
      message: `Offer of $${offerAmount.toFixed(2)} transmitted to seller ${product.seller}.`,
    };
  },
  getProductById: (id: number) => {
    return get().products.find((p) => p.id === id);
  },
}));
