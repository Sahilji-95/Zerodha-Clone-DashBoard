import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function EditProfilePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
  });

  useEffect(() => {
    axios
      .get("http://localhost:3002/me", {
        withCredentials: true,
      })
      .then((res) => {
        setFormData({
          firstName: res.data.firstName,
          lastName: res.data.lastName,
          email: res.data.email,
        });
      });
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    console.log("clicking");
    e.preventDefault();

    try {
      const res = await axios.put(
        "http://localhost:3002/user/editprofile",
        formData,
        {
          withCredentials: true,
        },
      );

      if (res.data.success) {
        alert("Updated successfully");

        navigate("/profile");
      }
    } catch (error) {
      console.log(error);
      alert("Update failed");
    }
  };

  return (
    <div className="row g-3">
      <form onSubmit={handleSubmit}>
        <div className="col">
          <label htmlFor="formGroupExampleInput" className="form-label">
            First Name
          </label>
          <input
            type="text"
            className="form-control"
            aria-label="First name"
            value={formData.firstName}
            name="firstName"
            required
            onChange={handleChange}
          />
        </div>
        <div className="col">
          <label htmlFor="formGroupExampleInput" className="form-label">
            Last Name
          </label>
          <input
            type="text"
            className="form-control"
            aria-label="Last name"
            value={formData.lastName}
            name="lastName"
            required
            onChange={handleChange}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="formGroupExampleInput" className="form-label">
            Email
          </label>
          <input
            type="email"
            className="form-control"
            id="formGroupExampleInput"
            value={formData.email}
            name="email"
            required
            onChange={handleChange}
          />
        </div>
        <div className="row">
          <div className="col">
            <button type="submit" className="btn btn-primary">
              Update
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default EditProfilePage;
