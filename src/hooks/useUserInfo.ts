import { useState, useEffect } from "react";

export interface UserInfo {
  name: string;
  gender: "masculine" | "feminine";
}

export const useUserInfo = () => {
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);

  useEffect(() => {
    const storedInfo = localStorage.getItem("user-info");
    if (storedInfo) {
      try {
        setUserInfo(JSON.parse(storedInfo));
      } catch (error) {
        console.error("Error parsing user info:", error);
        localStorage.removeItem("user-info");
      }
    }
  }, []);

  const updateUserInfo = (info: UserInfo) => {
    localStorage.setItem("user-info", JSON.stringify(info));
    setUserInfo(info);
  };

  const clearUserInfo = () => {
    localStorage.removeItem("user-info");
    setUserInfo(null);
  };

  return { userInfo, updateUserInfo, clearUserInfo };
};
