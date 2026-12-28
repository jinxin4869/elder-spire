import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { t } from '../i18n/index.js';
import PixelIcon from './PixelIcon.jsx';

const KIND_META = {
  reward: { icon: 'sparkle', tone: 'gold' },
  rest: { icon: 'flame', tone: 'heal' },
  upgrade: { icon: 'anvil', tone: 'gold' },
  fuse: { icon: 'gem', tone: 'arcane' },
  event: { icon: 'scroll', tone: 'event' },
};

/**
 * GSAP pop-in & sheen sweep feedback banner triggered immediately when the player
 * drafts a reward card, rests/upgrades/fuses at camp, or picks a Mythos event choice.
 */
export default function ActionFeedbackToast({ feedback, lang }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (!feedback) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '.action-feedback-pill',
        { opacity: 0, y: 18, scale: 0.9 },
        { opacity: 1, y: 0, scale: 1, duration: 0.24, ease: 'back.out(1.7)' },
        0
      )
        .fromTo(
          '.action-feedback-sheen',
          { xPercent: -120, opacity: 0.85 },
          { xPercent: 140, opacity: 0, duration: 0.56, ease: 'power2.out' },
          0.1
        )
        .to(
          '.action-feedback-pill',
          { opacity: 0, y: 10, duration: 0.22, ease: 'power2.in' },
          1.35
        );
    }, rootRef);

    return () => ctx.revert();
  }, [feedback]);

  if (!feedback) return null;

  const meta = KIND_META[feedback.kind] || KIND_META.reward;
  let message = '';
  if (feedback.kind === 'reward' && feedback.cardId) {
    message = t(lang, 'actionFeedback.reward', {
      card: t(lang, `cards.${feedback.cardId}.name`),
    });
  } else if (feedback.kind === 'rest') {
    message = t(lang, 'actionFeedback.rest', { heal: feedback.heal ?? 0 });
  } else if (feedback.kind === 'upgrade' && feedback.cardId) {
    message = t(lang, 'actionFeedback.upgrade', {
      card: t(lang, `cards.${feedback.cardId}.name`),
    });
  } else if (feedback.kind === 'fuse' && feedback.cardId) {
    message = t(lang, 'actionFeedback.fuse', {
      card: t(lang, `cards.${feedback.cardId}.name`),
    });
  } else if (feedback.kind === 'event' && feedback.eventId && feedback.choiceId) {
    message = t(lang, 'actionFeedback.event', {
      label: t(lang, `events.${feedback.eventId}.choices.${feedback.choiceId}.label`),
      effect: t(lang, `events.${feedback.eventId}.choices.${feedback.choiceId}.effect`),
    });
  }

  if (!message) return null;

  return (
    <div ref={rootRef} className="action-feedback-overlay" role="status" aria-live="polite">
      <div className={`action-feedback-pill tone-${meta.tone}`}>
        <div className="action-feedback-sheen" aria-hidden="true" />
        <PixelIcon name={meta.icon} size={15} />
        <span className="action-feedback-text">{message}</span>
      </div>
    </div>
  );
}
