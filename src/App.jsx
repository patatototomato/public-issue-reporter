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
        <h1>{editingId ? 'Edit report' : 'New report'}</h1>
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

          <p><strong>Photo:</strong></p>
          {photo && <img src={photo} alt="Issue" className="photo" />}
          <button type="button" onClick={() => setShowCamera(true)}>
            {photo ? 'Retake photo' : 'Take photo'}
          </button>
          {photo && (
            <button type="button" className="grey" onClick={() => setPhoto(null)}>Remove photo</button>
          )}

          
           <p>
            <strong>Location: </strong>
            {coords
              ? coords.latitude.toFixed(5) + ', ' + coords.longitude.toFixed(5)
              : locationMsg || 'Not captured'}
          </p>
          <button type="button" onClick={getLocation}>Update location</button>
          <br />
          
          <button type="submit">Save</button>
          <button type="button"  className="grey" onClick={() => setShowForm(false)}>Cancel</button>
        </form>
      </main>
    );
  }
   // ----- List screen (READ) -----
  return (
    <main>
      <h1>Issue Reporter</h1>
      <p>Report broken street lights, potholes, litter and more.</p>
      
<p className="stats">
        {reports.length} reports · {openCount} open · {resolvedCount} resolved
      </p>
      
      <button onClick={openForm}>+ New report</button>

<nav className="filters">
        {['All', ...CATEGORIES].map((c) => (
          <button
            key={c}
            className={filter === c ? 'chip active' : 'chip'}
            onClick={() => setFilter(c)}
          >
            {c}
          </button>
        ))}
      </nav>
      
      {visibleReports.length === 0 && <p>No reports here yet.</p>}
      {visibleReports.map((report) => (
        <div key={report.id}>
          {report.photo && <img src={report.photo} alt={report.title} className="photo" />}
          <h2>{report.title}</h2>
          <p>{report.category} | {report.status} | {report.createdAt}</p>
          <p>{report.description}</p>

{report.coords ? (
            <p>
              <a
                href={`https://www.openstreetmap.org/?mlat=${report.coords.latitude}&mlon=${report.coords.longitude}#map=18/${report.coords.latitude}/${report.coords.longitude}`}
                target="_blank"
                rel="noreferrer"
              >
                📍 {report.coords.latitude.toFixed(5)}, {report.coords.longitude.toFixed(5)} (view map)
              </a>
            </p>
          ) : (
            <p>No location</p>
          )}

          {/* Action buttons for each report */}
          <button onClick={() => toggleStatus(report.id)}>
            {report.status === 'Open' ? 'Mark resolved' : 'Reopen'}
          </button>
          <button onClick={() => openEditForm(report)}>Edit</button>
          <button onClick={() => shareReport(report)}>Share</button>
          <button className="delete" onClick={() => deleteReport(report.id)}>Delete</button>
        </div>
      ))}
    </main>
  );
}
