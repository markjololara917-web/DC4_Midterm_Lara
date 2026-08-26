import { useState } from "react";
import { useNavigate } from "react-router-dom";
import events from "../data/events";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    event: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (form.name.trim() === "") {
      newErrors.name = "Name is required.";
    } else if (form.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
    }

    if (form.email.trim() === "") {
      newErrors.email = "Email is required.";
    } else if (!form.email.includes("@")) {
      newErrors.email = "Please enter a valid email containing @.";
    }

    if (form.event === "") {
      newErrors.event = "Event selection is required.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      navigate("/confirmation", {
        state: {
          name: form.name,
          event: form.event,
        },
      });
    }
  };

  return (
    <section className="register-page">
      <div className="register-header">
        <span className="section-label">GET STARTED</span>

        <h1>Register for an Event</h1>

        <p>
          Fill in your details below to reserve your spot.
        </p>
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Full Name</label>

          <input
            id="name"
            type="text"
            name="name"
            placeholder="Enter your full name"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? "input-error" : ""}
          />

          {errors.name && (
            <p className="error">{errors.name}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email Address</label>

          <input
            id="email"
            type="text"
            name="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? "input-error" : ""}
          />

          {errors.email && (
            <p className="error">{errors.email}</p>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="event">Select Event</label>

          <select
            id="event"
            name="event"
            value={form.event}
            onChange={handleChange}
            className={errors.event ? "input-error" : ""}
          >
            <option value="">Choose an event</option>

            {events.map((event) => (
              <option key={event.id} value={event.title}>
                {event.title}
              </option>
            ))}
          </select>

          {errors.event && (
            <p className="error">{errors.event}</p>
          )}
        </div>

        <button type="submit" className="submit-button">
          Complete Registration
          <span>→</span>
        </button>
      </form>
    </section>
  );
}

export default Register;