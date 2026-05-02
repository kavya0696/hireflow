import { useEffect, useState } from 'react';
import api from '../api';
import JobCard from '../components/JobCard';

const Home = () => {
  const [jobs, setJobs] = useState([]);

  useEffect(() => {
    api.get('/api/jobs/featured').then((res) => setJobs(res.data)).catch(() => setJobs([]));
  }, []);

  return (
    <section>
      <div className="hero">
        <div>
          <h1>Find your next role or hire great talent.</h1>
          <p>HireFlowFinder helps employers post jobs and candidates apply with ease.</p>
        </div>
      </div>

      <div className="section-header">
        <h2>Featured jobs</h2>
      </div>
      <div className="grid-list">
        {jobs.map((job) => <JobCard key={job._id} job={job} />)}
        {!jobs.length && <p>No featured jobs available.</p>}
      </div>
    </section>
  );
};

export default Home;
