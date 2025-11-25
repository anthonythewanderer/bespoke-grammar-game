import { useState, useEffect } from "react";

export interface UserInfo {
  name: string;
  gender: "masculine" | "feminine";
}

export const useUserInfo = () => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Only access storage on client side to prevent hydration mismatch
    if (typeof window === 'undefined') {
      setIsLoading(false);
      return;
    }

    // Check localStorage first (persistent), then sessionStorage (session-only)
    const storedInfo = localStorage.getItem("user-info") || sessionStorage.getItem("user-info");
    if (storedInfo) {
      try {
        setUserInfo(JSON.parse(storedInfo));
      } catch (error) {
        console.error("Error parsing user info:", error);
        localStorage.removeItem("user-info");
        sessionStorage.removeItem("user-info");
      }
    }
    setIsLoading(false);
  }, []);

  const updateUserInfo = (info: UserInfo) => {
    if (typeof window === 'undefined') return;

    // Update in whichever storage currently has the data
    if (localStorage.getItem("user-info")) {
      localStorage.setItem("user-info", JSON.stringify(info));
    } else if (sessionStorage.getItem("user-info")) {
      sessionStorage.setItem("user-info", JSON.stringify(info));
    } else {
      // Default to localStorage if neither has data
      localStorage.setItem("user-info", JSON.stringify(info));
    }
    setUserInfo(info);
  };

  const clearUserInfo = () => {
    if (typeof window === 'undefined') return;

    localStorage.removeItem("user-info");
    sessionStorage.removeItem("user-info");
    setUserInfo(null);
  };

  return { userInfo, updateUserInfo, clearUserInfo, isLoading };
};
