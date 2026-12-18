import { useRef } from 'react'
import useBowlScroll from './useBowlScroll'
import { Lollipop, Gummy, ChocoBar, Macaron, Wrapped, Cherry, Sprinkle, Cone, Cookie, Media } from './art'
import './App.css'

const NAV = [
  ['Home', '#home'],
  ['About', '#about'],
  ['Arrivals', '#arrivals'],
  ['Contact Us', '#contact'],
]

const CATEGORIES = [
  { name: 'Ice cream', art: <Cone />, bg: 'linear-gradient(145deg,#ffd9e6,#ffb3cd)' },
  { name: 'Chocolate', art: <ChocoBar />, bg: 'linear-gradient(145deg,#f0d3b6,#d9a982)' },
  { name: 'Lollipops', art: <Lollipop />, bg: 'linear-gradient(145deg,#ffe0f4,#f5b5e0)' },
  { name: 'Candy', art: <Wrapped c="#2f8fe0" c2="#8fd0ff" />, bg: 'linear-gradient(145deg,#d8eeff,#a9d4fb)' },
  { name: 'Cookies', art: <Cookie />, bg: 'linear-gradient(145deg,#ffe9bd,#ffcf85)' },
]

const FEATURED = [
  { name: 'Choco lava scoop', price: '₹189', art: <Cone scoop="#8a4b32" rim="#5a2a18" />, tint: '#e8c7a4', src: '/img/featured-1.jpg' },
  { name: 'Mango sundae', price: '₹169', art: <Cone scoop="#ffc24d" rim="#f08a1c" />, tint: '#ffd98a', src: '/img/featured-2.jpg' },
  { name: 'Berry blast cup', price: '₹199', art: <Cone scoop="#e8456f" rim="#b11e4b" />, tint: '#ffb9ca', src: '/img/featured-3.jpg' },
  { name: 'Pistachio swirl', price: '₹179', art: <Cone scoop="#a8d374" rim="#6fa843" />, tint: '#cfe8a8', src: '/img/featured-4.jpg' },
]

const ARRIVALS = [
  {
    name: 'Rainbow lollipops', note: 'Pack of 12', bg: 'linear-gradient(150deg,#ff8fb4,#ffc6d6)', src: '/img/arrival-1.jpg',
    art: (<><i style={{ rotate: '-14deg' }}><Lollipop /></i><i style={{ rotate: '10deg' }}><Lollipop c1="#3aa6ff" c2="#eaf6ff" /></i><i style={{ rotate: '24deg' }}><Lollipop c1="#ffb21e" c2="#fff4d1" /></i></>),
  },
  {
    name: 'Gummy bear jar', note: '250 g', bg: 'linear-gradient(150deg,#ffc94d,#ffe6a3)', src: '/img/arrival-2.jpg',
    art: (<><i style={{ rotate: '-10deg' }}><Gummy /></i><i style={{ rotate: '6deg' }}><Gummy c="#e8456f" c2="#ff9db5" /></i><i style={{ rotate: '14deg' }}><Gummy c="#6fb43a" c2="#c3e88f" /></i></>),
  },
  {
    name: 'Truffle box', note: '9 pieces', bg: 'linear-gradient(150deg,#b77a52,#e0b48c)', src: '/img/arrival-3.jpg',
    art: (<><i style={{ rotate: '-8deg' }}><ChocoBar /></i><i style={{ rotate: '8deg' }}><Macaron c="#ffb3cf" /></i></>),
  },
  {
    name: 'Sour strips', note: '150 g', bg: 'linear-gradient(150deg,#a6d86a,#d7efa6)', src: '/img/arrival-4.jpg',
    art: (<><i style={{ rotate: '-12deg' }}><Wrapped c="#7bbf2a" c2="#d3f598" /></i><i style={{ rotate: '8deg' }}><Wrapped c="#f08a1c" c2="#ffd08a" /></i><i style={{ rotate: '-4deg' }}><Wrapped c="#e5307f" c2="#ff9ec0" /></i></>),
  },
]

/* toppings that orbit the bowl */
const HALO = [
  <Wrapped key="a" />, <Sprinkle key="b" c="#f6a935" />, <Cherry key="c" />, <Macaron key="d" c="#9fd36a" />,
  <Gummy key="e" />, <Sprinkle key="f" c="#4aa8ff" />, <Lollipop key="g" c1="#7a4ae0" c2="#efe6ff" />, <ChocoBar key="h" />,
  <Wrapped key="i" c="#2f8fe0" c2="#8fd0ff" />, <Sprinkle key="j" c="#ff6fa3" />, <Macaron key="k" />, <Gummy key="l" c="#6fb43a" c2="#c3e88f" />,
]

