import { Suspense, lazy, useEffect, useState } from 'react'
import { profile, socials, stats, formats, tools, games, clips, reels, event } from './data'

const Hero3D = lazy(() => import('./three/Hero3D'))

const fmt = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace('.', ',') + 'K' : String(n))

/* Filtres SVG : bords tremblés "à main levée" */
function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden>
      <filter id="rough">
        <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" />
        <feDisplacementMap in="SourceGraphic" scale="4" />
      </filter>
      <filter id="rough-strong">
        <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="8" />
        <feDisplacementMap in="SourceGraphic" scale="9" />
      </filter>
    </svg>
  )
}

/* Décor peint de la scène d'accueil : feu à gauche, glace à droite */
function PaintedBackdrop() {
  return (
    <div className="backdrop" aria-hidden>
      <div className="paint paint-sky" />
      <div className="paint paint-fire" />
      <div className="paint paint-ice" />
      <svg className="shards" viewBox="0 0 1600 420" preserveAspectRatio="none">
        <defs>
          <linearGradient id="rock" x1="0" x2="1">
            <stop offset="0" stopColor="#5a1a17" />
            <stop offset="0.45" stopColor="#7d5a6a" />
            <stop offset="0.55" stopColor="#5d7bb0" />
            <stop offset="1" stopColor="#173a86" />
          </linearGradient>
          <linearGradient id="rockLight" x1="0" x2="1">
            <stop offset="0" stopColor="#c9542f" />
            <stop offset="0.5" stopColor="#f2e3e6" />
            <stop offset="1" stopColor="#8fc2ff" />
          </linearGradient>
        </defs>
        <g filter="url(#rough)" stroke="#1b0f1e" strokeWidth="3" strokeLinejoin="round">
          <path d="M0 260 L90 170 L150 230 L230 120 L300 220 L380 160 L450 250 L540 190 L610 260 L700 210 L800 270 L900 200 L980 250 L1060 150 L1140 230 L1230 140 L1300 220 L1390 130 L1470 210 L1600 150 L1600 420 L0 420 Z" fill="url(#rockLight)" opacity="0.85" />
          <path d="M0 330 L70 250 L120 300 L200 210 L260 310 L340 260 L420 340 L520 290 L600 350 L700 300 L820 360 L920 300 L1010 340 L1090 260 L1170 330 L1260 240 L1330 320 L1420 250 L1510 310 L1600 260 L1600 420 L0 420 Z" fill="url(#rock)" />
          <path d="M230 120 L260 310 M1230 140 L1260 240 M1390 130 L1420 250 M90 170 L70 250 M1060 150 L1090 260" fill="none" strokeWidth="2" opacity="0.6" />
        </g>
      </svg>
    </div>
  )
}

function Nav() {
  const links = [
    ['À propos', '#about'],
    ['Formats', '#formats'],
    ['Clips', '#clips'],
    ['Event', '#event'],
    ['Réseaux', '#socials'],
  ]
  return (
    <nav className="nav">
      <a href="#top" className="logo">
        <img src={profile.avatar} alt="" />
        <span>Lau_offi</span>
      </a>
      <div className="nav-links">
        {links.map(([l, h]) => (
          <a key={h} href={h}>
            {l}
          </a>
        ))}
      </div>
      <a className="btn btn-small" href="#event">
        Tournoi DBD
      </a>
    </nav>
  )
}

function Hero() {
  return (
    <header className="hero" id="top">
      <PaintedBackdrop />
      <Suspense fallback={null}>
        <Hero3D />
      </Suspense>
      <div className="hero-text">
        <p className="eyebrow">Créatrice de contenu · Streameuse · Events</p>
        <h1 className="hero-title">
          <span className="w-fire">Lau</span>
          <span className="w-ice">offi</span>
        </h1>
        <p className="hero-sub">Gaming, horreur, fous rires… et bientôt du divertissement &amp; de l’IRL.</p>
        <div className="hero-cta">
          <a className="btn" href="#clips">
            Voir mes clips
          </a>
          <a className="btn btn-ice" href="#event">
            Tournoi · Mai 2027
          </a>
        </div>
      </div>
    </header>
  )
}

function Tape() {
  return (
    <div className="tape" aria-hidden>
      {games.map((g, i) => (
        <span key={g} className={i % 2 ? 'ice' : 'fire'}>
          {g}
        </span>
      ))}
    </div>
  )
}

