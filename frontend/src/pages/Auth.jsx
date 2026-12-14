import React from "react";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
export default function Auth({ mode }) {
  const isRegister = mode === 'register'; const [form, setForm] = useState({ name: '', email: '', password: '', role: 'jobseeker', company: '' });
  const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const { login } = useAuth(); const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => { e.preventDefault(); setError(''); setBusy(true); try { const { data } = await api.post(`/auth/${isRegister ? 'register' : 'login'}`, form); login(data); navigate(data.user.role === 'employer' ? '/post-job' : '/jobs'); } catch (err) { setError(err.response?.data?.message || 'Could not connect to server'); } finally { setBusy(false); } };
  return <main className="auth-wrap"><form className="panel auth" onSubmit={submit}><h2>{isRegister ? 'Create your account' : 'Welcome back'}</h2><p>{isRegister ? 'Join CareerConnect today.' : 'Log in to continue.'}</p>{error && <div className="error">{error}</div>}{isRegister && <><label>Full name<input name="name" value={form.name} onChange={change} required/></label><label>Account type<select name="role" value={form.role} onChange={change}><option value="jobseeker">Job Seeker</option><option value="employer">Employer</option></select></label>{form.role === 'employer' && <label>Company name<input name="company" value={form.company} onChange={change}/></label>}</>}<label>Email<input type="email" name="email" value={form.email} onChange={change} required/></label><label>Password<input type="password" name="password" value={form.password} onChange={change} minLength="8" required/></label><button className="primary" disabled={busy}>{busy ? 'Please wait...' : isRegister ? 'Create Account' : 'Login'}</button><p className="muted">{isRegister ? 'Already registered?' : 'New to CareerConnect?'} <Link to={isRegister ? '/login' : '/register'}>{isRegister ? 'Login' : 'Create account'}</Link></p></form></main>;
}
