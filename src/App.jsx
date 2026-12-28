import { useEffect, useState } from 'react';
import gsap from 'gsap';
import {
  isBgmMuted,
  resolveBgmTrack,
  setBgmMuted,
  setBgmSanityTier,
  setBgmTrack,
  setBgmVolume,
  stopBgm,
  unlockBgmPlayback,
} from './audio/bgm.js';
import { isMuted, setMuted, setSfxVolume, sfx } from './audio/sfx.js';
import ActionFeedbackToast from './components/ActionFeedbackToast.jsx';
import AnalyticsModal from './components/AnalyticsModal.jsx';
import BattleScreen from './components/BattleScreen.jsx';
import BossFinisherOverlay from './components/BossFinisherOverlay.jsx';
import BossIntroOverlay from './components/BossIntroOverlay.jsx';
import CampScreen from './components/CampScreen.jsx';
import CompendiumModal from './components/CompendiumModal.jsx';
import CinematicSceneOverlay from './components/CinematicSceneOverlay.jsx';
import DeckModal from './components/DeckModal.jsx';
import EventScreen from './components/EventScreen.jsx';
import FloorTransitionOverlay from './components/FloorTransitionOverlay.jsx';
import GrandOpeningOverlay from './components/GrandOpeningOverlay.jsx';
import GuideModal from './components/GuideModal.jsx';
import HeaderBar from './components/HeaderBar.jsx';
import MyPageModal from './components/MyPageModal.jsx';
import ResultScreen from './components/ResultScreen.jsx';
import RewardScreen from './components/RewardScreen.jsx';
import SanityModal from './components/SanityModal.jsx';
import SettingsModal from './components/SettingsModal.jsx';
import StageBackdrop from './components/StageBackdrop.jsx';
import TitleScreen from './components/TitleScreen.jsx';
import TitlesModal from './components/TitlesModal.jsx';
import TowerProgressBar from './components/TowerProgressBar.jsx';
import TutorialOverlay from './components/TutorialOverlay.jsx';
import UltimateCutIn from './components/UltimateCutIn.jsx';
import { getInterlude } from './data/interludes.js';
import { DEFAULT_SCENARIO_ID, getScenario, getStageForScenarioFloor } from './data/scenarios.js';
import { markGrandIntroCompleted, shouldAutoShowGrandIntro } from './engine/intro.js';
import { getSanityTier, MAX_SANITY } from './engine/sanity.js';
import { loadSettings, updateSettings } from './engine/settings.js';
import {
  isTutorialCompleted,
  markTutorialCompleted,
  resetTutorialCompleted,
} from './engine/tutorial.js';
import { useGameRun } from './hooks/useGameRun.js';
import { useModals } from './hooks/useModals.js';
import { loadInitialLang, saveLang, t } from './i18n/index.js';

