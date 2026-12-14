import React from "react";
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
export default function Navbar() {
  const { user, logout } = useAuth(); const navigate = useNavigate();
  const signOut = () => { logout(); navigate('/'); };
  return <nav className="nav"><Link className="brand" to="/">CareerConnect</Link><div className="navlinks"><Link to="/jobs">Browse Jobs</Link>{user?.role === 'employer' && <><Link to="/post-job">Post a Job</Link><Link to="/received">Applicants</Link></>}{user?.role === 'jobseeker' && <Link to="/applications">My Applications</Link>}{user ? <><span className="welcome">Hi, {user.name}</span><button className="small secondary" onClick={signOut}>Logout</button></> : <><Link to="/login">Login</Link><Link className="small primary" to="/register">Sign Up</Link></>}</div></nav>;
}
