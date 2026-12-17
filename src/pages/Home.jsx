import Layout from "../components/Layout";
import { Container } from "react-bootstrap";
import useFetch from "../utils/hooks/useFetch";
import { getNewsCategoriesEndpoint } from "../api/endpoints";
import { getNewsList } from "../api/adaptors";
import { Link } from "react-router-dom";
import NewsCardList from "../components/NewsCardList";

export default function Home() {
  //generam endpointuri pt categoriile de stiri
  const technologyNewsEndpoint = getNewsCategoriesEndpoint("technology", 1, 8);

  const footballNewsEndpoint = getNewsCategoriesEndpoint("football", 1, 8);

  const technologyData = useFetch(technologyNewsEndpoint);

  const footballData = useFetch(footballNewsEndpoint);

  const adaptedTechnologyData = getNewsList(technologyData);
  const adaptedFootballData = getNewsList(footballData);

  return (
    <Layout>
      <section className="tech">
        <Container>
          <h1>Tech</h1>
          <NewsCardList newsList={adaptedTechnologyData} />
          <p>
            Vezi toate stiriile de tehnologie in sectiunea
            <Link to="/cateogory/technology"></Link>
          </p>
        </Container>
      </section>
      <section className="football">
        <Container>
          <h1>Football</h1>
          <NewsCardList newsList={adaptedFootballData} />
          <p>
            Vezi toate stiriile de tehnologie in sectiunea
            <Link to="/cateogory/football"></Link>
          </p>
        </Container>
      </section>

      <section className="favorites">
        <Container>
          <h1>Favorites</h1>
        </Container>
      </section>
    </Layout>
  );
}
