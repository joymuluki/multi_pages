import { useParams } from "react-router-dom";

const users = [
  { id: 1, name: "Amaya", role: "Data Analyst", location: "Nairobi", bio: "fascinated by data" },
  { id: 2, name: "Papaya", role: "System Administrator", location: "Mombasa", bio: "overseeing system activities " },
  { id: 3, name: "Quincy", role: "Frontend Developer", location: "Kisumu", bio: "Creating beuatiful user-friendly interfaces" },
  { id: 4, name: "Druski", role: "Software Engineer", location: "Nakuru", bio: "Passionate about writing clean, efficient code" },
  { id: 5, name: "Saraya", role: "Backend Developer", location: "Eldoret", bio: "Skilled in building robust backend systems" },
];

function Profile() {
  const { id } = useParams();

  const user = users.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <div className="page">
        <h2>User not found</h2>
      </div>
    );
  }

  return (
    <div className="profile">
      <h1>{user.name}</h1>
      <p><b>Role:</b> {user.role}</p>
      <p><b>Location:</b> {user.location}</p>
      <p>{user.bio}</p>
    </div>
  );
}

export default Profile;