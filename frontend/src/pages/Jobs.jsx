import React from "react";
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
export default function Jobs() {
  const [jobs, setJobs] = useState([]); const [search, setSearch] = useState(''); const [location, setLocation] = useState(''); const [error, setError] = useState(''); const { user } = useAuth();
  const load = async () => { try { const { data } = await api.get('/jobs', { params: { search, location } }); setJobs(data); setError(''); } catch { setError('Unable to load jobs. Check that the backend is running.'); } };
  useEffect(() => { load(); }, []);
  const apply = async id => { if (!user) return alert('Please log in as a job seeker to apply.'); try { const { data } = await api.post(`/applications/${id}`, {}); alert(data.message); } catch (e) { alert(e.response?.data?.message || 'Application failed'); } };
  return <main className="container"><div className="page-heading"><div><p className="eyebrow">OPPORTUNITIES</p><h1>Explore jobs</h1><p>Find roles that match your skills and goals.</p></div></div><form className="searchbar" onSubmit={e => { e.preventDefault(); load(); }}><input placeholder="Job title, company or skill" value={search} onChange={e => setSearch(e.target.value)}/><input placeholder="Location" value={location} onChange={e => setLocation(e.target.value)}/><button className="primary">Search</button></form>{error && <p className="error">{error}</p>}<div className="job-grid">{jobs.map(job => <article className="panel job" key={job._id}><div className="job-top"><div className="company-icon">{job.company?.[0]?.toUpperCase()}</div><span className="tag">{job.location}</span></div><h3>{job.title}</h3><p className="muted">{job.company}</p><p className="description">{job.description}</p><div className="skills">{job.skills?.map(s => <span key={s}>{s}</span>)}</div><div className="job-bottom"><span>{job.salary ? `₹${job.salary.toLocaleString('en-IN')}` : 'Salary not specified'}</span><button className="primary small" onClick={() => apply(job._id)}>Apply</button></div></article>)}</div>{jobs.length === 0 && !error && <div className="empty">No jobs found. Try a different search.</div>}</main>;
}
