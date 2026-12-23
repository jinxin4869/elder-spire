import { useEffect, useRef, useState } from 'react';
import { CLASS_LIST } from '../data/classes.js';
import { AVATAR_PALETTES, DEFAULT_PALETTE_ID } from '../data/palettes.js';
import { t } from '../i18n/index.js';
import PixelSprite from './PixelSprite.jsx';

function StatBars({ value }) {
  return (
    <span className="stat-pips" aria-label={`${value}/5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <span key={i} className={`stat-pip ${i <= value ? 'filled' : ''}`} />
      ))}
    </span>
  );
}

export default function TitleScreen({ lang, lifetimeStats, onStart }) {
  const [playerName, setPlayerName] = useState('');
  const [selectedClass, setSelectedClass] = useState('warrior');
  const [colorTheme, setColorTheme] = useState(DEFAULT_PALETTE_ID);
  const [previewAnim, setPreviewAnim] = useState('idle');
  const previewTimerRef = useRef(null);

  useEffect(
    () => () => {
      if (previewTimerRef.current) clearTimeout(previewTimerRef.current);
    },
    []
  );

  const handleSelectClass = (classId) => {
    setSelectedClass(classId);
    setPreviewAnim('attack');
    if (previewTimerRef.current) clearTimeout(previewTimerRef.current);
    previewTimerRef.current = setTimeout(() => {
      setPreviewAnim('idle');
    }, 460);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onStart({
      playerName: playerName.trim() || t(lang, 'title.defaultName'),
      classId: selectedClass,
      colorTheme,
    });
  };

  return (
    <main className="screen title-screen">
      <section className="hero-banner">
        <div className="hero-sprites-showcase">
          <PixelSprite name="avatar_of_cthulhu" size={88} anim="float" />
        </div>
        <h1 className="game-title">{t(lang, 'app.title')}</h1>
        <p className="game-subtitle">{t(lang, 'app.subtitle')}</p>
        <p className="game-prologue">{t(lang, 'app.prologue')}</p>
      </section>

      <form className="setup-panel" onSubmit={handleSubmit}>
        <div className="name-field">
          <label htmlFor="player-name">{t(lang, 'title.nameLabel')}</label>
          <input
            id="player-name"
            type="text"
            maxLength={18}
            value={playerName}
            onChange={(e) => setPlayerName(e.target.value)}
            placeholder={t(lang, 'title.namePlaceholder')}
            className="pixel-input"
          />
        </div>

        <div className="class-picker">
          <h2 className="section-heading">{t(lang, 'title.selectClass')}</h2>
          <div className="class-grid">
            {CLASS_LIST.map((cls) => {
              const active = selectedClass === cls.id;
              return (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => handleSelectClass(cls.id)}
                  className={`class-card ${active ? 'is-selected' : ''}`}
                  style={{ '--class-accent': cls.accent }}
                >
                  <div className="class-card-head">
                    <PixelSprite
                      name={cls.sprite}
                      size={80}
                      anim={active ? previewAnim : 'still'}
                      colorTheme={colorTheme}
                    />
                    <div className="class-card-titles">
                      <span className="class-name">{t(lang, `classes.${cls.id}.name`)}</span>
                      <span className="class-role">{t(lang, `classes.${cls.id}.role`)}</span>
                      <span className="class-hp">HP {cls.maxHp}</span>
                    </div>
                  </div>

                  <p className="class-desc">{t(lang, `classes.${cls.id}.desc`)}</p>

                  <div className="class-ratings">
                    <div>
                      <span>{t(lang, 'title.statAttack')}</span>
                      <StatBars value={cls.ratings.attack} />
                    </div>
                    <div>
                      <span>{t(lang, 'title.statDefense')}</span>
                      <StatBars value={cls.ratings.defense} />
                    </div>
                    <div>
                      <span>{t(lang, 'title.statMagic')}</span>
                      <StatBars value={cls.ratings.magic} />
                    </div>
                  </div>

                  <div className="class-ultimate">
                    <span>{t(lang, 'title.ultimateLabel')}:</span>{' '}
                    <strong>{t(lang, `cards.${cls.ultimateCardId}.name`)}</strong>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="palette-picker">
          <span className="section-heading">{t(lang, 'title.selectPalette')}</span>
          <div className="palette-swatches" role="radiogroup" aria-label={t(lang, 'title.selectPalette')}>
            {AVATAR_PALETTES.map((item) => {
              const selected = colorTheme === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  className={`palette-swatch ${selected ? 'is-selected' : ''}`}
                  onClick={() => setColorTheme(item.id)}
                >
                  <span className="swatch-dot" style={{ background: item.swatch }} />
                  <span>{t(lang, `palettes.${item.id}`)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="start-action">
          <button type="submit" className="pixel-btn btn-primary btn-lg">
            {t(lang, 'title.startRun')}
          </button>
        </div>
      </form>

      {lifetimeStats.totalRuns > 0 && (
        <section className="lifetime-strip">
          <span className="lifetime-label">{t(lang, 'title.bestRecord')}</span>
          <div className="lifetime-metrics">
            <span>
              {t(lang, 'title.runs')}: <strong>{lifetimeStats.totalRuns}</strong>
            </span>
            <span>
              {t(lang, 'title.clears')}: <strong>{lifetimeStats.totalClears}</strong>
            </span>
            <span>
              {t(lang, 'title.bestFloor')}: <strong>{lifetimeStats.bestFloor}F</strong>
            </span>
          </div>
        </section>
      )}
    </main>
  );
}
