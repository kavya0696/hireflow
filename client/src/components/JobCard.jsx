import { Link } from 'react-router-dom';

const JobCard = ({ job }) => (
  <article className="job-card">
    <div>
      <h3>{job.title}</h3>
      <p>{job.company}</p>
      <p>{job.location} • {job.type}</p>
    </div>
    <Link to={`/jobs/${job._id}`} className="button small">View</Link>
  </article>
);

export default JobCard;
