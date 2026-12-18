import api from './api';

const PMS_REST_API_URL = "/api/products";


export class ProductService {

// Fetch all products
static async getProducts() {
  try {
    const response = await api.get(PMS_REST_API_URL);
    return response;
  } catch (error) {
    console.error("Failed to fetch products:", error.message || error);
    // Re-throw the error so the calling component can handle it (e.g., show an error message in the UI)
    throw error;
  }
}

// Create a product
  static createProduct(product) {
    return api.post(PMS_REST_API_URL, product);
  }
   
  // Fetch a product by ID
  static getProductById(productId) {
    return api.get(`${PMS_REST_API_URL}/${productId}`);
  }

  // Update a product
  static updateProduct(product, productId) {
    return api.put(
      `${PMS_REST_API_URL}/${productId}`,
      product
    );
  }

  // Delete a product
  static deleteProduct(productId) {
    return api.delete(`${PMS_REST_API_URL}/${productId}`
    );
  }

  // Search products by name
  static async searchProductByName(name) {
    try {
      const response = await api.get(`${PMS_REST_API_URL}/search`, {
        params: { name }
      });

      return response.data;
    } catch (error) {
      console.error(
        "Error searching for products:",
        error.response?.status,
        error.response?.data || error.message
      );

      throw error;
    }
  }
}