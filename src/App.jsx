import { useState, useEffect } from 'react';
import CameraCapture from './CameraCapture.jsx';
const CATEGORIES = [
  'Street light',
  'Pothole',
  'Pavement',
  'Traffic sign',
  'Litter',
  'Fly-tipping',
  'Graffiti',
  'Flooding',
  'Park & bench',
  'Bus stop',
  'Abandoned vehicle',
  'Other',
];
// An icon for each category, shown on cards, filters and the form
const ICONS = {
  'Street light': '💡',
  'Pothole': '🕳️',
  'Pavement': '🚶',
  'Traffic sign': '🚦',
  'Litter': '🗑️',
  'Fly-tipping': '🛋️',
  'Graffiti': '🎨',
  'Flooding': '🌊',
  'Park & bench': '🌳',
  'Bus stop': '🚏',
  'Abandoned vehicle': '🚗',
  'Other': '📌',
};
// Get the icon for a category (old reports may use a category that is no longer in the list)
function iconFor(category) {
  return ICONS[category] || '📌';
}

export default function App() {
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('reports');
    return saved ? JSON.parse(saved) : [];
  });
  useEffect(() => {
    try {
      localStorage.setItem('reports', JSON.stringify(reports));
    } catch (err) {
      alert('Storage is full. Please delete some old reports.');
    }
  }, [reports]);
  const [showForm, setShowForm] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [title, setTitle] = useState('');
  const [filter, setFilter] = useState('All'); 
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [coords, setCoords] = useState(null); 
  const [locationMsg, setLocationMsg] = useState('');
  const [photo, setPhoto] = useState(null);  