/* candy that rains down into the footer */
const RAIN = [
  [6, 12, 52, <Wrapped key="1" />, -12], [13, 5, 40, <Sprinkle key="2" c="#ffc24d" />, 40], [19, 15, 56, <Macaron key="3" />, 8],
  [26, 6, 44, <Gummy key="4" />, -20], [34, 13, 46, <Cherry key="5" />, 14], [41, 4, 38, <Sprinkle key="6" c="#4aa8ff" />, -60],
  [47, 14, 54, <Lollipop key="7" />, 70], [53, 5, 42, <Wrapped key="8" c="#2f8fe0" c2="#8fd0ff" />, 10], [59, 13, 48, <Gummy key="9" c="#e8456f" c2="#ff9db5" />, 25],
  [66, 4, 40, <Sprinkle key="10" c="#ff6fa3" />, 30], [72, 14, 56, <ChocoBar key="11" />, -15], [79, 6, 46, <Macaron key="12" c="#9fd36a" />, 12],
  [85, 14, 50, <Wrapped key="13" c="#f08a1c" c2="#ffd08a" />, -25], [91, 5, 40, <Cherry key="14" />, 18],
]

const HEADLINE = [['In'], ['Sweet'], ['Spot,'], ['every', 1], ['moment', 1], ['is'], ['a'], ['delicious'], ['discovery.']]

/** Chocolate-syrup style edge: drips hang from the bottom of a section into the next one. */
const DRIPS = [[60, 28], [150, 52], [260, 22], [330, 70], [450, 34], [560, 18], [640, 62], [760, 30], [860, 48], [960, 24], [1050, 64], [1140, 32]]
function Drip({ color }) {
  const base = 16
  let d = `M0 0 V${base}`
  let prev = 0
  DRIPS.forEach(([x, len]) => {
    const w = 11 + (len % 5)
    d += ` L${x - w - 14} ${base} Q${x - w} ${base} ${x - w} ${base + 12} V${base + len} a${w} ${w} 0 0 0 ${w * 2} 0 V${base + 12} Q${x + w} ${base} ${x + w + 14} ${base}`
    prev = x
  })
  d += ` L1200 ${base} V0 Z`
  return (
    <div className="drip-edge" style={{ '--c': color }} aria-hidden="true">
      <svg viewBox="0 0 1200 90" preserveAspectRatio="none"><path d={d} fill={color} /></svg>
      {[330, 640, 1050].map((x, i) => (
        <b key={x} className="drop" style={{ left: `${(x / 1200) * 100}%`, '--len': `${base + DRIPS.find(([dx]) => dx === x)[1] + 6}px`, animationDelay: `${i * 1.1}s` }} />
      ))}
    </div>
  )
}

function DripButton({ children = 'Try it now', href = '#arrivals', tone = 'cocoa' }) {
  return (
    <a className={`drip-btn ${tone}`} href={href}>
      <span>{children}</span>
      <i className="dd d1" /><i className="dd d2" /><i className="dd d3" />
    </a>
  )
}

