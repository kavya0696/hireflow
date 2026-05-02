import { useEffect, useState } from 'react';
import api from '../api';

const EmployerDashboard = ({ user }) => {
  const [jobs, setJobs] = useState([]);
  const [form, setForm] = useState({ title: '', company: user?.company || '', location: '', type: 'Full-time', salary: '', description: '' });
  const [message, setMessage] = useState('');

  const loadJobs = async () => {
    try {
      const { data } = await api.get('/api/jobs/my');
      setJobs(data);
    } catch (error) {
      setJobs([]);
    }
  };

  useEffect(() => {
    if (user) loadJobs();
  }, [user]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await api.post('/api/jobs', form);
      setMessage('Job posted successfully.');
      setForm({ ...form, title: '', location: '', salary: '', description: '' });
      loadJobs();
    } catch (error) {
      setMessage(error.response?.data?.message || 'Unable to create job');
    }
  };

  return (
    <section>
      <div className="section-header">
        <h2>Employer Dashboard</h2>
      </div>
      <div className="grid-list">
        <div className="card">
          <h3>Post a new job</h3>
          <form onSubmit={handleSubmit} className="dashboard-form">
            <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Job title" required />
            <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} placeholder="Company name" required />
            <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} placeholder="Location" required />
            <input value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} placeholder="Type" />
            <input value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} placeholder="Salary range" />
            <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Job description" required />
            <button type="submit">Create Job</button>
          </form>
          {message && <p className="info-text">{message}</p>}
        </div>
        <div className="card">
          <h3>Your posted jobs</h3>
          {jobs.map((job) => (
            <div key={job._id} className="job-card mini">
              <h4>{job.title}</h4>
              <p>{job.location}</p>
            </div>
          ))}
          {!jobs.length && <p>No posted jobs yet.</p>}
        </div>
      </div>
    </section>
  );
};

export default EmployerDashboard;
