import React from "react";
import { UserContext, UserProvider } from "../context/UserContext.jsx";

function AppHeader() {
  const user = React.useContext(UserContext);
  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>
      <h2>สวัสดีคุณ {user.username}</h2>
    </div>
  );
}

export default AppHeader;
