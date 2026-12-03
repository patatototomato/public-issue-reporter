import { useState } from 'react';// Import useState from React.
const CATEGORIES = ['Street light', 'Pothole', 'Litter', 'Damaged facility', 'Other'];
export default function App() {
  const [reports, setReports] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  function openForm() {
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0]);
    setShowForm(true);
  }
