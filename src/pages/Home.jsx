import "./Home.css";
import Hero from "../components/Hero/Hero";
import FeatureCard from "../components/FeatureCard/FeatureCard";
import Benefits from "../components/Benefits/Benefits";
import features from "../data/features";

function Home() {
  return (
    <>
  <Hero />

  <section className="features-section">
  <h2>Why Choose TravelNest?</h2>

  <div className="feature-container">
    {features.map((feature) => (
      <FeatureCard
        key={feature.id}
        title={feature.title}
        description={feature.description}
      />
    ))}
  </div>
</section>
</>
  );
}

export default Home;