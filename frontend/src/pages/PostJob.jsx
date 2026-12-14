import React from "react";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api.js';
export default function PostJob() {
  const [form, setForm] = useState({ title: '', company: '', location: '', description: '', salary: '', skills: '' }); const [error, setError] = useState(''); const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(''); try { await api.post('/jobs', { ...form, skills: form.skills.split(',').map(x => x.trim()).filter(Boolean) }); alert('Job posted successfully'); navigate('/jobs'); } catch (err) { setError(err.response?.data?.message || 'Could not post job'); } };
  return <main className="auth-wrap"><form className="panel auth wide" onSubmit={submit}><h2>Post a new job</h2>{error && <p className="error">{error}</p>}{[['title','Job title'],['company','Company'],['location','Location'],['salary','Annual salary (INR)'],['skills','Skills (comma separated)']].map(([name,label]) => <label key={name}>{label}<input name={name} value={form[name]} onChange={change} required={['title','company','location'].includes(name)}/></label>)}<label>Job description<textarea name="description" rows="5" value={form.description} onChange={change} required/></label><button className="primary">Publish Job</button></form></main>;
}
