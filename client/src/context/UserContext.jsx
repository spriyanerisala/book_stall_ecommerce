/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useEffect } from "react";
import axios from "axios";
import {auth, googleProvider, signInWithPopup } from "../../../server/utils/firebase";


const UserContext = createContext();


const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";


export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) setUser(JSON.parse(storedUser));
    setLoading(false);
  }, []);


  const signup = async (formData) => {
    try {
      const res = await axios.post(`${API_URL}/api/auth/signup`, formData);
      const userData = res.data.user;
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      return res.data;
    } catch (err) {
      throw err.response?.data || { message: "Signup failed" };
    }
  };


  const login = async (formData) => {
    try {
      const res = await axios.post(`${API_URL}/api/auth/login`, formData);
      const userData = res.data.user;
      const token = res.data.token;
      
      localStorage.setItem("user", JSON.stringify(userData));
      localStorage.setItem("token",token);

      setUser({...userData,token});
      return res.data;
    } catch (err) {
      throw err.response?.data || { message: "Login failed" };
    }
  };

 
  const logout = async () => {
    try {
      if (user?.email) {
        await axios.post(`${API_URL}/api/auth/logout`, { email: user.email });
      }
    } catch (err) {
      console.warn("Logout API failed:", err.message);
    } finally {
      localStorage.removeItem("user");
      localStorage.removeItem("token");
      setUser(null);
    }
  };

  // --- Forgot Password ---
  const forgotPassword = async (email) => {
    try {
      const res = await axios.post(`${API_URL}/api/auth/forgot-password`, { email });
      console.log(res.data);
      return res.data;
    } catch (err) {
      throw err.response?.data || { message: "Forgot password failed" };
    }
  };

  // --- Reset Password ---
  const resetPassword = async (token, newPassword) => {
    try {
      const res = await axios.put(`${API_URL}/api/auth/reset-password/${token}`, { newPassword });
      console.log(res.data);
      return res.data;
    } catch (err) {
      throw err.response?.data || { message: "Reset password failed" };
    }
  };

  // --- Change Password (logged-in user) ---
  const changePassword = async (oldPassword, newPassword) => {
    try {
      // Include token in Authorization header
      const res = await axios.put(
        `${API_URL}/api/auth/change-password`,
        { oldPassword, newPassword },
        { headers: { Authorization: `Bearer ${user?.token}` } }
      );
      console.log(res.data);
      return res.data;
    } catch (err) {
      throw err.response?.data || { message: "Change password failed" };
    }
  };



  const  loginWithGoogle = async()=>{
    try{
      const result = await signInWithPopup(auth,googleProvider);
      const user= result.user;
      const idToken = await user.getIdToken();
      const res = await axios.post(`${API_URL}/api/auth/oauth-login`,{idToken});
      const userData = res.data.user;
      const token = res.data.token;

      localStorage.setItem("user",JSON.stringify(userData));
      localStorage.setItem("token",token);
      setUser({...userData,token});
      return {userData,token};

    }catch(err){
     console.error("Google login failed:", err);
    throw { message: "Google login failed" };
    }
  }

  return (
    <UserContext.Provider
      value={{
        user,
        loading,
        signup,
        login,
        logout,
        forgotPassword,
        resetPassword,
        changePassword,
        loginWithGoogle
      }}
    >
      {children}
    </UserContext.Provider>
  );
};

// --- Custom hook to use UserContext ---
export const useUser = () => useContext(UserContext);
