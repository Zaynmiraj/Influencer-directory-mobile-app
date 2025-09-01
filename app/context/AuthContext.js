const { createContext, useContext, useEffect, useState } = require("react");
import axios from "axios";
import * as SecureStore from "expo-secure-store";

export const Api = axios.create({
  baseURL: "https://wisecode.vercel.app",
});

const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(false);

  //load token from local storage
  const loadToken = async () => {
    try {
      setLoading(true);
      const getToken = await SecureStore.getItemAsync("token");
      if (getToken) {
        setToken(JSON.parse(getToken));
      }
    } catch (error) {
    } finally {
      setLoading(false);
    }
  };
  const loadUser = async () => {
    try {
      setLoading(true);
      const getUser = await SecureStore.getItemAsync("user");
      if (getUser) {
        setUser(JSON.parse(getUser));
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const StoreToken = async (token) => {
    await SecureStore.setItemAsync("token", JSON.stringify(token));
    setToken(token);
  };
  const StoreUser = async (user) => {
    await SecureStore.setItemAsync("user", JSON.stringify(user));
    setUser(user);
  };

  const Auth = async () => {
    try {
      setLoading(true);
      const response = await Api.get("/auth/me", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response?.status === 200) {
        setUser(response.data);
      }
    } catch (error) {
      setUser(null);
      setToken(null);
      await SecureStore.deleteItemAsync("user");
      await SecureStore.deleteItemAsync("token");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadToken();
    loadUser();
  }, []);

  useEffect(() => {
    if (token) {
      Auth();
    }
  }, [token]);

  return (
    <AuthContext.Provider
      value={{ user, setUser, token, setToken, StoreToken, StoreUser, loading }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within a AuthProvider");
  }
  return context;
};

export default AuthProvider;
