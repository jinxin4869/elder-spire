/**
 * Run score calculation & SNS share text formatting for post-expedition evaluation.
 */

export const GAME_PUBLIC_URL = 'https://elder-spire.vercel.app';

export function calculateRunScore({
  floorReached = 1,
  victory = false,
  remainingHp = 0,
  totalTurns = 1,
  totalDamageDealt = 0,
}) {
  const floorPts = floorReached * 100;
  const clearBonus = victory ? 500 : 0;
  const hpBonus = Math.max(0, remainingHp) * 5;
  const speedBonus = Math.max(0, 300 - totalTurns * 10);
  const damageBonus = Math.floor(Math.max(0, totalDamageDealt) * 0.5);
  return floorPts + clearBonus + hpBonus + speedBonus + damageBonus;
}

/**
 * Formats a concise, copy-ready expedition summary for sharing on X, Discord, or LINE.
 */
export function formatRunShareText({
  lang = 'ja',
  victory = false,
  defeatReason = 'hp',
  scenarioTitle = '',
  className = '',
  abyssDepth = 0,
  floorReached = 1,
  finalSanity = 100,
  score = 0,
  endingBadge = '',
  endingTitle = '',
  url = GAME_PUBLIC_URL,
}) {
  const depthTag = abyssDepth > 0 ? ` / ${lang === 'en' ? `Depth Lv${abyssDepth}` : `深淵Lv${abyssDepth}`}` : '';

  if (lang === 'en') {
    const statusLine = victory
      ? `ELDER SPIRE CLEARED! (${scenarioTitle}${depthTag})`
      : defeatReason === 'madness'
        ? `ELDER SPIRE — Lost to Madness on ${floorReached}F (${scenarioTitle}${depthTag})`
        : `ELDER SPIRE — Fallen on ${floorReached}F (${scenarioTitle}${depthTag})`;
    const endLine = victory && endingTitle ? `\nEnding: ${endingBadge} ${endingTitle}` : '';
    return `${statusLine}\nClass: ${className} | SAN: ${finalSanity}/100 | Score: ${score}${endLine}\n#ElderSpire ${url}`;
  }

  const statusLine = victory
    ? `【ELDER SPIRE 制覇】${scenarioTitle}${depthTag}`
    : defeatReason === 'madness'
      ? `【ELDER SPIRE 発狂ロスト】${scenarioTitle}${depthTag}（${floorReached}F）`
      : `【ELDER SPIRE 探索記録】${scenarioTitle}${depthTag}（${floorReached}F到達）`;
  const endLine = victory && endingTitle ? `\n到達結末: ${endingBadge}「${endingTitle}」` : '';
  return `${statusLine}\nクラス: ${className} / 残SAN: ${finalSanity} / スコア: ${score}${endLine}\n#ElderSpire ${url}`;
}
