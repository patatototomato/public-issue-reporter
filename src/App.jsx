import { useState, useEffect } from 'react';
const CATEGORIES = ['Street light', 'Pothole', 'Litter', 'Damaged facility', 'Other'];
export default function App() {
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('reports');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    localStorage.setItem('reports', JSON.stringify(reports));
  }, [reports]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  function openForm() {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0]);
    setShowForm(true);
  }
   function openEditForm(report) {
    setEditingId(report.id);
    setTitle(report.title);
    setDescription(report.description);
    setCategory(report.category);
    setShowForm(true);
  }
  function handleSubmit(event) {        // CREATE: save a new report when the form is submitted
    event.preventDefault();         // stop the page from reloading
if (title.trim() === '') {
      alert('Please enter a title');
      return;
    }
    if (editingId) {
      setReports(
        reports.map((r) =>
          r.id === editingId ? { ...r, title: title, description: description, category: category } : r
        )
      );
    } else {
const newReport = {
      id: Date.now(), // unique id based on the current time
      title: title,
      description: description,
      category: category,
      status: 'Open',
      createdAt: new Date().toLocaleString(),
    };
   setReports([newReport, ...reports]);
    setShowForm(false);
  }
    function toggleStatus(id) {
    setReports(
      reports.map((r) =>
        r.id === id ? { ...r, status: r.status === 'Open' ? 'Resolved' : 'Open' } : r
      )
    );
  }
     function deleteReport(id) {
    if (window.confirm('Delete this report? This cannot be undone.')) {
      setReports(reports.filter((r) => r.id !== id));
    }
  }
  // ----- Form screen -----
  if (showForm) {
    return (
      <main>
        <h1>New report</h1>
        <form onSubmit={handleSubmit}>
          <p>
            <label>
              Title
              <br />
              <input value={title} onChange={(e) => setTitle(e.target.value)} />
            </label>
          </p>
          <p>
            <label>
              Description
              <br />
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} />
            </label>
          </p>
          <p>
            <label>
              Category
              <br />
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </label>
          </p>
          <button type="submit">Save</button>
          <button type="button" onClick={() => setShowForm(false)}>Cancel</button>
        </form>
      </main>
    );
  }
   // ----- List screen (READ) -----
  return (
    <main>
      <h1>Issue Reporter</h1>
      <p>Report broken street lights, potholes, litter and more.</p>
      <button onClick={openForm}>+ New report</button>
      {reports.length === 0 && <p>No reports yet.</p>}
      {reports.map((report) => (
        <div key={report.id}>
          <h2>{report.title}</h2>
          <p>{report.category} | {report.status} | {report.createdAt}</p>
          <p>{report.description}</p>
        </div>
      ))}
    </main>
  );
}
