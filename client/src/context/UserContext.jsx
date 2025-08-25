import React from "react";
   
export const UserContext = React.createContext();

export function UserProvider({ children }) {
    const userData = {
        username: "John",
        avatar: "https://placedog.net/100/100",
        level: "platinum",
      };

    return (
        <UserContext.Provider value={userData}>
        {children} 
        {/* ✅ ใส่ children ให้ Consumer ภายนอกใช้ */}
        </UserContext.Provider>
  );
}