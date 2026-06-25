/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Product {
  id: string;
  name: string;
  description?: string;
  price: number | string | null; // number or "Consultar"
  priceLabel?: string;
  category: string;
  subcategory?: string;
  badge?: string;
  tags?: string[];
  popular?: boolean;
  image?: string;
}

export interface Category {
  id: string;
  name: string;
  iconName: string; // Name of Lucide icon
}

export interface CartItem {
  product: Product;
  quantity: number;
  notes?: string;
}
