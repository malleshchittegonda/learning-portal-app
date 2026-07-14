import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <h2>🎓 Learning Portal</h2>

      <div>
        <Link to="/">Home</Link>
        <Link to="/course">Course</Link>
      </div>
    </nav>
  );
}