export default function App() {
  const [lang, setLang] = useState(loadInitialLang);
  const [muted, setMutedState] = useState(isMuted);
  const [bgmMuted, setBgmMutedState] = useState(isBgmMuted);
  const [settings, setSettingsState] = useState(loadSettings);
  const [titleScenarioId, setTitleScenarioId] = useState(DEFAULT_SCENARIO_ID);
  const [tutorialDone, setTutorialDone] = useState(isTutorialCompleted);
  const [openingScenarioId, setOpeningScenarioId] = useState(null);
  const [replayEnding, setReplayEnding] = useState(null);
  const [showTrueArchive, setShowTrueArchive] = useState(false);

  const modals = useModals();
  const {
    run,
    savedRun,
    lifetimeStats,
    newlyUnlockedTitles,
    newlyUnlockedTruthLevels,
    lastRunXp,
    cinematics,
    startRun,
    resumeRun,
    discardSave,
    returnToTitle,
    handlePlayCard,
    handleEndTurn,
    handlePickReward,
    handleCampRest,
    handleCampUpgrade,
    handleCampFuse,
    handleEventChoice,
    handleOpenCampEvent,
    handleInterludeChoice,
    handleEquipTitle,
    handleUpdateLoadout,
    handleUpdateProfileName,
    handleImportStats,
  } = useGameRun();

  const [showGrandIntro, setShowGrandIntro] = useState(() =>
    shouldAutoShowGrandIntro({ savedRun, lifetimeStats })
  );

  const handleCompleteGrandIntro = (signedName) => {
    markGrandIntroCompleted();
    if (signedName) {
      handleUpdateProfileName(signedName);
    }
    setShowGrandIntro(false);
  };

  const handleToggleLang = () => {
    sfx.click();
    const next = lang === 'ja' ? 'en' : 'ja';
    setLang(next);
    saveLang(next);
  };

  const handleToggleMute = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
    if (!next) sfx.click();
  };

  const handleToggleBgm = () => {
    const next = setBgmMuted(!bgmMuted);
    setBgmMutedState(next);
    sfx.click();
  };

  const handleChangeSettings = (patch) => {
    setSettingsState((prev) => {
      const next = updateSettings(prev, patch);
      setBgmVolume(next.bgmVolume);
      setSfxVolume(next.sfxVolume);
      if ('sfxVolume' in patch && !muted) {
        sfx.click();
      }
      return next;
    });
  };

  useEffect(() => {
    setBgmVolume(settings.bgmVolume);
    setSfxVolume(settings.sfxVolume);
    gsap.globalTimeline.timeScale(settings.animSpeed === 'fast' ? 1.85 : 1);
  }, [settings]);

  // Unlock Web Audio BGM on first user gesture and switch tracks by game screen
  useEffect(() => {
    const onGesture = () => unlockBgmPlayback();
    window.addEventListener('pointerdown', onGesture, { once: true });
    window.addEventListener('keydown', onGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', onGesture);
      window.removeEventListener('keydown', onGesture);
      stopBgm();
    };
  }, []);

  const bgmTrack = resolveBgmTrack(run, titleScenarioId);
  useEffect(() => {
    setBgmTrack(bgmTrack);
  }, [bgmTrack]);

  const currentStage = run
    ? getStageForScenarioFloor(run.scenarioId, run.floor)
    : getScenario(titleScenarioId).stages[0];
  const currentSanity = run
    ? (run.screen === 'battle' && run.battle ? run.battle.player.sanity : run.player.sanity) ??
      MAX_SANITY
    : MAX_SANITY;
  const sanityTier = run ? getSanityTier(currentSanity) : 'lucid';
  useEffect(() => {
    setBgmSanityTier(sanityTier);
  }, [sanityTier]);
  const isOpeningActive = Boolean(openingScenarioId && run?.screen === 'battle');
  const activeInterlude =
    run?.pendingInterlude && run.screen === 'battle' && !isOpeningActive
      ? getInterlude(run.scenarioId, run.pendingInterlude)
      : null;
  const isInterludeActive = Boolean(activeInterlude);
  const isTutorialActive =
    !tutorialDone &&
    !isOpeningActive &&
    !isInterludeActive &&
    run?.screen === 'battle' &&
    run.floor === 1 &&
    run.battle?.turn === 1 &&
    !cinematics.bossIntro;

  const handleStartRunWithOpening = (options) => {
    startRun(options);
    setOpeningScenarioId(options.scenarioId || 'elder_spire');
  };

  return (
    <div
      className={`app-shell san-vignette-${sanityTier} ${
        settings.animSpeed === 'fast' ? 'is-fast-anim' : ''
      } ${settings.reducedMotion ? 'is-reduced-motion' : ''}`}
    >
      <StageBackdrop theme={currentStage.theme} />

      <div
        className="app-foreground"
        aria-hidden={
          isTutorialActive ||
          isOpeningActive ||
          isInterludeActive ||
          Boolean(replayEnding) ||
          showTrueArchive ||
          showGrandIntro
            ? 'true'
            : undefined
        }
      >
        <HeaderBar
          lang={lang}
          onToggleLang={handleToggleLang}
          muted={muted}
          onToggleMute={handleToggleMute}
          bgmMuted={bgmMuted}
          onToggleBgm={handleToggleBgm}
          run={run}
          equippedTitle={lifetimeStats.equippedTitle}
          tutorialLocked={isTutorialActive || isOpeningActive || isInterludeActive}
          onOpenDeck={() => modals.openModal('deck')}
          onOpenSanity={() => modals.openModal('sanity')}
          onOpenGuide={() => modals.openModal('guide')}
          onOpenSettings={() => modals.openModal('settings')}
          onReturnTitle={() => {
            modals.closeModal();
            setOpeningScenarioId(null);
            returnToTitle();
          }}
        />

        {run && run.screen !== 'result' && (
          <TowerProgressBar currentFloor={run.floor} lang={lang} />
        )}

        {!run && (
          <TitleScreen
            lang={lang}
            lifetimeStats={lifetimeStats}
            savedRun={savedRun}
            selectedScenarioId={titleScenarioId}
            onSelectScenario={setTitleScenarioId}
            onStart={handleStartRunWithOpening}
            onResume={() => {
              setOpeningScenarioId(null);
              resumeRun();
            }}
            onDiscardSave={discardSave}
            onOpenAnalytics={() => modals.openModal('analytics')}
            onOpenCompendium={() => modals.openModal('compendium')}
            onOpenTitles={() => modals.openModal('titles')}
            onOpenMyPage={() => modals.openModal('mypage')}
            onReplayGrandIntro={() => setShowGrandIntro(true)}
          />
        )}

        {run?.screen === 'battle' && (
          <BattleScreen
            lang={lang}
            floor={run.floor}
            stage={currentStage}
            battle={run.battle}
            animState={cinematics.animState}
            ultimateNotice={cinematics.ultimateNotice}
            tutorialLocked={isTutorialActive || isOpeningActive || isInterludeActive}
            onPlayCard={handlePlayCard}
            onEndTurn={handleEndTurn}
          />
        )}

        {run?.screen === 'reward' && (
          <RewardScreen
            lang={lang}
            floor={run.floor}
            stageId={currentStage.id}
            bossId={currentStage.bossId}
            stageClearHeal={run.stageClearHeal}
            newRelicId={run.newRelicId}
            deck={run.deck}
            rewardChoices={run.rewardChoices}
            onPickCard={handlePickReward}
          />
        )}

        {run?.screen === 'camp' && (
          <CampScreen
            lang={lang}
            run={run}
            stage={currentStage}
            onRest={handleCampRest}
            onUpgrade={handleCampUpgrade}
            onFuse={handleCampFuse}
            onExploreEvent={handleOpenCampEvent}
          />
        )}

        {run?.screen === 'event' && (
          <EventScreen
            lang={lang}
            floor={run.floor}
            eventId={run.activeEventId}
            onChoose={handleEventChoice}
          />
        )}

        {run?.screen === 'result' && (
          <ResultScreen
            lang={lang}
            run={run}
            newlyUnlockedTitles={newlyUnlockedTitles}
            newlyUnlockedTruthLevels={newlyUnlockedTruthLevels}
            xpGained={lastRunXp}
            onOpenTrueArchive={() => setShowTrueArchive(true)}
            onRetry={() =>
              handleStartRunWithOpening({
                playerName: run.player.name,
                classId: run.player.classId,
                colorTheme: run.player.colorTheme,
                scenarioId: run.scenarioId || 'elder_spire',
                abyssDepth: run.abyssDepth || 0,
              })
            }
            onBackToTitle={returnToTitle}
          />
        )}

        {modals.isOpen('deck') && run && (
          <DeckModal lang={lang} deck={run.deck} onClose={modals.closeModal} />
        )}

        {modals.isOpen('sanity') && run && (
          <SanityModal
            lang={lang}
            sanity={currentSanity}
            abyssDepth={run.abyssDepth || 0}
            onClose={modals.closeModal}
          />
        )}

        {modals.isOpen('guide') && (
          <GuideModal
            lang={lang}
            onReplayTutorial={() => {
              resetTutorialCompleted();
              setTutorialDone(false);
            }}
            onClose={modals.closeModal}
          />
        )}

        {modals.isOpen('settings') && (
          <SettingsModal
            lang={lang}
            settings={settings}
            bgmMuted={bgmMuted}
            muted={muted}
            onChangeSettings={handleChangeSettings}
            onToggleBgm={handleToggleBgm}
            onToggleMute={handleToggleMute}
            onReplayTutorial={() => {
              resetTutorialCompleted();
              setTutorialDone(false);
            }}
            onClose={modals.closeModal}
          />
        )}

        {modals.isOpen('analytics') && (
          <AnalyticsModal
            lang={lang}
            lifetimeStats={lifetimeStats}
            onClose={modals.closeModal}
          />
        )}

        {modals.isOpen('compendium') && (
          <CompendiumModal
            lang={lang}
            lifetimeStats={lifetimeStats}
            onClose={modals.closeModal}
          />
        )}

        {modals.isOpen('titles') && (
          <TitlesModal
            lang={lang}
            lifetimeStats={lifetimeStats}
            onEquip={handleEquipTitle}
            onClose={modals.closeModal}
          />
        )}

        {modals.isOpen('mypage') && (
          <MyPageModal
            lang={lang}
            lifetimeStats={lifetimeStats}
            onUpdateLoadout={handleUpdateLoadout}
            onUpdateProfileName={handleUpdateProfileName}
            onImportStats={handleImportStats}
            onReplayEnding={(payload) => setReplayEnding(payload)}
            onReplayTrueArchive={() => setShowTrueArchive(true)}
            onReplayGrandIntro={() => {
              modals.closeModal();
              setShowGrandIntro(true);
            }}
            onOpenAnalytics={() => modals.openModal('analytics')}
            onOpenCompendium={() => modals.openModal('compendium')}
            onOpenTitles={() => modals.openModal('titles')}
            onClose={modals.closeModal}
          />
        )}

        <FloorTransitionOverlay
          transition={cinematics.floorTransition}
          lang={lang}
          onDone={cinematics.dismissFloorTransition}
        />
        <ActionFeedbackToast feedback={cinematics.actionFeedback} lang={lang} />
        <UltimateCutIn cutIn={cinematics.cutIn} lang={lang} />
        <BossIntroOverlay
          intro={cinematics.bossIntro}
          lang={lang}
          onDone={cinematics.dismissBossIntro}
        />
        <BossFinisherOverlay
          finisher={cinematics.bossFinisher}
          lang={lang}
          onDone={cinematics.completeBossFinisher}
        />
      </div>

      {isOpeningActive && (
        <CinematicSceneOverlay
          key={`opening_${openingScenarioId}`}
          lang={lang}
          scenarioId={openingScenarioId}
          mood="opening"
          kicker={t(lang, 'cinema.openingKicker')}
          locationTitle={t(lang, `cinema.openings.${openingScenarioId}.location`)}
          pages={[
            t(lang, `cinema.openings.${openingScenarioId}.p1`),
            t(lang, `cinema.openings.${openingScenarioId}.p2`),
          ]}
          finishLabel={t(lang, 'cinema.begin')}
          onComplete={() => setOpeningScenarioId(null)}
        />
      )}

      {activeInterlude && (
        <CinematicSceneOverlay
          key={activeInterlude.id}
          lang={lang}
          scenarioId={run.scenarioId}
          mood={activeInterlude.mood}
          stageCutOffset={run.pendingInterlude === 'after_stage1' ? 2 : 3}
          kicker={t(
            lang,
            run.pendingInterlude === 'after_stage1'
              ? 'cinema.interludeStage1Kicker'
              : 'cinema.interludeStage2Kicker'
          )}
          locationTitle={t(
            lang,
            `cinema.interludes.${run.scenarioId}.${run.pendingInterlude}.location`
          )}
          portraitSprite={activeInterlude.npcSprite}
          speakerName={t(
            lang,
            `cinema.interludes.${run.scenarioId}.${run.pendingInterlude}.speaker`
          )}
          pages={[
            t(lang, `cinema.interludes.${run.scenarioId}.${run.pendingInterlude}.p1`),
            t(lang, `cinema.interludes.${run.scenarioId}.${run.pendingInterlude}.p2`),
          ]}
          choices={activeInterlude.choices.map((ch) => ({
            id: ch.id,
            label: t(
              lang,
              `cinema.interludes.${run.scenarioId}.${run.pendingInterlude}.choices.${ch.id}`
            ),
            effect: t(
              lang,
              ch.id === 'aid_ward'
                ? 'cinema.interludeEffectWard'
                : 'cinema.interludeEffectInsight',
              {
                hp: ch.hpDelta,
                san: ch.sanDelta,
                awakening: ch.awakeningDelta,
              }
            ),
          }))}
          onChoose={(choiceId) => handleInterludeChoice(choiceId)}
          onComplete={() => handleInterludeChoice(null)}
        />
      )}

      {replayEnding && (
        <CinematicSceneOverlay
          key={`replay_${replayEnding.scenarioId}_${replayEnding.endingId}`}
          lang={lang}
          scenarioId={replayEnding.scenarioId}
          mood={replayEnding.tier}
          kicker={`${t(lang, `scenarios.${replayEnding.scenarioId}.title`)} · ${t(lang, `endings.${replayEnding.endingId}.badge`)}`}
          locationTitle={replayEnding.title}
          pages={[replayEnding.epilogue]}
          finishLabel={t(lang, 'deckModal.close')}
          onComplete={() => setReplayEnding(null)}
        />
      )}

      {showTrueArchive && (
        <CinematicSceneOverlay
          key="true_archive_cinema"
          lang={lang}
          scenarioId="dream_quest_kadath"
          mood="madness"
          kicker={t(lang, 'truthArchive.cinema.kicker')}
          locationTitle={t(lang, 'truthArchive.cinema.location')}
          pages={[
            t(lang, 'truthArchive.cinema.p1'),
            t(lang, 'truthArchive.cinema.p2'),
            t(lang, 'truthArchive.cinema.p3'),
          ]}
          finishLabel={t(lang, 'deckModal.close')}
          onComplete={() => setShowTrueArchive(false)}
        />
      )}

      {showGrandIntro && !run && (
        <GrandOpeningOverlay
          lang={lang}
          initialName={lifetimeStats.profileName || ''}
          onToggleLang={handleToggleLang}
          onComplete={handleCompleteGrandIntro}
        />
      )}

      {isTutorialActive && (
        <TutorialOverlay
          lang={lang}
          onComplete={() => {
            markTutorialCompleted();
            setTutorialDone(true);
          }}
        />
      )}
    </div>
  );
}