function About() {
  return (
    <section className="section" id="about">
      <p className="kicker">01 · À propos</p>
      <div className="about-grid">
        <figure className="polaroid">
          <img src={profile.avatar} alt="Lau_offi" />
          <figcaption>c’est moi ✦</figcaption>
        </figure>
        <div>
          <h2>
            Passionnée par la <mark className="m-fire">création</mark>, en live comme en{' '}
            <mark className="m-ice">vidéo</mark>.
          </h2>
          <p className="lead">
            Je crée du contenu sur Twitch, TikTok, Instagram et YouTube, surtout autour du gaming. Je fais des
            lives gaming, je transforme les meilleurs moments en shorts et en reels, et je me lance bientôt dans
            le divertissement et les lives IRL.
          </p>
          <p className="lead">
            Ce que je préfère : <strong>trouver des idées</strong>. Concepts de vidéos, formats de live, et
            surtout des <strong>événements</strong> qui rassemblent la commu.
          </p>
          <div className="stats">
            {stats.map((s, i) => (
              <div key={s.label} className={'stat panel ' + (i % 2 ? 'sh-ice' : 'sh-fire')}>
                <b>
                  {fmt(s.value)}
                  {s.value > 10 ? '+' : ''}
                </b>
                <span>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Formats() {
  return (
    <section className="section" id="formats">
      <p className="kicker">02 · Formats &amp; outils</p>
      <h2>
        Trois façons de <mark className="m-fire">raconter</mark>.
      </h2>
      <div className="cards3">
        {formats.map((f, i) => (
          <div key={f.title} className={'card panel ' + (i % 2 ? 'sh-ice' : 'sh-fire')}>
            <span className="card-num">0{i + 1}</span>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </div>
        ))}
      </div>
      <div className="tools panel sh-ice">
        <p className="kicker small">Logiciels de montage</p>
        <div className="tools-row">
          {tools.map((t) => (
            <div key={t.name} className="tool">
              <b>{t.name}</b>
              <span>{t.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Clips({ onOpen }) {
  return (
    <section className="section" id="clips">
      <p className="kicker">03 · Meilleurs clips</p>
      <h2>
        Les moments qui ont <mark className="m-ice">fait réagir</mark>.
      </h2>
      <p className="lead">Clique sur un clip pour le regarder ici.</p>
      <div className="clips">
        {clips.map((c, i) => (
          <button key={c.id} className={'clip panel ' + (i % 2 ? 'sh-ice' : 'sh-fire')} onClick={() => onOpen(c)}>
            <div className="clip-img">
              <img src={`/media/tt-${c.id}.jpg`} alt="" loading="lazy" />
              <span className="clip-tag">{c.tag}</span>
              <span className="clip-play">▶</span>
            </div>
            <div className="clip-info">
              <h3>{c.title}</h3>
              <span>{fmt(c.views)} vues · TikTok</span>
            </div>
          </button>
        ))}
      </div>

      <h3 className="sub-title">Derniers reels Instagram</h3>
      <div className="reels">
        {reels.map((code, i) => (
          <div key={code} className="reel panel">
            <iframe
              src={`https://www.instagram.com/reel/${code}/embed/`}
              title={`Reel Instagram ${i + 1}`}
              loading="lazy"
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
          </div>
        ))}
      </div>
    </section>
  )
}

function useCountdown(target) {
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])
  const d = Math.max(0, new Date(target).getTime() - now)
  return {
    jours: Math.floor(d / 864e5),
    heures: Math.floor((d / 36e5) % 24),
    min: Math.floor((d / 6e4) % 60),
    sec: Math.floor((d / 1e3) % 60),
  }
}

function Event() {
  const cd = useCountdown(event.date)
  return (
    <section className="section" id="event">
      <div className="event panel">
        <div className="event-paint" aria-hidden />
        <p className="kicker light">04 · Événement à venir</p>
        <div className="event-badge">{event.month}</div>
        <h2 className="event-title">
          Tournoi amateur
          <br />
          Dead by Daylight
        </h2>
        <p className="lead light">{event.desc}</p>
        <div className="countdown">
          {Object.entries(cd).map(([k, v], i) => (
            <div key={k} className={i % 2 ? 'sh-ice' : 'sh-fire'}>
              <b>{String(v).padStart(2, '0')}</b>
              <span>{k}</span>
            </div>
          ))}
        </div>
        <div className="hero-cta">
          <a className="btn" href="https://www.instagram.com/lau_offi_/" target="_blank" rel="noreferrer">
            Être prévenu·e sur Insta
          </a>
          <a className="btn btn-ice" href={socials[0].url} target="_blank" rel="noreferrer">
            Suivre sur Twitch
          </a>
        </div>
      </div>
    </section>
  )
}

function Socials() {
  return (
    <section className="section" id="socials">
      <p className="kicker">05 · Me retrouver</p>
      <h2>
        Rejoins la <mark className="m-fire">commu</mark>
      </h2>
      <div className="socials">
        {socials.map((s, i) => (
          <a
            key={s.name}
            className={'social panel ' + (i % 2 ? 'sh-ice' : 'sh-fire')}
            href={s.url}
            target="_blank"
            rel="noreferrer"
          >
            <b>{s.name}</b>
            <span>{s.handle}</span>
            <i>↗</i>
          </a>
        ))}
      </div>
      <div className="collab panel sh-fire">
        <h3>Une idée de collab, d’event ou de partenariat ?</h3>
        <p>Écris-moi en DM sur Instagram, je réponds !</p>
        <a className="btn" href="https://www.instagram.com/lau_offi_/" target="_blank" rel="noreferrer">
          Me contacter
        </a>
      </div>
      <footer className="footer">
        <span>© {new Date().getFullYear()} Lau_offi</span>
        <span>Feu &amp; glace ✦</span>
      </footer>
    </section>
  )
}

function ClipModal({ clip, onClose }) {
  useEffect(() => {
    if (!clip) return
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    document.documentElement.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', k)
      document.documentElement.style.overflow = ''
    }
  }, [clip, onClose])
  if (!clip) return null
  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <iframe
          src={`https://www.tiktok.com/player/v1/${clip.id}?autoplay=1&loop=1&rel=0&music_info=0&description=0`}
          title={clip.title}
          allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
          allowFullScreen
        />
        <button className="modal-close" onClick={onClose} aria-label="Fermer">
          ✕
        </button>
      </div>
    </div>
  )
}

export default function App() {
  const [clip, setClip] = useState(null)
  return (
    <>
      <SvgDefs />
      <div className="paper" aria-hidden />
      <Nav />
      <Hero />
      <Tape />
      <main>
        <About />
        <Formats />
        <Clips onOpen={setClip} />
        <Event />
        <Socials />
      </main>
      <ClipModal clip={clip} onClose={() => setClip(null)} />
    </>
  )
}
