import React, { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import gsap from 'gsap';
import './styles.css';

const flavors = [
  { name: 'Inky Vanilla Vaudeville', color: 'bg-cream', note: 'Bean-flecked swirls with a tap-dancing waffle crunch.' },
  { name: 'Cherry Bowtie Bop', color: 'bg-coral', note: 'Soda-shop cherry with candied black sesame sprinkles.' },
  { name: 'Minty Moon Mischief', color: 'bg-mint', note: 'Cool mint, chocolate planets, and marshmallow moon dust.' },
  { name: 'Banana Peel Boogie', color: 'bg-butter', note: 'Caramelized banana custard that slips into salty pretzel bits.' },
];

function CartoonCone() {
  return (
    <svg className="hero-cone" viewBox="0 0 360 430" aria-hidden="true">
      <defs>
        <filter id="wiggle"><feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="1.4"/></filter>
      </defs>
      <g filter="url(#wiggle)">
        <path className="ink fill-wafer" d="M129 215 L245 215 L193 398 Z" />
        <path className="ink line" d="M147 257 C173 274 197 285 225 295" />
        <path className="ink line" d="M134 310 C159 326 179 335 207 344" />
        <path className="ink line" d="M225 248 C203 266 177 292 151 333" />
        <path className="ink fill-mint" d="M84 164 C64 115 110 68 156 90 C171 47 235 49 247 101 C297 100 324 157 286 194 C298 226 251 249 225 224 C191 256 132 245 126 206 C104 214 85 194 84 164 Z" />
        <path className="ink fill-coral" d="M126 127 C119 91 154 65 185 82 C201 42 253 56 257 98 C292 105 300 149 271 168 C256 192 220 190 204 168 C176 193 132 171 126 127 Z" />
        <circle className="ink fill-ink" cx="148" cy="151" r="8" />
        <circle className="ink fill-ink" cx="232" cy="144" r="8" />
        <path className="ink smile" d="M164 178 C185 199 220 194 236 172" />
        <path className="ink arm left-arm" d="M105 194 C54 202 48 151 72 143" />
        <path className="ink arm right-arm" d="M274 191 C327 177 321 129 295 130" />
        <path className="ink leg left-leg" d="M171 393 C150 423 117 411 127 390" />
        <path className="ink leg right-leg" d="M205 392 C225 421 258 409 248 388" />
      </g>
    </svg>
  );
}

function Navbar() {
  return <nav className="navbar"><a className="brand" href="#top">Wobbly Scoops</a><div className="nav-links"><a href="#flavors">Flavors</a><a href="#shakes">Milkshakes</a><a href="#visit">Visit</a></div><button className="ticket-btn">Order a Scoop</button></nav>;
}

function App() {
  const root = useRef(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pop-in', { y: 30, opacity: 0, stagger: 0.12, duration: 0.8, ease: 'back.out(1.8)' });
      gsap.to('.hero-cone', { y: -18, rotate: 2, repeat: -1, yoyo: true, duration: 1.4, ease: 'sine.inOut' });
      gsap.to('.eye-dot', { scaleY: 0.12, repeat: -1, repeatDelay: 2.5, yoyo: true, transformOrigin: 'center', duration: 0.08 });
      gsap.to('.marquee-track', { xPercent: -50, repeat: -1, duration: 18, ease: 'none' });
    }, root);
    return () => ctx.revert();
  }, []);

  return <main id="top" ref={root}>
    <Navbar />
    <section className="hero section-pad">
      <div className="hero-copy">
        <p className="eyebrow pop-in">Est. 1932-ish • Hand-drawn happiness</p>
        <h1 className="pop-in">Scoops with a wiggle, shakes with a grin.</h1>
        <p className="lede pop-in">A fictional ice cream parlor dipped in grainy ink, rubber-hose limbs, jaunty loops, and Saturday-morning mischief.</p>
        <div className="hero-actions pop-in"><a className="primary" href="#flavors">See weekly flavors</a><a className="secondary" href="#shakes">Meet the shakes</a></div>
      </div>
      <div className="stage pop-in"><CartoonCone /><span className="burst burst-one">Zing!</span><span className="burst burst-two">Wow!</span></div>
    </section>

    <div className="marquee"><div className="marquee-track"><span>★ Freshly churned cartoon custard ★ Rubber hose cones ★ Malted mayhem ★</span><span>★ Freshly churned cartoon custard ★ Rubber hose cones ★ Malted mayhem ★</span></div></div>

    <section id="flavors" className="section-pad flavors">
      <p className="eyebrow">This week's shorts</p><h2>Weekly Ice Cream Flavors</h2>
      <div className="flavor-grid">{flavors.map((flavor, i) => <article className="flavor-card" key={flavor.name}><div className={`scoop ${flavor.color}`}><span className="eye-dot"></span><span className="eye-dot"></span></div><h3>{flavor.name}</h3><p>{flavor.note}</p><span className="episode">Episode 0{i + 1}</span></article>)}</div>
    </section>

    <section id="shakes" className="section-pad shake-shop">
      <div><p className="eyebrow">Milkshake matinee</p><h2>The Moonwalk Malt</h2><p>Triple-thick fudge, toasted marshmallow foam, striped paper straw, and a smiling glass that shimmy-shakes when the jukebox sneezes.</p><ul><li>Hand-spun with oat or dairy cream</li><li>Topped with a chocolate top hat</li><li>Served in a frosty black-and-cream collector cup</li></ul></div>
      <div className="shake-illustration" aria-hidden="true"><div className="straw"></div><div className="glass"><span className="shine"></span><span className="face">◡</span></div><div className="shoe shoe-left"></div><div className="shoe shoe-right"></div></div>
    </section>

    <footer id="visit" className="footer"><h2>Roll on by!</h2><p>123 Flipbook Lane • Open whenever the title card says so</p><p className="fine-print">No real ice cream was harmed in the making of this frontend.</p></footer>
  </main>;
}

createRoot(document.getElementById('root')).render(<App />);
