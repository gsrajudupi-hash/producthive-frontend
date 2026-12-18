
import api from "./api"; //instance of axios

class AuthService {
  
  async register(registerRequest) {
    const response = await api.post(
      "/api/auth/register",
      registerRequest
    );

    return response.data;
  }

  async login(loginRequest) {
    const response = await api.post(
      "/api/auth/login",
      loginRequest
    );

    return response.data;
  }

  async logout() {
    const response = await api.post("/api/auth/logout");
    return response.data;
  }
}

const authService = new AuthService();

export default authService;
