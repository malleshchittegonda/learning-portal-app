import Navbar from '../components/Navbar';
import { Link } from 'react-router-dom';

export default function Home() {
  const courses = [
    {
      title: 'React Basics',
      description: 'Learn React from scratch',
    },
    {
      title: 'JavaScript',
      description: 'Master Modern JavaScript',
    },
    {
      title: 'HTML & CSS',
      description: 'Complete Frontend Foundation',
    },
  ];

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Available Courses</h1>

        <div className="cards">
          {courses.map((course, index) => (
            <div className="card" key={index}>
              <h2>{course.title}</h2>

              <p>{course.description}</p>

              <Link to="/course">
                <button>Watch Course</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
