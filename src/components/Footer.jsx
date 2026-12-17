import Container from "react-bootstrap/Container";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <Container>
        <p className="text-light text-center m-0 py-3">
          IT School © {year} .Toate drepturile rezolvate
        </p>
      </Container>
    </footer>
  );
}
