import { useState } from "react";
import "./ContactForm.css";

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    destination: "",
    travelStyle: "",
    interests: [],
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleInterestChange = (e) => {
    const { value, checked } = e.target;

    let updatedInterests = [...formData.interests];

    if (checked) {
      updatedInterests.push(value);
    } else {
      updatedInterests = updatedInterests.filter(
        (item) => item !== value
      );
    }

    setFormData({
      ...formData,
      interests: updatedInterests,
    });
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    }

    if (!formData.phone) {
      newErrors.phone = "Phone number is required";
    }

    if (!formData.date) {
      newErrors.date = "Travel date is required";
    }

    if (!formData.destination) {
      newErrors.destination = "Please select destination type";
    }

    if (!formData.travelStyle) {
      newErrors.travelStyle = "Please select travel style";
    }

    if (!formData.message) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };


  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      setSuccess(true);

      setFormData({
        name: "",
        email: "",
        phone: "",
        date: "",
        destination: "",
        travelStyle: "",
        interests: [],
        message: "",
      });
    }
  };


  const handleReset = () => {
    setFormData({
      name: "",
      email: "",
      phone: "",
      date: "",
      destination: "",
      travelStyle: "",
      interests: [],
      message: "",
    });

    setErrors({});
    setSuccess(false);
  };


  return (
    <>
      {success && (
        <p className="success-message">
          Your enquiry has been submitted successfully!
        </p>
      )}

      <form className="contact-form" onSubmit={handleSubmit}>

        <h2>Plan Your Trip</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}


        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}


        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={formData.phone}
          onChange={handleChange}
        />
        {errors.phone && <p className="error">{errors.phone}</p>}


        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
        />
        {errors.date && <p className="error">{errors.date}</p>}


        <select
          name="destination"
          value={formData.destination}
          onChange={handleChange}
        >
          <option value="">Select Destination Type</option>
          <option value="Beach">Beach</option>
          <option value="Mountain">Mountain</option>
          <option value="Heritage">Heritage</option>
          <option value="International">International</option>
        </select>

        {errors.destination && (
          <p className="error">{errors.destination}</p>
        )}


        <div>
          <h4>Travel Style</h4>

          <label>
            <input
              type="radio"
              name="travelStyle"
              value="Solo"
              onChange={handleChange}
            />
            Solo
          </label>

          <label>
            <input
              type="radio"
              name="travelStyle"
              value="Family"
              onChange={handleChange}
            />
            Family
          </label>

          <label>
            <input
              type="radio"
              name="travelStyle"
              value="Group"
              onChange={handleChange}
            />
            Group
          </label>

          {errors.travelStyle && (
            <p className="error">{errors.travelStyle}</p>
          )}

        </div>


        <div>
          <h4>Interests</h4>

          <label>
            <input
              type="checkbox"
              value="Adventure"
              onChange={handleInterestChange}
            />
            Adventure
          </label>

          <label>
            <input
              type="checkbox"
              value="Sightseeing"
              onChange={handleInterestChange}
            />
            Sightseeing
          </label>

          <label>
            <input
              type="checkbox"
              value="Food Tours"
              onChange={handleInterestChange}
            />
            Food Tours
          </label>

          <label>
            <input
              type="checkbox"
              value="Wildlife"
              onChange={handleInterestChange}
            />
            Wildlife
          </label>

        </div>


        <textarea
          name="message"
          placeholder="Your Query"
          value={formData.message}
          onChange={handleChange}
        />

        {errors.message && (
          <p className="error">{errors.message}</p>
        )}


        <button type="submit">
          Submit
        </button>

        <button
          type="button"
          onClick={handleReset}
        >
          Reset
        </button>

      </form>
    </>
  );
}

export default ContactForm;