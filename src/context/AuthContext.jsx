import { createContext,useContext,useState,useCallback } from "react";

import AuthService from "../service/AuthService";

/*
This is the central place to manage username, JWT, login status, 
registration, login, and logout. 
Other components can access the same state through the useAuth() hook.
*/
const AuthContext = createContext(null); //Create instance of Context API

export function AuthProvider({ children }) {

    //store current JWt Token
  const [token, setToken] = useState(
    () => localStorage.getItem("jwtToken")
  );

  //Store email of logged-in dealer
  const [username, setUsername] = useState(
    () => localStorage.getItem("username")
  );

  // Returns true when a token exists, or false when a token doesn't exists
  const isLoggedIn = useCallback(() => {
    return Boolean(token);
  }, [token]);

  // Register a dealer.
  const register = async (registerRequest) => {
    return await AuthService.register(registerRequest);
  };

  // Login and store authentication details.
  const login = async (loginRequest) => {
    const response = await AuthService.login(loginRequest);

    localStorage.setItem("jwtToken", response.token);
    localStorage.setItem("username", loginRequest.email);

    if (response.expiresIn > 0) {
      localStorage.setItem(
        "tokenExpiry",
        String(Date.now() + Number(response.expiresIn))
      );
    }

    setToken(response.token);
    setUsername(loginRequest.email);

    return response;
  };

  // Logout and request server-side revocation.
  const logout = async () => {
    try {
      if (token) {
        await AuthService.logout();
      }
    } finally {
      // Clear local state even if the server request fails.
      localStorage.removeItem("jwtToken");
      localStorage.removeItem("username");
      localStorage.removeItem("tokenExpiry");

      setToken(null);
      setUsername(null);
    }
  };

  const value = {
    token,
    username,
    isLoggedIn,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider"
    );
  }

  return context;
}

