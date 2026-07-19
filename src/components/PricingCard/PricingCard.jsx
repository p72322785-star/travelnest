import "./PricingCard.css";

function PricingCard({ plan, price, features }) {
  return (
    <div className="pricing-card">

      <h3>{plan}</h3>

      <h2>{price}</h2>

      <ul>
        {features.map((item, index) => (
          <li key={index}>
            {item}
          </li>
        ))}
      </ul>

      <button>
        Choose Plan
      </button>

    </div>
  );
}

export default PricingCard;