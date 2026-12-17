import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Page404 from "./pages/Page404";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "./pages/Home";
import NewsDetails from "./pages/NewsDetails";
import NewsCategory from "./pages/NewsCategory";
import Favorites from "./pages/Favorites";
//importam ce tine de state management
import { useReducer } from "react";
import { FavoritesContext } from "./store/Favorites/context";
import { initialState, favoritesReducer } from "./store/Favorites/reducer";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    errorElement: <Page404 />,
  },
  {
    path: "/favorites",
    element: <Favorites />,
  },
  {
    path: "/category/:categoryId",
    element: <NewsCategory />,
  },
  {
    path: "/news/:newsId",
    element: <NewsDetails />,
  },
]);

function App() {
  //initializam reducerul pentru produse/stiri favorite

  const [favoritesState, favoritesDispatch] = useReducer(
    favoritesReducer,
    initialState,
  );

  //cream obiectul ce va fi pasat ca valoare contextului
  const favoritesContextValue = {
    favoritesState: favoritesState,
    favoritesDispatch: favoritesDispatch,
  };

  return (
    <div className="App">
      {/* pasam stateul global si dispatch ul catre intreaga aplicatie */}
      <FavoritesContext.Provider value={favoritesContextValue}>
        <RouterProvider router={router}></RouterProvider>
      </FavoritesContext.Provider>
    </div>
  );
}

export default App;
