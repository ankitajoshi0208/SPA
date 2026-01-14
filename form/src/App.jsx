import { useState } from "react";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    name: "",
    class: "",
    uid: "",
    section: "",
    hobby: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!form.name) newErrors.name = "Name required";
    if (!form.class || isNaN(form.class))
      newErrors.class = "Class must be a number";
    if (!form.uid || form.uid.length < 5)
      newErrors.uid = "UID min 5 characters";
    if (!form.section || form.section.length !== 1)
      newErrors.section = "Section is 1 letter";
    if (!form.hobby) newErrors.hobby = "Hobby required";

    if (Object.keys(newErrors).length === 0) {
      alert("Form submitted!");
      console.log(form);
    } else {
      setErrors(newErrors);
    }
  };

  const handleReset = () => {
    setForm({ name: "", class: "", uid: "", section: "", hobby: "" });
    setErrors({});
  };

  return (
    <div className="container">
      <form onSubmit={handleSubmit} className="form">
        <h1>Student Form</h1>

        {["name", "class", "uid", "section", "hobby"].map((field) => (
          <div key={field} className="form-group">
            <label>{field.charAt(0).toUpperCase() + field.slice(1)}:</label>
            <input
              type="text"
              name={field}
              value={form[field]}
              onChange={handleChange}
            />
            {errors[field] && <span className="error">{errors[field]}</span>}
          </div>
        ))}

        <div className="button-group">
          <button type="submit">Submit</button>
          <button type="button" onClick={handleReset}>
            Reset
          </button>
        </div>
      </form>
    </div>
  );
}

export default App;
