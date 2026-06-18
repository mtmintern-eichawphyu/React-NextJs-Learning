// src/lib/api.js

const BASE_URL = typeof window !== 'undefined' ? '' : 'http://localhost:3000';

export const api = {
  async getProducts() {
    const res = await fetch(`${BASE_URL}/api/products`);
    return res.json();
  },

  async getProductById(id) {
    const res = await fetch(`${BASE_URL}/api/products/${id}`);
    if (!res.ok) throw new Error("Failed to fetch product");
    return res.json();
  },

  async updateProduct(id, productData) {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    return res.json();
  },

  async createProduct(productData) {
    const res = await fetch(`${BASE_URL}/api/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productData),
    });
    return res.json();
  },

  async deleteProduct(id) {
    const res = await fetch(`${BASE_URL}/api/products/${id}`, {
      method: "DELETE",
    });
    return res.json();
  },

  async recordUsage(productId, quantity) {
    const res = await fetch(`${BASE_URL}/api/usage`, { // သီးခြား route တစ်ခု ခေါ်ပါ
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, quantity }),
    });
    if (!res.ok) throw new Error("Failed to record usage");
    return res.json();
  },
};

