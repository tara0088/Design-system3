import './Modal.css';

export function Modal({ job, onClose }) {
  if (!job) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick}>
      <div className="modal-content">
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        <div className="modal-header">
          <span className={`badge badge--source-${job.source.toLowerCase()}`}>
            {job.source}
          </span>
          <h2 className="modal-title">{job.title}</h2>
          <p className="modal-company">{job.company}</p>
        </div>

        <div className="modal-details">
          <div className="detail-item">
            <span className="detail-label">Location</span>
            <span className="detail-value">{job.location}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Mode</span>
            <span className={`badge badge--mode-${job.mode.toLowerCase()}`}>
              {job.mode}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Experience</span>
            <span className="badge badge--experience">{job.experience}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Salary</span>
            <span className="detail-value salary">{job.salaryRange}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Posted</span>
            <span className="detail-value">
              {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo} days ago`}
            </span>
          </div>
        </div>

        <div className="modal-section">
          <h3 className="section-title">Description</h3>
          <p className="modal-description">{job.description}</p>
        </div>

        <div className="modal-section">
          <h3 className="section-title">Skills Required</h3>
          <div className="skills-list">
            {job.skills.map((skill, index) => (
              <span key={index} className="skill-tag">{skill}</span>
            ))}
          </div>
        </div>

        <div className="modal-actions">
          <a 
            href={job.applyUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            Apply Now
          </a>
        </div>
      </div>
    </div>
  );
}
