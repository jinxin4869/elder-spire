import { useEffect, useState } from 'react';
import { GUIDE_TABS } from '../engine/tutorial.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

export default function GuideModal({ lang, onReplayTutorial, onClose }) {
  const [activeTab, setActiveTab] = useState('basics');

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const points = [1, 2, 3].map((idx) => t(lang, `guide.tabs.${activeTab}.p${idx}`));

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="panel-box modal-box guide-modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-head">
          <h2 className="icon-label">
            <PixelIcon name="question" size={18} />
            <span>{t(lang, 'guide.title')}</span>
          </h2>
          <button type="button" className="pixel-btn btn-sm" onClick={onClose}>
            {t(lang, 'deckModal.close')}
          </button>
        </div>

        <div className="pile-tabs" role="tablist">
          {GUIDE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`pixel-btn btn-sm icon-label ${
                activeTab === tab.id ? 'btn-primary' : 'btn-ghost'
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <PixelIcon name={tab.icon} size={13} />
              <span>{t(lang, `guide.tabs.${tab.id}.label`)}</span>
            </button>
          ))}
        </div>

        <section className="guide-content-card">
          <h3>{t(lang, `guide.tabs.${activeTab}.heading`)}</h3>
          <ul className="guide-bullet-list">
            {points.map((text, idx) => (
              <li key={idx}>{text}</li>
            ))}
          </ul>
        </section>

        {onReplayTutorial && (
          <div className="guide-footer">
            <button
              type="button"
              className="pixel-btn btn-sm btn-ghost"
              onClick={() => {
                onReplayTutorial();
                onClose();
              }}
            >
              {t(lang, 'guide.replayTutorial')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
