import "./PackageCard.css";

function PackageCard({ destination, duration, groupSize, price }) {
  return (
    <div className="package-card">
      <h3>{destination}</h3>

      <p>Duration: {duration}</p>

      <p>Group Size: {groupSize}</p>

      <h4>{price}</h4>

      <button>
        Book Now
      </button>
    </div>
  );
}

export default PackageCard;