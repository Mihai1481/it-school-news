import BootstrapPagination from "react-bootstrap/Pagination";
import { useNavigate } from "react-router-dom";
import "./Pagination.css";

function Pagination(props) {
  let { active, baseUrl } = props;

  let navigate = useNavigate();

  if (!active) {
    active = 1;
  }

  let items = [];

  for (let number = 1; number <= 5; number++) {
    items.push(
      <BootstrapPagination.Item
        key={number}
        //propul active va avea valoarea true daca pagina curenta este cea activa
        active={number === Number(active)}
        //daca pagina este activa ii adaugam un id pentru stilizare
        id={active ? "pagination-active" : null}
        onClick={() => {
          //la click pe buton navigam catre noua pagina
          navigate(`${baseUrl}?page=${number}`);
          //si scrolam inapoi in varful paginii
          window.scrollTo({
            top: 0,
            behavior: "smooth",
          });
        }}
      >
        {number}
      </BootstrapPagination.Item>,
    );
  }
  return (
    <div className="d-flex justify-content-center">
      {/* pe ecran afisam itemii paginatiei impachetati de componenta BootstrapPagination */}
      <BootstrapPagination className="Pagination">{items}</BootstrapPagination>
    </div>
  );
}

export default Pagination;
