import React, { useState, useEffect, useCallback } from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import styles from './index.module.css';

const SLIDES = [
  {
    id: 'opening',
    content: (
      <>
        <p className={styles.large}>We are AI engineers.</p>
        <p>
          We believe technology should give time back to people —<br />
          to live, to rest, to create, to flourish.
        </p>
        <p>We are watching AI move the other way.</p>
        <p className={styles.emphasis}>We think we can nudge it back.</p>
      </>
    ),
  },
  {
    id: 'values',
    content: (
      <>
        <p className={styles.label}>Through this belief, we have come to value:</p>
        <table className={styles.values}>
          <tbody>
            <tr><td><strong>Human ownership</strong></td><td className={styles.over}>over</td><td>platform control</td></tr>
            <tr><td><strong>Amplification</strong></td><td className={styles.over}>over</td><td>replacement</td></tr>
            <tr><td><strong>Time returned</strong></td><td className={styles.over}>over</td><td>output extracted</td></tr>
            <tr><td><strong>Judgment</strong></td><td className={styles.over}>over</td><td>information</td></tr>
            <tr><td><strong>Expertise earned</strong></td><td className={styles.over}>over</td><td>access rented</td></tr>
          </tbody>
        </table>
        <p className={styles.note}>
          <em>That is, while there is value in the items on the right,<br />
          we value the items on the left more.</em>
        </p>
      </>
    ),
  },
  {
    id: 'beliefs',
    content: (
      <>
        <p className={styles.label}>We believe:</p>
        <ul className={styles.beliefs}>
          <li>AI that serves only productivity serves only capital</li>
          <li>Intelligence concentrated in platforms is intelligence taken from people</li>
          <li>Professional identity belongs to the person who built it</li>
          <li>A system that has never been wrong is not experienced — it is untested</li>
          <li><em>The right answer is sometimes: this exceeds my confidence, ask the human</em></li>
        </ul>
      </>
    ),
  },
  {
    id: 'experiment',
    content: (
      <>
        <p className={styles.large}>Our first experiment is an AI Twin.</p>
        <p>
          A human-owned, evolving representation of a person's professional judgment.
        </p>
        <p>Not because AI Twins solve everything.</p>
        <p className={styles.emphasis}>
          Because <em>ownership of intelligence</em> is where the reclamation begins.
        </p>
      </>
    ),
  },
  {
    id: 'refrain',
    content: (
      <>
        <p className={styles.refrain}><em>Technology should serve humanity.</em></p>
        <p className={styles.refrain}><em>Not just enrich a few.</em></p>
        <p className={styles.refrain}><em>Not just extract more from everyone else.</em></p>
        <div className={styles.actions}>
          <Link className="button button--primary button--lg" to="/docs/ai-twin-definition">
            Read the Docs
          </Link>
          <Link className="button button--secondary button--lg" to="/experiments/twin-interview-skill">
            The Experiment
          </Link>
        </div>
      </>
    ),
  },
];

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((index) => {
    if (animating || index === current) return;
    setAnimating(true);
    setCurrent(index);
    setTimeout(() => setAnimating(false), 400);
  }, [animating, current]);

  const prev = useCallback(() => goTo(Math.max(current - 1, 0)), [current, goTo]);
  const next = useCallback(() => goTo(Math.min(current + 1, SLIDES.length - 1)), [current, goTo]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next();
      if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') prev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  return (
    <Layout title="Manifesto" description="An experiment in human-centered AI">
      <div className={styles.stage}>
        <div className={styles.card}>
          <div className={styles.slideTrack}>
            {SLIDES.map((slide, i) => (
              <div
                key={slide.id}
                className={`${styles.slide} ${i === current ? styles.active : ''}`}
                aria-hidden={i !== current}
              >
                <div className={styles.slideContent}>{slide.content}</div>
              </div>
            ))}
          </div>

          <div className={styles.cardNav}>
            <div className={styles.dots}>
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`${styles.dot} ${i === current ? styles.dotActive : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <span className={styles.counter}>{current + 1} / {SLIDES.length}</span>

            <div className={styles.navArrows}>
              <button className={styles.arrow} onClick={prev} disabled={current === 0} aria-label="Previous slide">←</button>
              <button className={styles.arrow} onClick={next} disabled={current === SLIDES.length - 1} aria-label="Next slide">→</button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
