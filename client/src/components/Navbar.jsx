import { Link } from 'react-router-dom';

const Navbar = ({ user, onLogout }) => {
  return (
    <header className="navbar">
      <div className="brand">
        <Link to="/">HireFlowFinder</Link>
      </div>
      <nav>
        <Link to="/jobs">Jobs</Link>
        {user?.role === 'employer' && <Link to="/employer">Employer</Link>}
        {user?.role === 'candidate' && <Link to="/candidate">Candidate</Link>}
        {!user && (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
        {user && <button className="link-button" onClick={onLogout}>Logout</button>}
      </nav>
    </header>
  );
};

export default Navbar;
