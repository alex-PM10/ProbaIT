import { useState } from "react";
import "./VlogPage.css";
import lupa from "../../assets/lupa.png";
import testoasa from "../../assets/testoasa.png";

const initialVlogs = [
  {
    id: 1,
    title: "ASSESMENT CENTER VLOG IT #1",
    views: 200,
    likes: 100,
    tags: ["SEDINTA"],
    thumbnail: "https://via.placeholder.com/320x180?text=Vlog+1",
  },
  {
    id: 2,
    title: "EVRIKA VLOG IT #2",
    views: 200,
    likes: 30,
    tags: ["IT"],
    thumbnail: "https://via.placeholder.com/320x180?text=Vlog+2",
  },
  {
    id: 3,
    title: "HACKATHON VLOG IT #3",
    views: 450,
    likes: 85,
    tags: ["IT", "EVENT"],
    thumbnail: "https://via.placeholder.com/320x180?text=Vlog+3",
  },
  {
    id: 4,
    title: "TEAMBUILDING VLOG IT #4",
    views: 310,
    likes: 60,
    tags: ["FUN", "IT"],
    thumbnail: "https://via.placeholder.com/320x180?text=Vlog+4",
  },
  {
    id: 5,
    title: "WORKSHOP REACT #5",
    views: 180,
    likes: 45,
    tags: ["IT", "CODE"],
    thumbnail: "https://via.placeholder.com/320x180?text=Vlog+5",
  },
  {
    id: 6,
    title: "SEDINTA GENERALA #6",
    views: 150,
    likes: 25,
    tags: ["SEDINTA"],
    thumbnail: "https://via.placeholder.com/320x180?text=Vlog+6",
  },
];

const mostLikedVlogs = [
  {
    id: 101,
    title: "RAFFA & HAMPI VS USAIN BOLT VLOG IT #66",
    views: 1000,
    likes: 300,
    tags: ["IT", "SPORT", "Raffa", "Hampi"],
    thumbnail: "https://via.placeholder.com/320x180?text=Most+Liked+1",
  },
  {
    id: 102,
    title: "FINALA CAMPIONATULUI IT #42",
    views: 890,
    likes: 240,
    tags: ["SPORT", "IT"],
    thumbnail: "https://via.placeholder.com/320x180?text=Most+Liked+2",
  },
  {
    id: 103,
    title: "NOAPTEA PROGRAMATORILOR #19",
    views: 750,
    likes: 190,
    tags: ["IT", "CODE"],
    thumbnail: "https://via.placeholder.com/320x180?text=Most+Liked+3",
  },
];

export default function SearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [tagQuery, setTagQuery] = useState("");

  const filteredVlogs = initialVlogs.filter((vlog) => {
    const matchesTitle = vlog.title
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesTag =
      tagQuery.trim() === "" ||
      vlog.tags.some((tag) =>
        tag.toLowerCase().includes(tagQuery.toLowerCase())
      );
    return matchesTitle && matchesTag;
  });

  return (
    <div className="search-page">
      {/* Bara de căutare de sus */}
      <div className="main-search-bar">
        <input
          type="text"
          placeholder="Search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <img src={lupa} alt="search" className="search-icon-img" />
      </div>

      {/* Cele două containere cu scroll */}
      <div className="search-columns">
        {/* Containerul din stânga: VLOGURI IT */}
        <div className="vlogs-it-container">
          <div className="vlogs-it-header">
            <h2 className="container-title">VLOGURI IT</h2>

            <div className="filter-tags-box">
              <span className="filter-tags-label">FILTER BY TAGS</span>
              <input
                type="text"
                placeholder="Search..."
                value={tagQuery}
                onChange={(e) => setTagQuery(e.target.value)}
                className="filter-tags-input"
              />
            </div>
          </div>

          <div className="vlogs-scroll-grid">
            {filteredVlogs.map((vlog) => (
              <div key={vlog.id} className="search-vlog-card">
                <div className="search-thumbnail">
                  <img src={vlog.thumbnail} alt={vlog.title} />
                  <div className="play-overlay">▷</div>
                </div>

                <div className="vlog-info-top">
                  <span className="search-vlog-title">{vlog.title}</span>
                  <span className="vlog-likes">
                    <img src={testoasa} alt="likes" className="like-icon-img" />
                    {vlog.likes}
                  </span>
                </div>

                <div className="search-vlog-views">{vlog.views} views</div>

                <div className="vlog-tags-row">
                  <span className="tags-label">Tags:</span>
                  {vlog.tags.map((tag, idx) => (
                    <span key={idx} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Containerul din dreapta: MOST LIKED */}
        <div className="most-liked-container">
          <h2 className="container-title">MOST LIKED</h2>

          <div className="most-liked-scroll-list">
            {mostLikedVlogs.map((vlog) => (
              <div key={vlog.id} className="search-vlog-card">
                <div className="search-thumbnail">
                  <img src={vlog.thumbnail} alt={vlog.title} />
                  <div className="play-overlay">▷</div>
                </div>

                <div className="vlog-info-top">
                  <span className="search-vlog-title">{vlog.title}</span>
                  <span className="vlog-likes">
                    <img src={testoasa} alt="likes" className="like-icon-img" />
                    {vlog.likes}
                  </span>
                </div>

                <div className="search-vlog-views">{vlog.views} views</div>

                <div className="vlog-tags-row">
                  <span className="tags-label">Tags:</span>
                  {vlog.tags.map((tag, idx) => (
                    <span key={idx} className="tag-pill">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}