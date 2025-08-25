import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import React from "react";
import "./App.css";

import HomePage from "./pages/HomePage.jsx";
import ViewProductPage from "./pages/ViewProductPage.jsx";
import { UserContext, UserProvider } from "./context/UserContext.jsx";

export const UserDataContext = React.createContext();

function App() {
  // const userData = {
  //   username: "John",
  //   avatar: "https://placedog.net/100/100",
  //   level: "platinum",
  // };

  return (
    <div className="App">
      <UserProvider>
        <Router>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product/view/:id" element={<ViewProductPage />} />
          </Routes>
        </Router>
      </UserProvider>
    </div>
  );
}

export default App;
