import "./Testimonial.css";

function Testimonial({ name, review }) {
  return (
    <div className="testimonial-card">
      <h3>{name}</h3>

      <p>
        "{review}"
      </p>
    </div>
  );
}

export default Testimonial;