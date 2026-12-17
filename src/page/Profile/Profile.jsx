
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../components/store/authSlice";
import { useNavigate } from "react-router-dom";
import "./profile.css";

export default function Profile() {
  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  if (!user) return null;

  return (
    <section className="profile_page">
      <div className="profile_container">
        <img
          src={user.image}
          alt={user.firstName}
          className="profile_image"
        />

        <h2>
          {user.firstName} {user.lastName}
        </h2>

        <p>{user.email}</p>
        <p>Username: {user.username}</p>
        <p>Gender: {user.gender}</p>

        <button className="btn" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </section>
  );
}
