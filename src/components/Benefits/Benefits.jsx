import "./Benefits.css";

function Benefits() {
  return (
    <section className="benefits">
      <h2>Why Travel With Us?</h2>

      <div className="benefits-container">
        <div className="benefit-box">
          <h3>Best Prices</h3>
          <p>Affordable tour packages with no hidden charges.</p>
        </div>

        <div className="benefit-box">
          <h3>Trusted Guides</h3>
          <p>Experienced and friendly guides for every destination.</p>
        </div>

        <div className="benefit-box">
          <h3>Safe Travel</h3>
          <p>Your safety and comfort are our highest priorities.</p>
        </div>
      </div>
    </section>
  );
}

export default Benefits;