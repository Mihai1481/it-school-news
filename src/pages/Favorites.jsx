import Layout from "../components/Layout";
import { Container } from "react-bootstrap";
import { useContext } from "react";
import { FavoritesContext } from "../store/Favorites/context";
import NewsCardList from "../components/NewsCardList";

export default function Favorite() {
  //extragem din state ul global produsele favorite
  const { favoritesState } = useContext(FavoritesContext);
  const { products } = favoritesState;

  return (
    <Layout>
      <Container className="my-5">
        <h1 className="mb-5 pt-3">Stirile tale favorite</h1>
        {/* afisam produsele favorite pe ecran */}
        {products.length === 0 ? (
          <p>Nu ai nicio stire favorita</p>
        ) : (
          <NewsCardList newsList={products} hasCloseButton />
        )}
      </Container>
    </Layout>
  );
}
