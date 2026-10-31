import React, { useState, useEffect } from "react";
import { SocialLinks, CurrentlyData, SpotifyData, SeedheMautTracks } from "../../data/SiteData";
import "./Hero.css";

const Hero = () => {
  const [time, setTime] = useState("");
  const [copied, setCopied] = useState(false);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [activeTrack, setActiveTrack] = useState(SpotifyData || SeedheMautTracks[0]);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date().toLocaleTimeString("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(now);
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SocialLinks.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${SocialLinks.email}`;
    }
  };

  return (
    <section className="hero" aria-label="Introduction">
      {/* ── Ambient Workstation Cover Backdrop with Seedhe Maut posters ── */}
      <div className="hero-cover-container" aria-hidden="true">
        <img
          src="/assets/setup-cover.jpg"
          alt="Workstation with Seedhe Maut posters and desk setup"
          className="hero-cover-img"
          loading="eager"
        />
        <div className="hero-cover-vignette" />
        <div className="hero-cover-gradient" />
      </div>

      <div className="hero-grid">
        {/* ── Left Column: Bio, Heading & Actions ── */}
        <div className="hero-main">
          {/* Status pill row */}
          <div className="hero-status-row">
            <span className="hero-avail-pill" aria-label="Available for work">
              <span className="live-indicator">
                <span className="live-pulse"></span>
                <span className="live-core"></span>
              </span>
              <span>available for work</span>
            </span>

            <span className="hero-time-pill" aria-label="Local time in India">
              <span className="hero-dot-indicator">●</span>
              <span>Bengaluru, IN</span>
              <span className="hero-pill-sep">/</span>
              <span className="hero-time-val">IST {time}</span>
            </span>

            <span className="hero-setup-pill" title="Aman's desk setup in Bengaluru">
              <span className="hero-setup-icon">⚡</span>
              <span>desk & posters</span>
            </span>
          </div>

          <h1 className="hero-name">
            <span className="hero-name-line hero-reveal">aman</span>
            <span className="hero-name-line hero-reveal hero-reveal-delay">shrivastava</span>
          </h1>

          <p className="hero-tagline">
            i scope, build, ship, automate, and maintain things for the web.
            <br />
            then i write about it.
          </p>

          <div className="hero-actions-row">
            <button
              className="hero-cta-btn hero-email-cta"
              onClick={handleCopyEmail}
              aria-label={copied ? "Email copied to clipboard" : "Copy email address"}
            >
              <span className="btn-icon">✉</span>
              <span>{copied ? "copied to clipboard!" : SocialLinks.email}</span>
            </button>

            <a
              href={SocialLinks.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-btn hero-sec-cta"
            >
              <span>resume</span>
              <span className="btn-arrow">↗</span>
            </a>

            <a
              href={SocialLinks.calendar}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-cta-btn hero-sec-cta"
            >
              <span>book a call</span>
              <span className="btn-arrow">→</span>
            </a>
          </div>

          <div className="hero-focus-strip">
            <span className="focus-label">focus</span>
            <span className="focus-item">full-stack</span>
            <span className="focus-sep">·</span>
            <span className="focus-item">ai workflows</span>
            <span className="focus-sep">·</span>
            <span className="focus-item">automation</span>
            <span className="focus-sep">·</span>
            <span className="focus-item">devops</span>
          </div>
        </div>

        {/* ── Right Column: Gen-Z Live Bento Dashboard ── */}
        <aside className="hero-bento" aria-label="Live activity and music">
          {/* Spotify Live Bento Card */}
          <div className="bento-card bento-spotify-card">
            <div className="bento-spotify-header">
              <div className="bento-live-badge">
                <svg className="spotify-live-icon" viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
                </svg>
                <span className="bento-live-text">listening to</span>
              </div>

              <div
                className="spotify-equalizer-bars"
                aria-hidden="true"
                onClick={() => setIsPlaying((p) => !p)}
                title={isPlaying ? "Pause visualizer" : "Play visualizer"}
              >
                <span className={`bento-eq-bar ${isPlaying ? "playing" : ""}`}></span>
                <span className={`bento-eq-bar ${isPlaying ? "playing" : ""}`}></span>
                <span className={`bento-eq-bar ${isPlaying ? "playing" : ""}`}></span>
                <span className={`bento-eq-bar ${isPlaying ? "playing" : ""}`}></span>
              </div>
            </div>

            <div className="bento-track-content">
              <div
                className="bento-album-wrapper"
                onClick={() => setShowPlayer((prev) => !prev)}
                role="button"
                tabIndex={0}
                title="Click to toggle audio player preview"
              >
                <img
                  src={activeTrack.albumArt || "https://image-cdn-ak.spotifycdn.com/image/ab67616d00001e02eb9b66dd59981e18656a7da8"}
                  alt={`${activeTrack.track} - ${activeTrack.artist}`}
                  className="bento-album-img"
                  loading="lazy"
                />
                <div className="bento-vinyl-disc" aria-hidden="true">
                  <div className="bento-vinyl-center"></div>
                </div>
              </div>

              <div className="bento-track-details">
                <a
                  href={activeTrack.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bento-track-title"
                  title="Open track on Spotify"
                >
                  <span>{activeTrack.track}</span>
                  <span className="bento-ext-arrow">↗</span>
                </a>
                <span className="bento-track-artist">{activeTrack.artist}</span>
                <span className="bento-track-album">
                  {activeTrack.album} · {activeTrack.year || "2024"}
                </span>
              </div>
            </div>

            {/* ── Seedhe Maut Discography & Track Switcher ── */}
            <div className="bento-sm-section">
              <div className="bento-sm-header">
                <span className="bento-sm-title">Seedhe Maut Rotation</span>
                <span className="bento-sm-count">{SeedheMautTracks.length} tracks</span>
              </div>
              <div className="bento-sm-tracklist" role="list">
                {SeedheMautTracks.map((t) => {
                  const isCurrent = activeTrack.id === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      className={`bento-sm-track-btn ${isCurrent ? "active" : ""}`}
                      onClick={() => {
                        setActiveTrack(t);
                        setShowPlayer(true);
                      }}
                      title={`Switch to ${t.track} (${t.album})`}
                    >
                      <span className="bento-sm-status">
                        {isCurrent ? (
                          <span className="bento-sm-bars">
                            <span className="b-bar"></span>
                            <span className="b-bar"></span>
                            <span className="b-bar"></span>
                          </span>
                        ) : (
                          <span className="bento-sm-play-glyph">▶</span>
                        )}
                      </span>
                      <span className="bento-sm-track-name">{t.track}</span>
                      <span className="bento-sm-track-album">{t.album}</span>
                      <span className="bento-sm-pill-tag">{t.tag}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="bento-spotify-actions">
              <button
                className="bento-player-toggle"
                onClick={() => setShowPlayer((prev) => !prev)}
                aria-expanded={showPlayer}
                title="Toggle embedded Spotify player"
              >
                {showPlayer ? "− hide player" : "▶ play preview"}
              </button>
              <a
                href={activeTrack.spotifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bento-open-spotify"
              >
                spotify app ↗
              </a>
            </div>

            {/* Expandable embedded player directly inside the bento card — zero collision */}
            {showPlayer && (
              <div className="bento-player-embed-box">
                <iframe
                  title={`Spotify Player: ${activeTrack.track}`}
                  src={activeTrack.embedUri}
                  width="100%"
                  height="152"
                  frameBorder="0"
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                ></iframe>
              </div>
            )}
          </div>

          {/* Currently Status Bento Card */}
          <div className="bento-card bento-currently-card">
            <div className="bento-curr-row">
              <span className="bento-curr-tag">building</span>
              <span className="bento-curr-val">{CurrentlyData.building}</span>
            </div>
            <div className="bento-curr-divider" />
            <div className="bento-curr-row">
              <span className="bento-curr-tag">reading</span>
              <span className="bento-curr-val">{CurrentlyData.reading}</span>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
};

export default Hero;

