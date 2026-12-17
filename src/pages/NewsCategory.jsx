import { useParams, useSearchParams } from "react-router-dom";
import Layout from "../components/Layout";
import { Container } from "react-bootstrap";
import useFetch from "../utils/hooks/useFetch";
import { getNewsCategoriesEndpoint } from "../api/endpoints";
import NewsCardList from "../components/NewsCardList";
import { getNewsList } from "../api/adaptors";
import Pagination from "../components/Pagination";

export default function NewsCategory() {
  // extragem parametrul venit din url

  const { categoryId } = useParams();

  // extragem query paramul din url

  let [queryParams] = useSearchParams();

  let currentPage = queryParams.get("page");
  // daca nu avem query param page in url , inseamna ca suntem pe prima pagina

  if (!currentPage) {
    currentPage = 1;
  }

  // generam endpoint ul pentru categoria curenta

  const newsCategoriesEndpoint = getNewsCategoriesEndpoint(
    categoryId,
    currentPage,
  );

  const news = useFetch(newsCategoriesEndpoint);

  const adaptedNewsList = getNewsList(news);

  let title = "";

  switch (categoryId) {
    case "technology":
      title = "Tech";
      break;

    case "football":
      title = "Football";
      break;

    default:
      break;
  }

  return (
    <Layout>
      <Container>
        <h1 className="mb-5 pt-3">{title}</h1>
        <NewsCardList newsList={adaptedNewsList}></NewsCardList>
        {/* afisam paginatia */}
        <Pagination
          active={currentPage}
          baseUrl={`/category/${categoryId}`}
        ></Pagination>
      </Container>
    </Layout>
  );
}
