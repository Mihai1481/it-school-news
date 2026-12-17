import { useParams } from "react-router-dom";
import Layout from "../components/Layout";
import { Container } from "react-bootstrap";
import "./NewsDetails.css";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import useFetch from "../utils/hooks/useFetch";
import { getNewsDetailsEndpoint } from "../api/endpoints";
import { getNewsDetails } from "../api/adaptors";
import Button from "react-bootstrap/Button";
import { getFormattedDate } from "../utils/date";
import { useContext } from "react";
import { addToFavorites } from "../store/Favorites/actions";
import { FavoritesContext } from "../store/Favorites/context";

export default function NewsDetails() {
  let { newsId } = useParams();

  const { favoritesDispatch } = useContext(FavoritesContext);

  newsId = decodeURIComponent(newsId);
  const newsDetailsEndpoints = getNewsDetailsEndpoint(newsId);
  const newsDetails = useFetch(newsDetailsEndpoints);
  const adaptedNewsDetails = getNewsDetails(newsDetails);

  const { title, description, image, date, author, content, thumbnail } =
    adaptedNewsDetails;

  const formatedDate = getFormattedDate(date);

  function handleAddToFavorites(product) {
    //apelam actiunea de stergere de la favorite
    const actionResult = addToFavorites(product);
    favoritesDispatch(actionResult);
  }

  return (
    <Layout>
      <Container className="NewsDetails my-5">
        <Row className="d-flex justify-content-center">
          <Col xs={12} lg={8}>
            <h1 className="pt-3 mb-5">{title}</h1>
            <p className="fw-bold">{description}</p>
            <div
              dangerouslySetInnerHTML={{ __html: image }}
              className="mb-4"
            ></div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <p>{author}</p>
              <p className="mb-0">{formatedDate}</p>
            </div>
            <Button
              onClick={() => {
                //construim payload ul actiunii si apelam functia care trimite actiunea catre reducer
                handleAddToFavorites({
                  id: newsId,
                  thumbnail,
                  title,
                  description,
                  hasCloseButton: true,
                });
              }}
            >
              Adaugă la favorite
            </Button>
            <div dangerouslySetInnerHTML={{ __html: content }}></div>
          </Col>
        </Row>
      </Container>
    </Layout>
  );
}
