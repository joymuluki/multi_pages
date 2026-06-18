function ProfileCard({ name, role, location, bio }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{role}</p>
      <p>{location}</p>
      <p>{bio}</p>
    </div>
  );
}

export default ProfileCard;