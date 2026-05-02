import { useEffect, useState } from 'react';
import api from '../api';
import JobCard from '../components/JobCard';

const Jobs = () => {
  const [jobs, setJobs] = useState([]);
  const [search, setSearch] = useState('');

  const loadJobs = async () => {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    const { data } = await api.get(`/api/jobs${query}`);
    setJobs(data);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <section>
      <div className="section-header">
        <h2>Job Listings</h2>
        <div className="search-row">
          <input
            type="text"
            placeholder="Search jobs by title or location"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
          <button onClick={loadJobs}>Search</button>
        </div>
      </div>
      <div className="grid-list">
        {jobs.map((job) => <JobCard key={job._id} job={job} />)}
        {!jobs.length && <p>No jobs found.</p>}
      </div>
    </section>
  );
};

export default Jobs;
