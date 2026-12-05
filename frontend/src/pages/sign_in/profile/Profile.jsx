import "./Profile.css";
import iconscamera from "../../../assets/icon-camera.png";
import filter from "../../../assets/filtru.png";
const defaultVlogs = [
  { id: 1, title: "TITLUTITLUTITLUTITLU", views: 15, videoUrl: null },
  { id: 2, title: "TITLUTITLUTITLUTITLU", views: 15, videoUrl: null },
  { id: 3, title: "TITLUTITLUTITLUTITLU", views: 15, videoUrl: null },
];

export default function Profile({ vlogs = defaultVlogs, onCreatePost }) {
  return (
    <div className="profile-card">
      {/* Header profil */}
      <div className="profile-header">
        <div className="profile-avatar">
          <img src={iconscamera} alt="Avatar" className="avatar-image" />
        </div>

        <div className="profile-info">
          <h1 className="profile-username">xXxL0rDm4k3rxXx</h1>
          <div className="profile-stats-row">
            <span className="subscribers-text">Subscribers : 678910123123</span>
            <button className="dark-btn">Edit Profile</button>
          </div>
        </div>
      </div>

      <hr className="profile-divider" />

      {/* Bara de control */}
      <div className="vlogs-controls">
        <button className="dark-btn" onClick={onCreatePost}>
          Create Post
        </button>

        <h2 className="vlogs-heading">My Vlogs</h2>

        <button className="dark-btn">
          <img src={filter} alt="Filters" />
          <p>Filters</p>
        </button>
      </div>

      {/* Grid videoclipuri */}
      <div className="vlogs-grid">
        {vlogs.map((vlog) => (
          <div key={vlog.id} className="vlog-item">
            <div className="vlog-thumbnail">
              {vlog.videoUrl ? (
                <video src={vlog.videoUrl} controls className="vlog-video" />
              ) : (
                <div className="play-icon">▷</div>
              )}
            </div>

            <div className="vlog-meta">
              <div className="vlog-title-row">
                <span className="vlog-title">{vlog.title}</span>
                <button className="dots-btn">⋮</button>
              </div>
              <div className="vlog-views">▶ {vlog.views}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}