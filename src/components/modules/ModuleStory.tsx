import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Coins,
  Crown,
  History,
  Moon,
  RotateCcw,
  Skull,
  Undo2,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { soundEngine } from '../../audio/soundEngine';
import type { CitizenAnimalType } from '../../three/PlanetScene';
import {
  NPC_STORY_EPISODES,
  NpcStoryEpisode,
  StoryActBanner,
  StoryChoice,
  StoryEndingCategory,
  StorySubtitleMode,
} from '../../data/storyData';
import { ENDING_2D_ARTWORK, STORY_3D_ARTWORK } from './storyArtwork';
import { Story3DStage } from './Story3DStage';
import { StoryCharacterPortrait, StoryEndingIllustration } from './StoryPortraits';

interface ModuleStoryProps {
  initialNpcType?: CitizenAnimalType | null;
  onAwardPoints: (coins: number, prosperity: number) => void;
  onClose: () => void;
}

interface LogEntry {
  nodeId: string;
  speakerEn: string;
  speakerZh: string;
  textEn: string;
  textZh: string;
  voiceGender?: 'female' | 'male';
  isChoice?: boolean;
}

interface CheckpointSnapshot {
  nodeId: string;
  historyLength: number;
  actBanner: StoryActBanner | null;
}

const STORAGE_KEY = 'terralingo_story_endings_v2';