function getLocation() {
    if (!navigator.geolocation) {
      setLocationMsg('Location is not supported on this device');
      return;
    }
  setLocationMsg('Getting location...');
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setCoords({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationMsg('');
      },
      (error) => {
        setLocationMsg('Could not get location: ' + error.message);
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  }

  function openForm() {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0]);
    setPhoto(null);
    setCoords(null);
    setShowForm(true);
    getLocation(); 
  }
  
   function openEditForm(report) {
    setEditingId(report.id);
    setTitle(report.title);
    setDescription(report.description);
    setCategory(report.category);
    setPhoto(report.photo || null);
    setCoords(report.coords);
    setLocationMsg(''); 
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
           r.id === editingId ? { ...r, title: title, description: description, category: category, coords: coords, photo: photo } : r
        )
      );
    } else {
      
const newReport = {
      id: Date.now(), // unique id based on the current time
      title: title,
      description: description,
      category: category,
      photo: photo,
      coords: coords,
      status: 'Open',
      createdAt: new Date().toLocaleString(),
    };
   setReports([newReport, ...reports]);
    }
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

 async function shareReport(report) {
    let text = report.category + ': ' + report.title;
    if (report.description) text += '\n' + report.description;
    if (report.coords) {
      text += '\nLocation: https://www.openstreetmap.org/?mlat=' +
        report.coords.latitude + '&mlon=' + report.coords.longitude;
    }
if (navigator.share) {
      try {
        await navigator.share({ title: 'Issue report: ' + report.title, text: text });
      } catch (err){}       
    } else {
      alert('Sharing is not supported on this device');
    }
  }

  
  const visibleReports = filter === 'All' ? reports : reports.filter((r) => r.category === filter);
  const openCount = reports.filter((r) => r.status === 'Open').length;
  const resolvedCount = reports.length - openCount;


  if (showCamera) {
    return (
      <CameraCapture
        onClose={() => setShowCamera(false)}
        onCapture={(newPhoto) => {
          setPhoto(newPhoto);
          setShowCamera(false);
        }}
      />
    );
  }

  // ----- Form screen -----
 if (showForm) {
    return (
      <main>
        {/* Top bar with a back button */}
        <header className="form-header">
          <button type="button" className="back" onClick={() => setShowForm(false)}>‹ Back</button>
          <h1>{editingId ? 'Edit report' : 'New report'}</h1>
        </header>

        <form className="form" onSubmit={handleSubmit}>
          {/* Controlled inputs: the value comes from state, onChange updates state */}
          <label className="field">
            Title
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Street light not working"
            />
          </label>

          <label className="field">
            Description
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is wrong and where exactly?"
            />
          </label>

          <label className="field">
            Category
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>{iconFor(c)} {c}</option>
              ))}
            </select>
          </label>

          {/* Photo: a dashed box before a photo is taken, a preview after */}
          <div className="field">
            <span className="field-label">Photo</span>
            {photo ? (
              <>
                <img src={photo} alt="Issue" className="preview" />
                <div className="row">
                  <button type="button" className="btn-outline" onClick={() => setShowCamera(true)}>Retake photo</button>
                  <button type="button" className="btn-outline grey" onClick={() => setPhoto(null)}>Remove</button>
                </div>
              </>
            ) : (
              <button type="button" className="photo-placeholder" onClick={() => setShowCamera(true)}>
                <span className="placeholder-icon">📷</span>
                Tap to take a photo
              </button>
            )}
          </div>

          {/* Location shown in a small box with an Update button */}
          <div className="field">
            <span className="field-label">Location</span>
            <div className="location-box">
              <span className="location-icon">📍</span>
              <span className="location-text">
                {coords
                  ? coords.latitude.toFixed(5) + ', ' + coords.longitude.toFixed(5)
                  : locationMsg || 'Not captured'}
              </span>
              <button type="button" className="link-button" onClick={getLocation}>Update</button>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-primary">Save report</button>
            <button type="button" className="btn-outline grey" onClick={() => setShowForm(false)}>Cancel</button>
          </div>
        </form>
      </main>
    );
  }

  // ----- List screen (READ) -----
  return (
    <main>
      {/* Header with app logo, title and report counts */}
      <header className="app-header">
        <div className="brand">
          <span className="logo">📍</span>
          <div>
            <h1>Issue Reporter</h1>
            <p>Help keep your neighbourhood safe and clean. Report public issues with a photo and your exact location.</p>
          </div>
        </div>
        <div className="stats">
          <div><strong>{reports.length}</strong><span>Total</span></div>
          <div><strong>{openCount}</strong><span>Open</span></div>
          <div><strong>{resolvedCount}</strong><span>Resolved</span></div>
        </div>
      </header>

      {/* Category filter buttons; the selected one gets the "active" style */}
      <nav className="filters">
        {['All', ...CATEGORIES].map((c) => (
          <button
            key={c}
            className={filter === c ? 'chip active' : 'chip'}
            onClick={() => setFilter(c)}
          >
            {c === 'All' ? 'All' : iconFor(c) + ' ' + c}
          </button>
        ))}
      </nav>

      {/* Empty state when there is nothing to show */}
      {visibleReports.length === 0 && (
        <div className="empty">
          <div className="empty-icon">🏙️</div>
          <h2>No reports here yet</h2>
          <p>Tap the + button to report your first issue.</p>
        </div>
      )}

      {/* One card for each report in the chosen category */}
      {visibleReports.map((report) => (
        <article className="card" key={report.id}>
          {report.photo && <img src={report.photo} alt={report.title} className="card-photo" />}

          <div className="card-body">
            <div className="card-top">
              <h2>{report.title}</h2>
              <span className={report.status === 'Open' ? 'badge open' : 'badge resolved'}>
                {report.status}
              </span>
            </div>

            <p className="meta">{iconFor(report.category)} {report.category} · {report.createdAt}</p>
            {report.description && <p className="desc">{report.description}</p>}

            {/* Location with a link to the map */}
            {report.coords ? (
              <a
                className="location-link"
                href={`https://www.openstreetmap.org/?mlat=${report.coords.latitude}&mlon=${report.coords.longitude}#map=18/${report.coords.latitude}/${report.coords.longitude}`}
                target="_blank"
                rel="noreferrer"
              >
                📍 {report.coords.latitude.toFixed(5)}, {report.coords.longitude.toFixed(5)} · View map
              </a>
            ) : (
              <p className="meta">📍 No location</p>
            )}
          </div>

          {/* Action buttons for each report */}
          <div className="card-actions">
            <button className="btn-small primary" onClick={() => toggleStatus(report.id)}>
              {report.status === 'Open' ? 'Mark resolved' : 'Reopen'}
            </button>
            <button className="btn-small" onClick={() => openEditForm(report)}>Edit</button>
            <button className="btn-small" onClick={() => shareReport(report)}>Share</button>
            <button className="btn-small danger" onClick={() => deleteReport(report.id)}>Delete</button>
          </div>
        </article>
      ))}

      {/* Floating "+" button to create a new report */}
      <button className="fab" onClick={openForm} aria-label="New report">+</button>
    </main>
  );
}
