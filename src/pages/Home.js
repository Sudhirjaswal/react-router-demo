import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <h1>Home Page</h1>

      <Link to="/about">Go to About Page</Link>
      <br />
      <Link to="/product/101">View Product 101</Link>
    </div>
  );
}

export default Home;
