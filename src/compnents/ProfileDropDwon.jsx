import { Link } from "react-router-dom";

export default function ProfileDropDwon() {
  return (
    <div>
      <div
        style={{
          position: "absolute",
          top: "50px",
          right: "0",
          background: "white",
          border: "1px solid #ddd",
          padding: "10px",
          width: "150px",
          hover: {
            cursor: "pointer",
            color: "blue",
          },
        }}
      >
        <Link to="/profile" style={{ textDecoration: "none", color: "black" }}>
          Profile
        </Link>
        <p className="mt-3">Settings</p>
        <p>Logout</p>
      </div>
    </div>
  );
}
