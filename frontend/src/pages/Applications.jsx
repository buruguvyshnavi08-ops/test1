import React from "react";
import { useEffect, useState } from 'react';
import api from '../services/api.js';
export default function Applications({ received = false }) {
  const [items, setItems] = useState([]); const [error, setError] = useState('');
  const load = async () => { try { const { data } = await api.get(`/applications/${received ? 'received' : 'mine'}`); setItems(data); } catch (e) { setError(e.response?.data?.message || 'Could not load applications'); } };
  useEffect(() => { load(); }, []);
  const update = async (id, status) => { try { await api.patch(`/applications/${id}`, { status }); load(); } catch (e) { alert(e.response?.data?.message || 'Update failed'); } };
  return <main className="container"><h1>{received ? 'Applicants' : 'My applications'}</h1>{error && <p className="error">{error}</p>}<div className="list">{items.map(item => <article className="panel application" key={item._id}><div><h3>{item.job?.title || 'Job no longer available'}</h3><p className="muted">{item.job?.company} · {item.job?.location}</p>{received && <p>Applicant: {item.applicant?.name} ({item.applicant?.email})</p>}</div><div className="application-actions"><span className={`status ${item.status}`}>{item.status}</span>{received && <><button className="small primary" onClick={() => update(item._id, 'accepted')}>Accept</button><button className="small secondary" onClick={() => update(item._id, 'rejected')}>Reject</button></>}</div></article>)}</div>{items.length === 0 && !error && <p className="empty">No applications to display yet.</p>}</main>;
}
