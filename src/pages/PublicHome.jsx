import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./pmhome.css";

const STEPS = [
  ["Publisher link clicked", "The campaign link sends the click to Pidmetric."],
  ["Click recorded", "Pidmetric records the campaign, publisher, and click ID."],
  ["Visitor redirected", "The advertiser’s tracking URL receives the click ID."],
  ["Conversion matched", "The advertiser sends the same ID back in an S2S postback."],
];

const IDLE_STATUS = "Click → Redirect → Postback";

const PublicHome = () => {
  const [stage, setStage] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const reduced = useRef(false);

  useEffect(() => {
    reduced.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced.current) {
      setStage(0);
      setPlaying(true);
    }
  }, []);

  useEffect(() => {
    if (!playing) return undefined;
    if (stage === STEPS.length - 1) {
      const t = setTimeout(() => setPlaying(false), 2300);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStage((s) => s + 1), 1550);
    return () => clearTimeout(t);
  }, [playing, stage]);

  const finished = !playing && stage === STEPS.length - 1;
  const toggleLabel = playing ? "Pause" : finished ? "Play again" : stage < 0 ? "Play" : "Resume";

  const onToggle = () => {
    if (playing) return setPlaying(false);
    if (finished || stage < 0) setStage(0);
    setPlaying(true);
  };
  const onReplay = () => {
    setStage(0);
    setPlaying(true);
  };

  return (
    <div className="pm">
      <header className="bar">
        <div className="shell navbar">
          <Link className="logo" to="/home" aria-label="Pidmetric home">
            <img src="/logo.png" alt="Pidmetric" style={{ height: 48, width: "auto" }} />
          </Link>
          <nav className="navlinks" aria-label="Main navigation">
            <a href="#how-it-works">How it works</a>
            <Link to="/privacy">Privacy policy</Link>
            <Link to="/">Login</Link>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="shell hero-inner">
            <div>
              <p className="product-label">Server-to-server tracking</p>
              <h1>
                Follow the click.<span>Match the conversion.</span>
              </h1>
              <p className="lede">
                Pidmetric connects campaign clicks to advertiser-reported signups, purchases, and other
                conversions through a server-to-server postback.
              </p>
              <a className="primary" href="#how-it-works">See how it works</a>
            </div>

            <figure className={`demo${playing ? "" : " paused"}`}>
              <figcaption className="demo-head">
                <span>Follow a click ID</span>
                <span className="tag">Illustrative demo</span>
              </figcaption>
              <div className="demo-body">
                <p className="demo-id">Example click ID <code>pm_demo_42</code></p>
                <ol className="timeline">
                  {STEPS.map(([title, detail], i) => (
                    <li
                      key={title}
                      className={`step${i === stage ? " active" : ""}${i < stage ? " done" : ""}`}
                    >
                      <span className="dot" aria-hidden="true">{i + 1}</span>
                      <div>
                        <strong>{title}</strong>
                        <span className="detail">{detail}</span>
                      </div>
                    </li>
                  ))}
                </ol>
                <div className="progress" aria-hidden="true">
                  {STEPS.map((s, i) => (
                    <i key={s[0]} className={i <= stage ? "filled" : ""} />
                  ))}
                </div>
              </div>
              <div className="demo-foot">
                <p>{stage < 0 ? IDLE_STATUS : STEPS[stage][0]}</p>
                <div className="controls">
                  <button type="button" onClick={onToggle}>{toggleLabel}</button>
                  <button type="button" onClick={onReplay}>Replay</button>
                </div>
              </div>
            </figure>
          </div>
        </section>

        <section id="how-it-works" className="shell workflow">
          <div className="workflow-grid">
            <div>
              <h2>How S2S tracking works</h2>
              <p className="section-p">
                The browser handles the redirect. The advertiser’s server reports the conversion.
              </p>
            </div>
            <ol className="explain">
              <li>
                <h3>Record the campaign click</h3>
                <p>A visitor clicks a publisher’s campaign link. Pidmetric records the click against the campaign and publisher.</p>
              </li>
              <li>
                <h3>Pass the click ID</h3>
                <p>Pidmetric redirects the visitor to the advertiser’s tracking URL or landing page. The advertiser integration captures the Pidmetric click ID.</p>
              </li>
              <li>
                <h3>Match the postback</h3>
                <p>After a conversion, the advertiser’s server sends back that same click ID. Pidmetric uses it to attribute the event to the original click.</p>
              </li>
            </ol>
          </div>
        </section>
      </main>

      <footer className="contact-line">
        <div className="shell end">
          <a className="logo" href="#top">Pidmetric</a>
          <Link to="/privacy">Privacy policy</Link>
        </div>
      </footer>
    </div>
  );
};

export default PublicHome;
