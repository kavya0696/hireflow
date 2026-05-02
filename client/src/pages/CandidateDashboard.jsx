import { useEffect, useState } from 'react';
import api from '../api';

const CandidateDashboard = ({ user, updateUser }) => {
  const [profile, setProfile] = useState({ name: user?.name || '', company: user?.company || '', website: user?.website || '' });
  const [applications, setApplications] = useState([]);
  const [message, setMessage] = useState('');

  const loadApplications = async () => {
    const { data } = await api.get('/api/applications/me');
    setApplications(data);
  };

  useEffect(() => {
    loadApplications();
  }, []);

  const handleSave = async (event) => {
    event.preventDefault();
    try {
      const { data } = await api.put('/api/auth/me', profile);
      updateUser(data);
      setMessage('Profile updated successfully.');
    } catch (error) {
      setMessage('Unable to update profile.');
    }
  };

  return (
    <section>
      <div className="section-header">
        <h2>Candidate Dashboard</h2>
      </div>
      <div className="grid-list">
        <div className="card">
          <h3>Profile</h3>
          <form onSubmit={handleSave} className="dashboard-form">
            <input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} placeholder="Name" required />
            <input value={profile.company} onChange={(e) => setProfile({ ...profile, company: e.target.value })} placeholder="Current company" />
            <input value={profile.website} onChange={(e) => setProfile({ ...profile, website: e.target.value })} placeholder="Website" />
            <button type="submit">Save Profile</button>
          </form>
          {message && <p className="info-text">{message}</p>}
        </div>
        <div className="card">
          <h3>Your applications</h3>
          {applications.map((application) => (
            <div key={application._id} className="job-card mini">
              <h4>{application.job.title}</h4>
              <p>Status: {application.status}</p>
            </div>
          ))}
          {!applications.length && <p>No applications yet.</p>}
        </div>
      </div>
    </section>
  );
};

export default CandidateDashboard;
