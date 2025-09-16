import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <section className="hero">
        <h1>Welcome to KrishiFarmakul</h1>
        <p>Empowering Farmers with Smart Tools & Insights</p>
        <Link to="/features" className="btn">Explore Features</Link>
      </section>

      <section>
        <h2>Why KrishiFarmakul?</h2>
            </section>
    </>
  );
}
