import React from "react";
import ReactDOM from "react-dom/client";
import Home from "./components/Home";
import Restaurant from "./components/Restaurant";
import { BrowserRouter, Routes, Route } from "react-router";
import RestaurantMenu from "./components/RestaurantMenu";
import Search from "./components/Search";
import RestHeader from "./components/RestHeader";
import SecondHome from "./components/SecondHome";
import { Provider } from "react-redux";
import { Store } from "./Stored/store";
import CartPage from "./components/CartPage";

function App() {
  return (
    <>
    <Provider store={Store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route element={<SecondHome></SecondHome>}>
            <Route path="/restaurant" element={<Restaurant />} />
            <Route path="/city/delhi/:id" element={<RestaurantMenu />} />
            <Route path="/city/delhi/:id/search" element={<Search></Search>}></Route>
          </Route>
          <Route path="/checkout" element={<CartPage></CartPage>}></Route>
        </Routes>
      </BrowserRouter>
    </Provider>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
