import GuideCard from "../components/GuideCard/GuideCard";
import guides from "../data/guides";
import "./About.css";

function About() {
  return (
    <div className="about-page">

      <h1>About TravelNest</h1>

      <section className="mission-section">

        <h2>Our Mission</h2>

        <p>
          Our mission is to make travel simple, comfortable, and memorable
          by providing amazing destinations and personalized experiences.
        </p>

      </section>


      <section className="vision-section">

        <h2>Our Vision</h2>

        <p>
          We aim to become a trusted travel partner for explorers around
          the world by creating meaningful journeys.
        </p>

      </section>


      <h2>Meet Our Expert Guides</h2>

      <div className="guides-container">

        {guides.map((guide) => (
          <GuideCard
            key={guide.id}
            photo={guide.photo}
            name={guide.name}
            expertise={guide.expertise}
            bio={guide.bio}
          />
        ))}

      </div>


      <section className="timeline">

        <h2>Our Journey</h2>

        <div>
          <h3>2020</h3>
          <p>TravelNest was founded with a vision to simplify travel.</p>
        </div>

        <div>
          <h3>2022</h3>
          <p>Expanded services and introduced customized tour packages.</p>
        </div>

        <div>
          <h3>2025</h3>
          <p>Became a trusted travel platform for thousands of travelers.</p>
        </div>

      </section>


    </div>
  );
}

export default About;