function loadUnlockedEndings(): Record<string, StoryEndingCategory[]> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export const ModuleStory: React.FC<ModuleStoryProps> = ({
  initialNpcType = null,
  onAwardPoints,
  onClose,
}) => {
  const initialEpisode = useMemo(() => {
    if (!initialNpcType) return null;
    return NPC_STORY_EPISODES.find(ep => ep.npcType === initialNpcType) || null;
  }, [initialNpcType]);

  const [selectedEpisode, setSelectedEpisode] = useState<NpcStoryEpisode | null>(initialEpisode);
  const [currentNodeId, setCurrentNodeId] = useState<string>(initialEpisode?.startNodeId || '');
  const [subtitleMode, setSubtitleMode] = useState<StorySubtitleMode>('bilingual');
  const [autoSpeak, setAutoSpeak] = useState<boolean>(true);
  const [isSlowVoice, setIsSlowVoice] = useState<boolean>(false);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [historyLog, setHistoryLog] = useState<LogEntry[]>([]);
  const [checkpoints, setCheckpoints] = useState<CheckpointSnapshot[]>([]);
  const [currentActBanner, setCurrentActBanner] = useState<StoryActBanner | null>(
    initialEpisode ? initialEpisode.nodes[initialEpisode.startNodeId]?.actBanner || null : null
  );
  const [cutsceneBanner, setCutsceneBanner] = useState<{
    actNumber: string;
    titleEn: string;
    titleZh: string;
    subtitleZh: string;
    tone?: 'act' | 'good' | 'bad' | 'death';
  } | null>(
    initialEpisode && initialEpisode.nodes[initialEpisode.startNodeId]?.actBanner
      ? {
          ...initialEpisode.nodes[initialEpisode.startNodeId]!.actBanner!,
          tone: 'act',
        }
      : null
  );
  const [claimedEndingKeys, setClaimedEndingKeys] = useState<Record<string, boolean>>({});
  const [unlockedEndings, setUnlockedEndings] = useState<Record<string, StoryEndingCategory[]>>(() =>
    loadUnlockedEndings()
  );

  const cutsceneTimerRef = useRef<number | null>(null);
  const currentNode = selectedEpisode ? selectedEpisode.nodes[currentNodeId] : undefined;
  const voiceRate = isSlowVoice ? 0.66 : 0.86;

  useEffect(() => {
    return () => {
      if (cutsceneTimerRef.current) window.clearTimeout(cutsceneTimerRef.current);
      soundEngine.stopSpeech();
    };
  }, []);

  const triggerCutscene = useCallback(
    (
      banner: {
        actNumber: string;
        titleEn: string;
        titleZh: string;
        subtitleZh: string;
        tone?: 'act' | 'good' | 'bad' | 'death';
      },
      durationMs = 1800
    ) => {
      if (cutsceneTimerRef.current) window.clearTimeout(cutsceneTimerRef.current);
      setCutsceneBanner(banner);
      cutsceneTimerRef.current = window.setTimeout(() => {
        setCutsceneBanner(null);
      }, durationMs);
    },
    []
  );

  const dismissCutscene = useCallback(() => {
    if (cutsceneTimerRef.current) window.clearTimeout(cutsceneTimerRef.current);
    setCutsceneBanner(null);
  }, []);

  useEffect(() => {
    if (!selectedEpisode || !currentNode) return;

    setHistoryLog(prev => {
      if (prev.length > 0 && prev[prev.length - 1].nodeId === currentNode.id) return prev;
      return [
        ...prev,
        {
          nodeId: currentNode.id,
          speakerEn: currentNode.speakerEn,
          speakerZh: currentNode.speakerZh,
          textEn: currentNode.textEn,
          textZh: currentNode.textZh,
          voiceGender: currentNode.voiceGender,
        },
      ];
    });

    if (currentNode.actBanner) {
      setCurrentActBanner(currentNode.actBanner);
      triggerCutscene({ ...currentNode.actBanner, tone: 'act' }, 1850);
    }

    if (autoSpeak) {
      soundEngine.speakEnglish(
        currentNode.textEn,
        'US',
        currentNode.voiceGender || 'female',
        voiceRate
      );
    }

    if (currentNode.ending) {
      const epId = selectedEpisode.id;
      const cat = currentNode.ending.category;
      setUnlockedEndings(prev => {
        const currentList = prev[epId] || [];
        if (currentList.includes(cat)) return prev;
        const next = { ...prev, [epId]: [...currentList, cat] };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // Ignore quota errors
        }
        return next;
      });

      if (cat === 'good') {
        soundEngine.playLevelUp();
        confetti({ particleCount: 90, spread: 90, origin: { y: 0.6 } });
        triggerCutscene(
          {
            actNumber: 'GOOD ENDING',
            titleEn: currentNode.ending.titleEn,
            titleZh: currentNode.ending.titleZh,
            subtitleZh: '迎向晨曦的好結局',
            tone: 'good',
          },
          1500
        );
      } else if (cat === 'bad') {
        soundEngine.playClick();
        triggerCutscene(
          {
            actNumber: 'BAD ENDING',
            titleEn: currentNode.ending.titleEn,
            titleZh: currentNode.ending.titleZh,
            subtitleZh: '帶著遺憾的壞結局',
            tone: 'bad',
          },
          1500
        );
      } else {
        soundEngine.playError();
        triggerCutscene(
          {
            actNumber: 'DARK ENDING',
            titleEn: currentNode.ending.titleEn,
            titleZh: currentNode.ending.titleZh,
            subtitleZh: '黑暗吞噬了這個童話',
            tone: 'death',
          },
          1650
        );
      }
    }
  }, [selectedEpisode, currentNodeId, autoSpeak, voiceRate, triggerCutscene]);

  const startEpisode = (ep: NpcStoryEpisode) => {
    soundEngine.playClick();
    soundEngine.stopSpeech();
    const startNode = ep.nodes[ep.startNodeId];
    setSelectedEpisode(ep);
    setCurrentNodeId(ep.startNodeId);
    setHistoryLog([]);
    setCheckpoints([]);
    setShowHistory(false);
    setCurrentActBanner(startNode?.actBanner || null);
    if (startNode?.actBanner) {
      triggerCutscene({ ...startNode.actBanner, tone: 'act' }, 1850);
    } else {
      setCutsceneBanner(null);
    }
  };

  const handleBackToSelect = () => {
    soundEngine.playClick();
    soundEngine.stopSpeech();
    dismissCutscene();
    setSelectedEpisode(null);
    setShowHistory(false);
  };

  const handleAdvance = useCallback(() => {
    if (cutsceneBanner) {
      dismissCutscene();
      return;
    }
    if (!currentNode || currentNode.choices || currentNode.ending) return;
    if (currentNode.nextNodeId) {
      soundEngine.playClick();
      setCurrentNodeId(currentNode.nextNodeId);
    }
  }, [cutsceneBanner, currentNode, dismissCutscene]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (!selectedEpisode) return;
      if (e.key === 'Escape') {
        if (cutsceneBanner) dismissCutscene();
        else if (showHistory) setShowHistory(false);
        return;
      }
      if ((e.key === ' ' || e.key === 'Enter' || e.key === 'ArrowRight') && !showHistory) {
        if (document.activeElement?.tagName === 'BUTTON') return;
        e.preventDefault();
        handleAdvance();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedEpisode, cutsceneBanner, showHistory, handleAdvance, dismissCutscene]);

  const handleSelectChoice = (choice: StoryChoice) => {
    if (!currentNode) return;
    soundEngine.playSuccess();
    setCheckpoints(prev => [
      ...prev,
      {
        nodeId: currentNode.id,
        historyLength: historyLog.length,
        actBanner: currentActBanner,
      },
    ]);
    setHistoryLog(prev => [
      ...prev,
      {
        nodeId: `choice_${choice.id}_${Date.now()}`,
        speakerEn: 'You',
        speakerZh: '你的選擇',
        textEn: choice.labelEn,
        textZh: choice.labelZh,
        isChoice: true,
      },
    ]);
    setCurrentNodeId(choice.nextNodeId);
  };

  const handleRewindToCheckpoint = () => {
    if (checkpoints.length === 0) return;
    soundEngine.playClick();
    soundEngine.stopSpeech();
    dismissCutscene();
    const last = checkpoints[checkpoints.length - 1];
    setCheckpoints(prev => prev.slice(0, -1));
    setHistoryLog(prev => prev.slice(0, Math.max(0, last.historyLength)));
    setCurrentActBanner(last.actBanner);
    setCurrentNodeId(last.nodeId);
  };

  const handleReplayAudio = (textEn: string, gender: 'female' | 'male' = 'female') => {
    soundEngine.speakEnglish(textEn, 'US', gender, voiceRate);
  };

  const handleClaimStoryPoints = (afterAction: 'select' | 'close') => {
    if (!selectedEpisode || !currentNode?.ending) return;
    const claimKey = `${selectedEpisode.id}_${currentNode.ending.category}`;
    if (!claimedEndingKeys[claimKey]) {
      const totalCoins = selectedEpisode.rewardCoins + currentNode.ending.bonusCoins;
      const totalProsperity =
        selectedEpisode.rewardProsperity + currentNode.ending.bonusProsperity;
      soundEngine.playCoin();
      onAwardPoints(totalCoins, totalProsperity);
      setClaimedEndingKeys(prev => ({ ...prev, [claimKey]: true }));
    } else {
      soundEngine.playClick();
    }

    soundEngine.stopSpeech();
    dismissCutscene();
    if (afterAction === 'select') {
      setSelectedEpisode(null);
      setShowHistory(false);
    } else {
      onClose();
    }
  };

  const handleCloseModal = () => {
    soundEngine.stopSpeech();
    dismissCutscene();
    onClose();
  };

  // =========================================================
  // View 1: Streamlined Fullscreen Story Selection
  // =========================================================
  if (!selectedEpisode) {
    const totalUnlocked = Object.values(unlockedEndings).reduce(
      (acc, arr) => acc + arr.length,
      0
    );
    const totalPossible = NPC_STORY_EPISODES.length * 3;

    return (
      <div className="fixed inset-0 z-50 w-screen h-screen bg-slate-950 text-white flex flex-col overflow-hidden select-none">
        <header className="shrink-0 h-14 px-4 sm:px-8 bg-slate-900/95 border-b border-slate-800 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <BookOpen className="w-5 h-5 text-amber-300 shrink-0" />
            <h2 className="text-base sm:text-lg font-black tracking-tight text-white truncate">
              童話劇場
            </h2>
            <span className="text-xs text-amber-300 font-bold tabular-nums shrink-0">
              {totalUnlocked}/{totalPossible} 結局
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg bg-slate-950 border border-slate-800 text-xs font-bold">
              {(
                [
                  { id: 'bilingual', label: '中英' },
                  { id: 'en', label: 'English' },
                  { id: 'zh', label: '中文' },
                ] as const
              ).map(item => (
                <button
                  key={item.id}
                  onClick={() => {
                    soundEngine.playClick();
                    setSubtitleMode(item.id);
                  }}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                    subtitleMode === item.id
                      ? 'bg-amber-400 text-slate-950 font-black'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleCloseModal}
              className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-100 text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
            >
              <X className="w-4 h-4" />
              <span>返回</span>
            </button>
          </div>
        </header>

        {/* Mobile Subtitle Mode Switch */}
        <div className="sm:hidden shrink-0 px-4 py-1.5 bg-slate-900/70 border-b border-slate-800 flex items-center justify-end gap-1">
          {(
            [
              { id: 'bilingual', label: '中英' },
              { id: 'en', label: 'EN' },
              { id: 'zh', label: '中文' },
            ] as const
          ).map(item => (
            <button
              key={item.id}
              onClick={() => {
                soundEngine.playClick();
                setSubtitleMode(item.id);
              }}
              className={`px-2.5 py-1 rounded-md text-xs font-bold cursor-pointer ${
                subtitleMode === item.id
                  ? 'bg-amber-400 text-slate-950 font-black'
                  : 'text-slate-300'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
            {NPC_STORY_EPISODES.map(ep => {
              const epEndings = unlockedEndings[ep.id] || [];
              const artUrl = STORY_3D_ARTWORK[ep.npcType];
              const hasGood = epEndings.includes('good');
              const hasBad = epEndings.includes('bad');
              const hasDeath = epEndings.includes('death');

              return (
                <button
                  key={ep.id}
                  onClick={() => startEpisode(ep)}
                  className="group relative rounded-2xl bg-slate-900 hover:bg-slate-800/95 border border-slate-800 hover:border-amber-400/90 overflow-hidden text-left transition-all duration-200 flex flex-col cursor-pointer active:scale-[0.99] shadow-xl"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-950">
                    <img
                      src={artUrl}
                      alt={ep.titleEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />

                    <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-amber-300 truncate">
                          {ep.npcName}
                        </div>
                        <h3 className="text-lg font-black text-white leading-snug truncate">
                          {ep.titleZh}
                        </h3>
                      </div>

                      <div className="w-11 h-11 rounded-xl bg-slate-950/85 border border-white/15 overflow-hidden shrink-0 flex items-center justify-center">
                        <StoryCharacterPortrait
                          species={ep.npcType}
                          mood="happy"
                          className="w-10 h-10"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
                      {ep.synopsisZh}
                    </p>

                    <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between gap-2 text-xs">
                      <span className="font-bold text-amber-400 flex items-center gap-1 tabular-nums">
                        <Coins className="w-3.5 h-3.5" /> +{ep.rewardCoins}
                      </span>

                      <div className="flex items-center gap-2 font-bold">
                        <span className={hasGood ? 'text-amber-300' : 'text-slate-600'} title="好結局">
                          <Crown className="w-3.5 h-3.5 inline mr-0.5" />好
                        </span>
                        <span className={hasBad ? 'text-indigo-300' : 'text-slate-600'} title="壞結局">
                          <Moon className="w-3.5 h-3.5 inline mr-0.5" />壞
                        </span>
                        <span className={hasDeath ? 'text-rose-400' : 'text-slate-600'} title="死亡結局">
                          <Skull className="w-3.5 h-3.5 inline mr-0.5" />死
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // =========================================================
  // View 2: Streamlined Fullscreen 3D Visual Novel Stage
  // =========================================================
  if (!currentNode) return null;
  const ending = currentNode.ending;
  const totalEndingCoins = ending ? selectedEpisode.rewardCoins + ending.bonusCoins : 0;
  const totalEndingProsperity = ending
    ? selectedEpisode.rewardProsperity + ending.bonusProsperity
    : 0;
  const heroArtUrl = STORY_3D_ARTWORK[selectedEpisode.npcType];
  const ending2DArtUrl = ending ? ENDING_2D_ARTWORK[selectedEpisode.npcType][ending.category] : heroArtUrl;
  const canRewind = checkpoints.length > 0;

  return (
    <div className="fixed inset-0 z-50 w-screen h-screen bg-slate-950 flex flex-col overflow-hidden select-none">
      {/* FULL-BLEED 3D THREE.JS FAIRYTALE DIORAMA STAGE */}
      <Story3DStage
        theme={selectedEpisode.backdrop}
        species={currentNode.speakerSpecies}
        heroSpecies={selectedEpisode.npcType}
        mood={currentNode.mood}
        cameraShot={currentNode.cameraShot || 'hero'}
        endingCategory={ending?.category || null}
        fallbackArtworkUrl={heroArtUrl}
      />

      {/* COMPACT TOP BAR */}
      <header className="relative z-30 shrink-0 px-3 sm:px-6 py-2 bg-slate-950/75 backdrop-blur-md border-b border-white/10 flex items-center justify-between gap-2 text-white">
        <div className="flex items-center gap-2 min-w-0">
          <button
            onClick={handleBackToSelect}
            className="px-2.5 py-1.5 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-100 text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>章節</span>
          </button>

          <span className="text-xs sm:text-sm font-black truncate">{selectedEpisode.titleZh}</span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="flex items-center gap-0.5 p-0.5 rounded-lg bg-slate-900 border border-slate-700 text-[11px] font-bold">
            {(
              [
                { id: 'bilingual', label: '中英' },
                { id: 'en', label: 'EN' },
                { id: 'zh', label: '中文' },
              ] as const
            ).map(item => (
              <button
                key={item.id}
                onClick={() => {
                  soundEngine.playClick();
                  setSubtitleMode(item.id);
                }}
                className={`px-2 py-1 rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  subtitleMode === item.id
                    ? 'bg-amber-400 text-slate-950 font-black'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => {
              const next = !autoSpeak;
              setAutoSpeak(next);
              if (!next) soundEngine.stopSpeech();
              else handleReplayAudio(currentNode.textEn, currentNode.voiceGender);
            }}
            title={autoSpeak ? '關閉語音' : '開啟語音'}
            className={`p-1.5 rounded-lg border cursor-pointer shrink-0 ${
              autoSpeak
                ? 'bg-emerald-950/90 border-emerald-500/70 text-emerald-300'
                : 'bg-slate-900 border-slate-700 text-slate-400'
            }`}
          >
            {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={() => {
              const nextSlow = !isSlowVoice;
              setIsSlowVoice(nextSlow);
              soundEngine.speakEnglish(
                currentNode.textEn,
                'US',
                currentNode.voiceGender || 'female',
                nextSlow ? 0.66 : 0.86
              );
            }}
            className="px-2 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[11px] font-bold text-sky-300 cursor-pointer whitespace-nowrap shrink-0"
          >
            {isSlowVoice ? '🐢 慢速' : '1.0x'}
          </button>

          <button
            onClick={() => {
              soundEngine.playClick();
              setShowHistory(v => !v);
            }}
            className={`px-2 py-1.5 rounded-lg border text-[11px] font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap shrink-0 ${
              showHistory
                ? 'bg-amber-400 border-amber-300 text-slate-950'
                : 'bg-slate-900 border-slate-700 text-slate-200 hover:bg-slate-800'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">回顧</span>
          </button>

          <button
            onClick={handleCloseModal}
            className="p-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-white cursor-pointer shrink-0"
            aria-label="關閉"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* MAIN STAGE BODY */}
      <div className="relative z-20 flex-1 flex flex-col justify-end overflow-hidden pb-3 sm:pb-6 px-3 sm:px-8">
        {/* Branching Choices */}
        <AnimatePresence>
          {currentNode.choices && !showHistory && !cutsceneBanner && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.22 }}
              className="mb-3 sm:mb-4 max-w-3xl w-full mx-auto flex flex-col gap-2.5"
            >
              {currentNode.choices.map((choice, idx) => (
                <button
                  key={choice.id}
                  onClick={() => handleSelectChoice(choice)}
                  className="w-full px-4 sm:px-5 py-3 rounded-xl bg-slate-950/90 hover:bg-amber-400 text-white hover:text-slate-950 border border-amber-400/75 hover:border-amber-200 shadow-2xl backdrop-blur-md text-left transition-all active:scale-[0.99] cursor-pointer group"
                >
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-md bg-amber-400 group-hover:bg-slate-950 text-slate-950 group-hover:text-amber-300 font-black text-xs flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                      {idx + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      {subtitleMode !== 'zh' && (
                        <div className="text-xs sm:text-sm font-extrabold leading-snug">
                          {choice.labelEn}
                        </div>
                      )}
                      {subtitleMode !== 'en' && (
                        <div
                          className={`${
                            subtitleMode === 'zh'
                              ? 'text-xs sm:text-sm font-extrabold'
                              : 'text-xs opacity-85 mt-0.5 font-medium'
                          }`}
                        >
                          {choice.labelZh}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 2D ENDING ILLUSTRATION PANEL */}
        <AnimatePresence>
          {ending && !showHistory && !cutsceneBanner && (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35 }}
              className="mb-3 sm:mb-4 max-w-4xl w-full mx-auto"
            >
              <div className="rounded-2xl bg-slate-950/92 backdrop-blur-xl border border-white/15 p-3 sm:p-4 shadow-2xl space-y-3">
                <StoryEndingIllustration
                  artworkUrl={ending2DArtUrl}
                  npcType={selectedEpisode.npcType}
                  category={ending.category}
                  atmosphere={ending.atmosphere}
                  titleEn={ending.titleEn}
                  titleZh={ending.titleZh}
                  cgSubtitleEn={ending.cgSubtitleEn}
                  fairytaleTagZh={selectedEpisode.fairytaleTagZh}
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0 flex-1">
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {ending.summaryZh}
                    </p>
                    <div className="text-xs font-black text-amber-300 tabular-nums">
                      獎勵：+{totalEndingCoins} 金幣 · +{totalEndingProsperity} 繁榮度
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {canRewind && (
                      <button
                        onClick={handleRewindToCheckpoint}
                        className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                      >
                        <Undo2 className="w-3.5 h-3.5" /> 回到抉擇
                      </button>
                    )}
                    <button
                      onClick={() => startEpisode(selectedEpisode)}
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> 重玩
                    </button>
                    <button
                      onClick={() => handleClaimStoryPoints('select')}
                      className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-black flex items-center gap-1 cursor-pointer whitespace-nowrap"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> 其他童話
                    </button>
                    <button
                      onClick={() => handleClaimStoryPoints('close')}
                      className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 text-xs font-black cursor-pointer whitespace-nowrap"
                    >
                      領取返回
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* DIALOGUE BAR */}
        <div
          onClick={handleAdvance}
          className={`max-w-5xl w-full mx-auto rounded-2xl bg-slate-950/90 backdrop-blur-xl border p-3.5 sm:p-5 shadow-2xl transition-colors ${
            ending?.category === 'death'
              ? 'border-rose-500/60'
              : ending?.category === 'bad'
              ? 'border-indigo-400/50'
              : 'border-amber-400/40'
          } ${
            currentNode.nextNodeId && !currentNode.choices
              ? 'cursor-pointer hover:border-amber-300'
              : ''
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="hidden sm:flex w-18 h-18 rounded-xl bg-slate-900 border border-white/10 overflow-hidden items-center justify-center shrink-0">
              <StoryCharacterPortrait
                species={currentNode.speakerSpecies}
                mood={currentNode.mood}
                className="w-16 h-16"
              />
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-lg bg-amber-400 text-slate-950 text-xs font-black shrink-0">
                    {subtitleMode === 'en'
                      ? currentNode.speakerEn
                      : subtitleMode === 'zh'
                      ? currentNode.speakerZh
                      : `${currentNode.speakerEn} · ${currentNode.speakerZh}`}
                  </span>
                  <button
                    type="button"
                    onClick={e => {
                      e.stopPropagation();
                      handleReplayAudio(currentNode.textEn, currentNode.voiceGender);
                    }}
                    className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-sky-700 text-sky-300 hover:text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    <Volume2 className="w-3 h-3" />
                    <span>重聽</span>
                  </button>
                </div>

                {currentNode.nextNodeId && !currentNode.choices && (
                  <span className="text-xs font-black text-amber-300 shrink-0 whitespace-nowrap">
                    點擊繼續 →
                  </span>
                )}
              </div>

              <div className="space-y-1 min-h-[52px] flex flex-col justify-center">
                {subtitleMode !== 'zh' && (
                  <p className="text-sm sm:text-base lg:text-lg font-bold text-white leading-relaxed">
                    {currentNode.textEn}
                  </p>
                )}
                {subtitleMode !== 'en' && (
                  <p
                    className={`${
                      subtitleMode === 'zh'
                        ? 'text-sm sm:text-base lg:text-lg font-bold text-white leading-relaxed'
                        : 'text-xs sm:text-sm font-medium text-slate-300 leading-relaxed'
                    }`}
                  >
                    {currentNode.textZh}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CUTSCENE OVERLAY */}
      <AnimatePresence>
        {cutsceneBanner && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={dismissCutscene}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-slate-950/78 backdrop-blur-sm cursor-pointer"
          >
            <motion.div
              initial={{ y: -64 }}
              animate={{ y: 0 }}
              exit={{ y: -64 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-14 sm:h-20 bg-black border-b border-white/10"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="px-6 text-center max-w-2xl mx-auto space-y-2"
            >
              <div
                className={`text-xs sm:text-sm font-black tracking-[0.25em] uppercase ${
                  cutsceneBanner.tone === 'death'
                    ? 'text-rose-400'
                    : cutsceneBanner.tone === 'bad'
                    ? 'text-indigo-300'
                    : 'text-amber-300'
                }`}
              >
                {cutsceneBanner.actNumber}
              </div>

              <div
                className={`h-px w-48 mx-auto bg-gradient-to-r from-transparent ${
                  cutsceneBanner.tone === 'death'
                    ? 'via-rose-400'
                    : cutsceneBanner.tone === 'bad'
                    ? 'via-indigo-400'
                    : 'via-amber-300'
                } to-transparent`}
              />

              <h3 className="text-xl sm:text-3xl font-black text-white tracking-tight">
                {cutsceneBanner.titleZh}
              </h3>
              <p className="text-xs sm:text-sm text-amber-100/85 pt-0.5">
                {cutsceneBanner.subtitleZh}
              </p>
            </motion.div>

            <motion.div
              initial={{ y: 64 }}
              animate={{ y: 0 }}
              exit={{ y: 64 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="h-14 sm:h-20 bg-black border-t border-white/10"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* DIALOGUE HISTORY DRAWER */}
      {showHistory && (
        <div className="fixed inset-0 z-40 pt-14 bg-slate-950/95 backdrop-blur-md p-4 sm:p-8 flex flex-col">
          <div className="max-w-4xl w-full mx-auto flex-1 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800">
              <h3 className="text-base font-black text-white flex items-center gap-2">
                <History className="w-4 h-4 text-amber-400" />
                <span>對話紀錄</span>
              </h3>
              <button
                onClick={() => setShowHistory(false)}
                className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white cursor-pointer"
              >
                返回
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-2.5 pr-1">
              {historyLog.map(item => (
                <div
                  key={item.nodeId}
                  className={`p-3 rounded-xl border ${
                    item.isChoice
                      ? 'bg-amber-950/35 border-amber-500/40'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-black text-amber-300">
                      {item.speakerEn} · {item.speakerZh}
                    </span>
                    <button
                      onClick={() => handleReplayAudio(item.textEn, item.voiceGender)}
                      className="px-2.5 py-0.5 rounded bg-slate-800 hover:bg-sky-700 text-sky-300 hover:text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <Volume2 className="w-3 h-3" /> 發音
                    </button>
                  </div>
                  {subtitleMode !== 'zh' && (
                    <div className="text-xs sm:text-sm font-bold text-white">{item.textEn}</div>
                  )}
                  {subtitleMode !== 'en' && (
                    <div className="text-xs sm:text-sm text-slate-300 mt-1">{item.textZh}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
