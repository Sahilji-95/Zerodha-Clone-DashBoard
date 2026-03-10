import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function ProfilePage() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3002/me").then((res) => {
      setUser(res.data);
    });
  }, []);

  return (
    <div>
      <h1>Profile Page</h1>

      <div className="row mt-5 p-5">
        <div className="col-4"></div>
        <div className="col-4">
          <div class="card" style={{ width: "25rem", height: "25rem" }}>
            <div class="card-body">
              <h5 class="card-title text-center mb-5">
                Welcome {user?.firstName}
              </h5>
              <h6 class="card-subtitle mb-2">First Name : </h6>
              <p class="card-text text-muted">{user?.firstName}</p>
              <h6 class="card-subtitle mb-2">Last Name : </h6>
              <p class="card-text text-muted">{user?.lastName}</p>
              <h6 class="card-subtitle mb-2">Email : </h6>
              <p class="card-text text-muted">{user?.email}</p>
              <Link to="/editprofile">
                <button className="btn btn-primary">Edit Profile</button>
              </Link>
            </div>
          </div>
        </div>
        <div className="col-4"></div>
      </div>
    </div>
  );
}
