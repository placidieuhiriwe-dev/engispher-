import FeaturedProducts from "../components/FeaturedProducts";
import Hero from "../components/Hero";
import Services from "../components/Services";

function Home({ onAddToCart }) {
  return (
    <main id="home">
      <Hero />
      <Services />
      <FeaturedProducts onAddToCart={onAddToCart} />
    </main>
  );
}

export default Home;
