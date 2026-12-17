import Footer from "./Footer";
import Header from "./Header";
import "./Layout.css";

export default function Layout(props) {
  return (
    <div className="Layout">
      <Header />
      <main>{props.children}</main>
      <Footer />
    </div>
  );
}
