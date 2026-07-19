import "./GuideCard.css";

function GuideCard({ photo, name, expertise, bio }) {
  return (
    <div className="guide-card">

      <img 
        src={photo}
        alt={name}
      />

      <h3>{name}</h3>

      <h4>{expertise}</h4>

      <p>{bio}</p>

    </div>
  );
}

export default GuideCard;