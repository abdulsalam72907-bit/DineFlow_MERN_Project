import { useEffect, useState } from 'react';

const API = 'http://localhost:5000/api/menu';

export default function App() {
  const [records, setRecords] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [notice, setNotice] = useState('Welcome. Add your first item below.');

  async function loadRecords() {
    try {
      const response = await fetch(API);
      setRecords(await response.json());
    } catch {
      setNotice('Start the backend server to connect to the database.');
    }
  }

  useEffect(() => { loadRecords(); }, []);

  async function addRecord(event) {
    event.preventDefault();
    try {
      const response = await fetch(API, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, description })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message);
      setTitle('');
      setDescription('');
      setNotice('Saved successfully.');
      loadRecords();
    } catch (error) {
      setNotice(error.message || 'Could not save this item.');
    }
  }

  async function removeRecord(id) {
    await fetch(`${API}/${id}`, { method: 'DELETE' });
    loadRecords();
  }

  return <main className="page">
    <nav><a className="brand" href="#">DineFlow<span>.</span></a><span className="nav-note">A MERN stack portfolio project</span></nav>
    <section className="hero">
      <div><p className="eyebrow">FULL STACK WEB APPLICATION</p><h1>Make room<br/><em>for better.</em></h1><p className="intro">A clean, practical experience designed around everyday tasks.</p><div className="notice">{notice}</div></div>
      <div className="hero-art"><span>YOUR IDEAS</span><strong>✦</strong><small>organized in one place</small></div>
    </section>
    <section className="workspace">
      <div className="section-head"><div><p className="eyebrow">WORKSPACE</p><h2>Manage your items</h2></div><span>{records.length} items</span></div>
      <form onSubmit={addRecord}><input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="Give your item a title"/><textarea value={description} onChange={e=>setDescription(e.target.value)} placeholder="Add a short description"/><button type="submit">Add item ↗</button></form>
      <div className="record-list">{records.map(record=><article className="record" key={record._id}><div><h3>{record.title}</h3><p>{record.description}</p></div><button className="delete" onClick={()=>removeRecord(record._id)}>Remove</button></article>)}{records.length===0 && <p className="empty">Your saved items will show up here.</p>}</div>
    </section>
    <footer><span>© DineFlow</span><span>Built with React, Express and MongoDB.</span></footer>
  </main>;
}
