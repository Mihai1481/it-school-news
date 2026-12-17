import { Link } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { removeFromFavorites } from "../store/Favorites/actions";
import { FavoritesContext } from "../store/Favorites/context";
import { useContext } from "react";

export default function NewsCard(props) {
  // extragem prima data dispatch ul care modifica stateul aferent stirilor favorite

  const { favoritesDispatch } = useContext(FavoritesContext);
  //extragem proprietatile de interes
  const { newsId, imgSrc, title, description, hasCloseButton } = props;

  //cele de mai sus vor fi pasate prin props catre newsCardList

  function handleRemoveFromFavorites(id) {
    //apelam actiunea de stergere de la favorite
    const actionResult = removeFromFavorites(id);
    favoritesDispatch(actionResult);
  }

  return (
    <Card className="NewsCard h-100 d-flex justify-content-between align-items-center">
      {/* caracterul / din id il deruteaza pe router astfel */}
      <Link to={`/news/${encodeURIComponent(newsId)}`}>
        <Card.Img variant="top" src={imgSrc} />
        <Card.Body>
          <Card.Title>{title}</Card.Title>
          <Card.Text>{description}</Card.Text>
        </Card.Body>
      </Link>

      {/* daca avem buton de eliminare de la favorite il afisam */}
      {/* {hasCloseButton ? (
        <Button onClick={handleRemoveFromFavorites}></Button>
      ) : (
        <></>
      )} */}
      {hasCloseButton && (
        <Button
          variant="light"
          onClick={() => {
            handleRemoveFromFavorites(newsId);
          }}
        >
          <span className="material-icons text-dark">close</span>
        </Button>
      )}
    </Card>
  );
}
