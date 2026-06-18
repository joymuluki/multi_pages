import ProfileCard from "../components/ProfileCard";
import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Amaya", role: "Data Analyst", location: "Nairobi", bio: "fascinated by data" },
  { id: 2, name: "Papaya", role: "System Administrator", location: "Mombasa", bio: "overseeing system activities " },
  { id: 3, name: "Quincy", role: "Frontend Developer", location: "Kisumu", bio: "Creating beuatiful user-friendly interfaces" },
  { id: 4, name: "Druski", role: "Software Engineer", location: "Nakuru", bio: "Passionate about writing clean, efficient code" },
  { id: 5, name: "Saraya", role: "Backend Developer", location: "Eldoret", bio: "Skilled in building robust backend systems" },
];

function Home() {
  return (
    <div className="page">
      <h1>Team Directory</h1>

      <div className="grid">
        {users.map((user) => (
          <div key={user.id} className="cardBox">
            <ProfileCard {...user} />

            <Link to={`/profile/${user.id}`}>
              View Profile
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;