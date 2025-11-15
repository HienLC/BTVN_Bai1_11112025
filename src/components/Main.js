import React from 'react';
import './Main.css';

function Main() {
  const profileImageUrl = 'https://genk.mediacdn.vn/2019/4/11/anh-3-15549755566331629714600.jpg'; 

  return (
    <main className="main-profile">
      <div className="profile-card">
        <div className="profile-image-container">
          <img 
            src={profileImageUrl} 
            alt="Dalya Baron" 
            className="profile-photo" 
          />
        </div>

        <div className="profile-details">
          <h2>Dalya Baron</h2>
          <p className="about-me-title">A Bit About Me</p>
          <p className="about-me-text">
            I am a graduate student at the Tel Aviv University Astrophysics Department. I am mostly working on solar physics, machine learning, and their application to astronomical datasets. (Thay thế bằng nội dung đầy đủ của bạn)
          </p>

          <div className="action-buttons">
            <button className="btn btn-resume">Resume</button>
            <button className="btn btn-research">Research</button>
            <button className="btn btn-outreach">Outreach</button>
            <button className="btn btn-personal">Personal</button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Main;