export default function App() {
  const bowlRef = useRef(null)
  const spinRef = useRef(null)
  const haloRef = useRef(null)
  const sectionRefs = useRef([])
  const setSection = (i) => (el) => { sectionRefs.current[i] = el }

  useBowlScroll({ bowlRef, spinRef, haloRef, sectionRefs })

  return (
    <>
      <header className="nav">
        <a className="logo" href="#home">Sweet Spot</a>
        <nav aria-label="Main">
          {NAV.map(([label, href]) => (<a key={label} href={href}>{label}</a>))}
        </nav>
      </header>

      {/* the one bowl that travels through every section */}
      <div className="bowl" ref={bowlRef} aria-hidden="true">
        <div className="bowl-shadow" />
        <div className="halo" ref={haloRef}>
          {HALO.map((art, i) => (<div className="top" key={i}>{art}</div>))}
        </div>
        <div className="bowl-spin" ref={spinRef}>
          <img src="/bowl.webp" alt="" width="360" height="422" decoding="async" fetchPriority="high" />
        </div>
      </div>

      <main>
        {/* 1 — HERO · strawberry milk */}
        <section id="home" className="sec sec-hero" ref={setSection(0)}>
          <div className="hero-copy layer">
            <h1 className="hero-h1">
              {HEADLINE.map(([w, em]) => (
                <span key={w}><span className="w"><span className={em ? 'em' : ''}>{w}</span></span>{' '}</span>
              ))}
            </h1>
            <p className="fade lead">Hand-scooped ice cream, slow-melted chocolate and candy by the jar. Pull up a spoon.</p>
            <div className="fade"><DripButton /></div>
          </div>
          <Drip color="#ffc7d6" />
        </section>

        {/* 2 — CATEGORIES + ABOUT · butter */}
        <section id="about" className="sec sec-yellow" ref={setSection(1)}>
          <div className="yellow-grid layer">
            <div className="bowl-slot" />
            <div className="yellow-content">
              <h2 className="sec-title">Categories</h2>
              <ul className="cats">
                {CATEGORIES.map((c) => (
                  <li key={c.name}>
                    <span className="cat-dot" style={{ background: c.bg }}>{c.art}</span>
                    <small>{c.name}</small>
                  </li>
                ))}
              </ul>

              <div className="about">
                <div className="about-img">
                  <Media src="/img/about.jpg" className="cover">
                    <div className="about-art">
                      <i style={{ rotate: '-12deg' }}><Macaron c="#ffb3cf" /></i>
                      <i style={{ rotate: '8deg' }}><Cherry /></i>
                      <i style={{ rotate: '-6deg' }}><Wrapped /></i>
                    </div>
                  </Media>
                </div>
                <div className="about-text">
                  <h2 className="sec-title">About us</h2>
                  <h3>A little sweetness, a lot of happiness.</h3>
                  <p>We scoop, swirl and sprinkle every bowl by hand, using real fruit and chocolate melted slowly in our own kitchen.</p>
                  <a className="ghost-btn" href="#arrivals">Read more</a>
                </div>
              </div>

              <h2 className="sec-title">Featured</h2>
              <ul className="featured">
                {FEATURED.map((f) => (
                  <li key={f.name}>
                    <span className="f-art" style={{ background: f.tint }}>
                      <Media src={f.src} className="cover">{f.art}</Media>
                    </span>
                    <b>{f.name}</b>
                    <small>{f.price}</small>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Drip color="#ffdd85" />
        </section>

        {/* 3 — LATEST ARRIVALS · apricot & coral */}
        <section id="arrivals" className="sec sec-arrivals" ref={setSection(2)}>
          <h2 className="arrivals-title layer">Latest arrivals by categories</h2>
          <svg className="rings" viewBox="0 0 600 600" aria-hidden="true">
            <g className="ring-spin">
              {[290, 235, 185, 140].map((r, i) => (
                <circle key={r} cx="300" cy="300" r={r} fill="none" stroke="#6b2a3a" strokeOpacity={0.4 - i * 0.06} strokeWidth="1.5" strokeDasharray={i % 2 ? '2 10' : '0'} />
              ))}
            </g>
          </svg>
          <svg className="crown" viewBox="0 0 400 260" aria-hidden="true">
            <g transform="translate(200 230)" fill="#4a2012">
              {[-78, -58, -38, -19, 0, 19, 38, 58, 78].map((a, i) => (
                <g key={a} transform={`rotate(${a})`}>
                  <path d={`M0 0 C -16 -40 -12 ${-90 - (i % 2 ? 0 : 26)} 0 ${-124 - (i % 3) * 14} C 12 ${-90 - (i % 2 ? 0 : 26)} 16 -40 0 0Z`} />
                  <circle cy={-146 - (i % 3) * 14} r={6 + (i % 2) * 2} />
                </g>
              ))}
              <ellipse cy="4" rx="120" ry="16" />
            </g>
          </svg>
          <div className="arrivals-grid layer">
            {ARRIVALS.map((a, i) => (
              <article key={a.name} className={`arrival a${i}`}>
                <div className="arrival-img" style={{ background: a.bg }}>
                  <Media src={a.src} className="cover"><div className="pile">{a.art}</div></Media>
                </div>
                <div className="arrival-meta">
                  <div><b>{a.name}</b><small>{a.note}</small></div>
                  <button type="button" aria-label={`Add ${a.name}`}>+</button>
                </div>
              </article>
            ))}
          </div>
          <Drip color="#ffb8a5" />
        </section>

        {/* 4 — FOOTER · midnight cocoa & gold */}
        <section id="contact" className="sec sec-footer" ref={setSection(3)}>
          <div className="foot-head layer">
            <h2>Your <em>sweet spot</em> is waiting.</h2>
          </div>
          <div className="cta-row layer"><DripButton tone="gold">Try it now</DripButton></div>

          <div className="bowl-two" aria-hidden="true">
            <div className="bowl-two-in"><img src="/bowl.webp" alt="" loading="lazy" decoding="async" /></div>
          </div>
          <div className="rain" aria-hidden="true">
            {RAIN.map(([left, bottom, w, art, rot], i) => (
              <div key={i} className="r" data-r={rot} style={{ left: `${left}%`, bottom: `${bottom + 12}%`, width: w }}>{art}</div>
            ))}
          </div>

          <footer className="foot layer">
            <span className="foot-logo">Sweet Spot</span>
            <nav aria-label="Footer">
              <a href="#home">Home</a><a href="#about">About</a><a href="#arrivals">Arrivals</a>
              <a href="mailto:hello@sweetspot.in">hello@sweetspot.in</a>
            </nav>
            <span className="foot-copy">© 2026 Sweet Spot</span>
          </footer>
        </section>
      </main>
    </>
  )
}
