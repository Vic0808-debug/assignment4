import { useEffect, useState, type CSSProperties, type ReactNode } from 'react'
import './App.css'

type Track = {
  title: string
  artist: string
  duration: number
  cover: string
}

const tracks: Track[] = [
  { title: 'Midnight Echo', artist: 'Luna Rivers', duration: 204, cover: 'https://images.unsplash.com/photo-1494232410401-ad00d5433cfa?auto=format&fit=crop&w=900&q=85' },
  { title: 'City of Glass', artist: 'North Avenue', duration: 228, cover: 'https://images.unsplash.com/photo-1487180144351-b8472da7d491?auto=format&fit=crop&w=900&q=85' },
  { title: 'Velvet Skies', artist: 'The Soft Hours', duration: 196, cover: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=900&q=85' },
  { title: 'Slow Motion', artist: 'Mila Stone', duration: 215, cover: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=900&q=85' },
  { title: 'After the Rain', artist: 'James & June', duration: 242, cover: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?auto=format&fit=crop&w=900&q=85' },
]

const formatTime = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const paths: Record<string, ReactNode> = {
    home: <><path d="M3 11.5 12 4l9 7.5" /><path d="M5 10.5V20h14v-9.5M9 20v-6h6v6" /></>,
    search: <><circle cx="11" cy="11" r="6" /><path d="m16 16 5 5" /></>,
    library: <><path d="M4 4v16M8 4v16M12 4v16M16 8l4-1v12l-4 1z" /></>,
    heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z" />,
    add: <><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>,
    more: <><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></>,
    volume: <><path d="M11 5 6 9H2v6h4l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" /></>,
    shuffle: <><path d="M16 3h5v5M4 20l16-16M21 16v5h-5M15 15l6 6M4 4l5 5" /></>,
    previous: <path d="M6 5v14M18 6l-8 6 8 6z" />,
    next: <path d="M18 5v14M6 6l8 6-8 6z" />,
    user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>,
    repeat: <path d="M17 2l4 4-4 4M3 11V9a3 3 0 0 1 3-3h15M7 22l-4-4 4-4M21 13v2a3 3 0 0 1-3 3H3" />,
  }

  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {paths[name]}
    </svg>
  )
}

function App() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(68)
  const [volume, setVolume] = useState(72)
  const [liked, setLiked] = useState(false)
  const [query, setQuery] = useState('')

  const currentTrack = tracks[currentIndex]
  const filteredTracks = tracks.filter((track) =>
    `${track.title} ${track.artist}`.toLowerCase().includes(query.toLowerCase()),
  )

  useEffect(() => {
    if (!isPlaying) return
    const timer = window.setInterval(() => {
      setProgress((value) => {
        if (value >= currentTrack.duration) {
          setCurrentIndex((index) => (index + 1) % tracks.length)
          return 0
        }
        return value + 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [isPlaying, currentTrack.duration])

  const selectTrack = (index: number) => {
    setCurrentIndex(index)
    setProgress(0)
    setIsPlaying(true)
  }

  const moveTrack = (direction: number) => {
    setCurrentIndex((index) => (index + direction + tracks.length) % tracks.length)
    setProgress(0)
  }

  return (
    <div className="music-app">
      <aside className="sidebar">
        <button className="brand" type="button" aria-label="Go to home">
          <span className="brand-mark"><i /><i /><i /><i /></span>
          <span>SONORA</span>
        </button>
        <nav className="main-nav" aria-label="Main navigation">
          <button className="nav-item active" type="button"><Icon name="home" />Home</button>
          <button className="nav-item" type="button"><Icon name="search" />Discover</button>
          <button className="nav-item" type="button"><Icon name="library" />Library</button>
        </nav>
        <div className="playlist-label">Your playlists</div>
        <nav className="playlist-nav" aria-label="Playlists">
          <button type="button"><span className="playlist-dot peach" />Daily Mix</button>
          <button type="button"><span className="playlist-dot blue" />Late Night</button>
          <button type="button"><span className="playlist-dot olive" />Weekend</button>
        </nav>
        <button className="create-playlist" type="button"><Icon name="add" />Create playlist</button>
        <div className="profile">
          <div className="avatar">VS</div>
          <div><strong>Victor S.</strong><span>Premium</span></div>
          <button type="button" aria-label="Profile options"><Icon name="more" /></button>
        </div>
      </aside>

      <main className="content">
        <header className="topbar">
          <label className="search-box">
            <Icon name="search" size={18} />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search music" aria-label="Search music" />
          </label>
          <div className="top-actions">
            <button type="button" className="icon-button" aria-label="Notifications"><span className="notification-dot" /><Icon name="heart" /></button>
            <button type="button" className="login-button"><Icon name="user" size={16} />Log in</button>
            <button type="button" className="signup-button">Sign up</button>
          </div>
        </header>

        <section className="hero-album">
          <div className="hero-copy">
            <div className="eyebrow"><span>New album</span><b>2026</b></div>
            <h1>{currentTrack.title}</h1>
            <p className="artist-name">{currentTrack.artist}</p>
            <p className="album-description">A collection of quiet moments, late-night melodies, and the feeling of lights passing in the rain.</p>
            <div className="hero-actions">
              <button className="play-button" type="button" onClick={() => setIsPlaying((value) => !value)}>
                <span>{isPlaying ? 'Ⅱ' : '▶'}</span>{isPlaying ? 'Pause' : 'Play album'}
              </button>
              <button className={`round-button like-button ${liked ? 'liked' : ''}`} type="button" onClick={() => setLiked((value) => !value)} aria-label={liked ? 'Remove from favorites' : 'Add to favorites'} aria-pressed={liked}>
                <Icon name="heart" size={18} />
              </button>
              <button className="round-button" type="button" aria-label="More options"><Icon name="more" size={19} /></button>
            </div>
          </div>
          <img src={currentTrack.cover} alt={`${currentTrack.title} album cover`} />
        </section>

        <section className="track-section">
          <div className="section-heading">
            <div><span className="section-kicker">Album</span><h2>Track list</h2></div>
            <button type="button">View all <span>→</span></button>
          </div>
          <div className="track-list">
            {filteredTracks.map((track) => {
              const realIndex = tracks.indexOf(track)
              const active = realIndex === currentIndex
              return (
                <button type="button" className={`track-row ${active ? 'active' : ''}`} key={track.title} onClick={() => selectTrack(realIndex)}>
                  <span className="track-number">{active && isPlaying ? '▮▮' : String(realIndex + 1).padStart(2, '0')}</span>
                  <img src={track.cover} alt="" />
                  <span className="track-meta"><strong>{track.title}</strong><small>{track.artist}</small></span>
                  <span className="track-duration">{formatTime(track.duration)}</span>
                  <span className="track-menu"><Icon name="more" size={18} /></span>
                </button>
              )
            })}
            {filteredTracks.length === 0 && <p className="empty-state">No songs found.</p>}
          </div>
        </section>
      </main>

      <footer className="player">
        <div className="now-playing">
          <img src={currentTrack.cover} alt="" />
          <div><strong>{currentTrack.title}</strong><span>{currentTrack.artist}</span></div>
          <button type="button" className={`like-button ${liked ? 'liked' : ''}`} onClick={() => setLiked((value) => !value)} aria-label={liked ? 'Remove from favorites' : 'Add to favorites'} aria-pressed={liked}><Icon name="heart" size={17} /></button>
        </div>
        <div className="player-center">
          <div className="player-controls">
            <button type="button" aria-label="Shuffle"><Icon name="shuffle" size={16} /></button>
            <button type="button" aria-label="Previous" onClick={() => moveTrack(-1)}><Icon name="previous" size={19} /></button>
            <button type="button" className="main-play" aria-label={isPlaying ? 'Pause' : 'Play'} onClick={() => setIsPlaying((value) => !value)}>{isPlaying ? 'Ⅱ' : '▶'}</button>
            <button type="button" aria-label="Next" onClick={() => moveTrack(1)}><Icon name="next" size={19} /></button>
            <button type="button" aria-label="Repeat"><Icon name="repeat" size={16} /></button>
          </div>
          <div className="progress-row">
            <span>{formatTime(progress)}</span>
            <input className="progress" type="range" min="0" max={currentTrack.duration} value={progress} onChange={(event) => setProgress(Number(event.target.value))} style={{ '--range-progress': `${(progress / currentTrack.duration) * 100}%` } as CSSProperties} aria-label="Playback position" />
            <span>{formatTime(currentTrack.duration)}</span>
          </div>
        </div>
        <div className="volume-control">
          <Icon name="volume" size={18} />
          <input type="range" min="0" max="100" value={volume} onChange={(event) => setVolume(Number(event.target.value))} style={{ '--range-progress': `${volume}%` } as CSSProperties} aria-label="Volume" />
        </div>
      </footer>
    </div>
  )
}

export default App
