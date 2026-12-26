import { useState } from 'react';
import { TUTORIAL_STEPS } from '../engine/tutorial.js';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

export default function TutorialOverlay({ lang, onComplete }) {
  const [stepIdx, setStepIdx] = useState(0);
  const stepKey = TUTORIAL_STEPS[stepIdx];
  const isLast = stepIdx >= TUTORIAL_STEPS.length - 1;

  return (
    <aside className="tutorial-strip" role="region" aria-label={t(lang, 'tutorial.label')}>
      <div className="tutorial-strip-head">
        <span className="tutorial-step-badge icon-label">
          <PixelIcon name="sparkle" size={13} />
          <strong>
            {t(lang, 'tutorial.badge', {
              step: stepIdx + 1,
              total: TUTORIAL_STEPS.length,
            })}
          </strong>
        </span>
        <strong className="tutorial-step-title">
          {t(lang, `tutorial.${stepKey}.title`)}
        </strong>
      </div>

      <p className="tutorial-step-body">{t(lang, `tutorial.${stepKey}.body`)}</p>

      <div className="tutorial-strip-actions">
        <button
          type="button"
          className="pixel-btn btn-sm btn-ghost"
          onClick={onComplete}
        >
          {t(lang, 'tutorial.skip')}
        </button>
        <button
          type="button"
          className="pixel-btn btn-sm btn-primary"
          onClick={() => {
            if (isLast) {
              onComplete();
            } else {
              setStepIdx((prev) => prev + 1);
            }
          }}
        >
          {isLast ? t(lang, 'tutorial.finish') : t(lang, 'tutorial.next')}
        </button>
      </div>
    </aside>
  );
}
