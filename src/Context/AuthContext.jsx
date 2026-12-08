import React, { createContext, useEffect, useState } from 'react'
import { getUserDataApi } from '../Services/authServices';

export const AuthContext = createContext();

export default function AuthContextProvider({children}) {
  const [isLoggedIn, setIsLoggedIn] = useState(localStorage.getItem('token') != null);
  const [userData, setUserData] = useState(null);

  async function getLoggedUserData() {
    const response = await getUserDataApi(); 
    if (response?.success && response?.data?.user) {
      setUserData(response.data.user);
    }
  }

  useEffect(() => {
    if (isLoggedIn) {
      getLoggedUserData();
    }
  }, [isLoggedIn]);

  return (
    <AuthContext.Provider value={{isLoggedIn, setIsLoggedIn, userData, setUserData, getLoggedUserData}}>
      {children}
    </AuthContext.Provider>
  );
}
