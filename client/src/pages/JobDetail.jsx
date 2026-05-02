import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api';

const JobDetail = ({ user }) => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [coverLetter, setCoverLetter] = useState('');
  const [resume, setResume] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get(`/api/jobs/${id}`).then((res) => setJob(res.data)).catch(() => setJob(null));
  }, [id]);

  const handleApply = async (event) => {
    event.preventDefault();
    if (!resume) {
      setMessage('Please attach a resume.');
      return;
    }
    const formData = new FormData();
    formData.append('jobId', id);
    formData.append('coverLetter', coverLetter);
    formData.append('resume', resume);

    try {
      await api.post('/api/applications', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
      setMessage('Application submitted successfully.');
      setCoverLetter('');
      setResume(null);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Application failed.');
    }
  };

  if (!job) {
    return <p>Loading job details...</p>;
  }

  return (
    <section>
      <div className="section-header">
        <h2>{job.title}</h2>
        <p>{job.company} • {job.location}</p>
      </div>
      <div className="job-detail">
        <div>
          <p><strong>Type:</strong> {job.type}</p>
          <p><strong>Salary:</strong> {job.salary || 'Competitive'}</p>
          <p>{job.description}</p>
        </div>
        {user?.role === 'candidate' ? (
          <form className="card" onSubmit={handleApply}>
            <h3>Apply for this job</h3>
            <textarea
              placeholder="Cover letter"
              value={coverLetter}
              onChange={(event) => setCoverLetter(event.target.value)}
            />
            <input type="file" accept="application/pdf,application/msword" onChange={(event) => setResume(event.target.files[0])} />
            <button type="submit">Submit Application</button>
            {message && <p className="info-text">{message}</p>}
          </form>
        ) : (
          <div className="notice-card">
            <p>Log in as a candidate to apply for this job.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default JobDetail;
