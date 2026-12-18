
import api from "./api"; //instance of axios

export class DealerService {

  // Fetch dealer information from the REST API
  static async getDealerInfo() {
    try {
      const response = await api.get("/api/dealers");
      return response.data;
    } catch (error) {
      console.error(
        "Error fetching dealer info:",
        error.response?.status,
        error.response?.data || error.message
      );

      throw error;
    }
  }
}
