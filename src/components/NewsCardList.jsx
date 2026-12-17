import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import Container from "react-bootstrap/Container";
import NewsCard from "./NewsCard";

export default function NewsCardList(props) {
  const { newsList } = props;
  //newsList va fi pasat ca props catre paginile care vor folosi newscard precum Home!
  return (
    <Container>
      <Row>
        {newsList.map((news) => {
          return (
            <Col xs={12} md={6} lg={4} className="mb-4" key={news.id}>
              <NewsCard
                newsId={news.id}
                imgSrc={news.thumbnail}
                title={news.title}
                description={news.description}
              />
            </Col>
          );
        })}
      </Row>
    </Container>
  );
}
