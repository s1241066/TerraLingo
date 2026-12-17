import React, { useState } from 'react';
import {
  ItemBlueprint,
  ChapterInfo,
  CHAPTERS,
  IslandIncident,
  ISLAND_INCIDENTS,
  ISLAND_THEMES,
  DAILY_ENGLISH_CHALLENGES,
} from '../data/unit5Data';
import { TilePavingType, TimeOfDayMode } from '../three/PlanetScene';
import { soundEngine } from '../audio/soundEngine';
import {
  Store,
  Calendar,
  Compass,
  Music,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  ChevronDown,
  ChevronUp,
  RotateCw,
  Coins,
  Trash2,
  AlertCircle,
  Move,
  Grid,
  Lock,
  Clock,
  Settings,
  GraduationCap,
  Mic,
  RefreshCw,
  BookOpen,
  Globe,
  Eye,
  SlidersHorizontal,
} from 'lucide-react';

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  onresult: ((ev: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
  start: () => void;
}

interface IslandHUDProps {
  prosperity: number;
  currentChapter: ChapterInfo;
  activeIslandTier: number;
  maxUnlockedTier: number;
  islandBuildingCounts?: Record<number, number>;
  onSelectIslandTier: (tier: number) => void;
  coins: number;
  roleMode: 'student' | 'teacher';
  adaptiveLevel: 'easy' | 'normal' | 'hard';
  selectedBlueprint: ItemBlueprint | null;
  onSelectBlueprint: (bp: ItemBlueprint | null) => void;
  activeRotation: number;
  onRotateItem: () => void;
  onClearTileMode: () => void;
  isDemolishMode: boolean;
  onToggleDemolishMode: () => void;
  isMoveMode: boolean;
  movingBuildingName: string | null;
  onToggleMoveMode: () => void;
  onCancelMove: () => void;
  isPavingMode: boolean;
  activePavingType: TilePavingType;
  onTogglePavingMode: () => void;
  onSelectPavingType: (type: TilePavingType) => void;
  onOpenIncident: (incident: IslandIncident) => void;
  onOpenShop: () => void;
  onOpenCheckIn: () => void;
  onOpenSettings: () => void;
  timeMode: TimeOfDayMode;
  onCycleTimeMode: () => void;
  onResetCamera: () => void;
  isBirdsEyeView: boolean;
  onToggleBirdsEyeView: () => void;
}

export const IslandHUD: React.FC<IslandHUDProps> = ({
  prosperity,
  currentChapter,
  activeIslandTier,
  maxUnlockedTier,
  islandBuildingCounts,
  onSelectIslandTier,
  coins,
  roleMode,
  selectedBlueprint,
  onSelectBlueprint,
  activeRotation,
  onRotateItem,
  onClearTileMode,
  isDemolishMode,
  onToggleDemolishMode,
  isMoveMode,
  movingBuildingName,
  onToggleMoveMode,
  onCancelMove,
  isPavingMode,
  activePavingType,
  onTogglePavingMode,
  onSelectPavingType,
  onOpenIncident,
  onOpenShop,
  onOpenCheckIn,
  onOpenSettings,
  timeMode,
  onCycleTimeMode,
  onResetCamera,
  isBirdsEyeView,
  onToggleBirdsEyeView,
}) => {
  // Responsive initial collapse states: keep mobile viewports open & unobstructed
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [isToolsOpen, setIsToolsOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  const [isChallengeCollapsed, setIsChallengeCollapsed] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [activeTab, setActiveTab] = useState<'incidents' | 'music'>('incidents');
  const [isIslandMenuOpen, setIsIslandMenuOpen] = useState(false);

  // Daily English Challenge state
  const [challengeIdx, setChallengeIdx] = useState<number>(() => {
    const dayIndex = new Date().getDate();
    return dayIndex % DAILY_ENGLISH_CHALLENGES.length;
  });
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micFeedback, setMicFeedback] = useState<string | null>(null);

  // BGM Controls
  const [isBgmPlaying, setIsBgmPlaying] = useState(soundEngine.getBgmStatus());
  const [isMuted, setIsMuted] = useState(soundEngine.isMuted());

  const handleToggleBgm = () => {
    const status = soundEngine.toggleBgm();
    setIsBgmPlaying(status);
  };

  const handleToggleMute = () => {
    const newMuted = !isMuted;
    soundEngine.setMasterMute(newMuted);
    setIsMuted(newMuted);
  };

  const isTeacherMode = roleMode === 'teacher';
  const currentChallenge = DAILY_ENGLISH_CHALLENGES[challengeIdx] || DAILY_ENGLISH_CHALLENGES[0];
  const currentIslandTheme = ISLAND_THEMES.find(t => t.tier === activeIslandTier) || ISLAND_THEMES[0];

  const handleRotateChallenge = () => {
    soundEngine.playClick();
    setMicFeedback(null);
    setChallengeIdx(prev => {
      if (DAILY_ENGLISH_CHALLENGES.length <= 1) return 0;
      let next = Math.floor(Math.random() * DAILY_ENGLISH_CHALLENGES.length);
      if (next === prev) next = (prev + 1) % DAILY_ENGLISH_CHALLENGES.length;
      return next;
    });
  };

  const handlePracticeMic = () => {
    soundEngine.playClick();
    const SpeechRec =
      (window as unknown as {
        SpeechRecognition?: new () => SpeechRecognitionLike;
        webkitSpeechRecognition?: new () => SpeechRecognitionLike;
      }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => SpeechRecognitionLike }).webkitSpeechRecognition;

    if (!SpeechRec) {
      soundEngine.speakEnglish(currentChallenge.english, 'US', undefined, 0.86);
      setMicFeedback('已播放示範發音，請跟著唸一遍');
      return;
    }

    try {
      const rec = new SpeechRec();
      rec.lang = 'en-US';
      rec.interimResults = false;
      rec.maxAlternatives = 1;
      setIsListeningMic(true);
      setMicFeedback('請唸出上方英文...');

      rec.onresult = (ev: { results?: ArrayLike<ArrayLike<{ transcript?: string }>> }) => {
        const spoken = ev.results?.[0]?.[0]?.transcript || '';
        setIsListeningMic(false);
        if (spoken.trim()) {
          soundEngine.playSuccess();
          setMicFeedback(`「${spoken}」`);
        } else {
          setMicFeedback('未偵測到聲音，請再試一次');
        }
      };
      rec.onerror = () => {
        setIsListeningMic(false);
        soundEngine.speakEnglish(currentChallenge.english, 'US', undefined, 0.86);
        setMicFeedback('已播放示範發音供跟讀');
      };
      rec.onend = () => {
        setIsListeningMic(false);
      };
      rec.start();
    } catch {
      setIsListeningMic(false);
      soundEngine.speakEnglish(currentChallenge.english, 'US', undefined, 0.86);
      setMicFeedback('已播放示範發音供跟讀');
    }
  };

  const nextChapter = CHAPTERS.find(c => c.chapter === currentChapter.chapter + 1);
  const progressPercent = isTeacherMode
    ? 100
    : nextChapter
    ? Math.min(
        100,
        Math.round(
          ((prosperity - currentChapter.requiredProsperity) /
            (nextChapter.requiredProsperity - currentChapter.requiredProsperity)) *
            100
        )
      )
    : 100;

  const closeTransientToolDrawerOnCompact = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setIsToolsOpen(false);
    }
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-30 select-none flex flex-col justify-between p-2 sm:p-3 lg:p-4">
      {/* Top Bar: Responsive Left Status + Daily Challenge | Right Collapsible Tools */}
      <div className="flex items-start justify-between gap-2">
        {/* Left Column */}
        <div className="flex flex-col gap-1.5 items-start min-w-0 max-w-[calc(100vw-116px)] sm:max-w-none sm:w-[275px] lg:w-[295px]">
          {/* Compact Island Header Card */}
          <div className="pointer-events-auto relative w-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-md px-2.5 sm:px-3 py-1.5 sm:py-2 flex items-center gap-2">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center font-black text-sm sm:text-base shadow-xs shrink-0">
              {currentIslandTheme.emoji}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1">
                <span className="text-[11px] sm:text-xs font-black text-amber-700 dark:text-amber-400 truncate">
                  {currentIslandTheme.name}
                </span>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setIsIslandMenuOpen(v => !v);
                  }}
                  title="切換主題島嶼"
                  className="text-[10px] px-1.5 py-0.5 rounded-md font-black bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-300 border border-sky-300 dark:border-sky-700 flex items-center gap-0.5 cursor-pointer shrink-0 active:scale-95"
                >
                  <Globe className="w-2.5 h-2.5" />
                  <span>{activeIslandTier}/5</span>
                </button>
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    onOpenSettings();
                  }}
                  title="切換學生 / 教師模式"
                  className={`hidden sm:flex text-[10px] px-1.5 py-0.5 rounded-md font-black items-center gap-0.5 transition-all cursor-pointer shrink-0 active:scale-95 ${
                    isTeacherMode
                      ? 'bg-indigo-600 text-white'
                      : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-700'
                  }`}
                >
                  <GraduationCap className="w-2.5 h-2.5" />
                  <span>{isTeacherMode ? '教師' : '學生'}</span>
                </button>
              </div>

              {/* Prosperity bar */}
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-12 sm:w-20 bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden shrink-0">
                  <div
                    className="bg-gradient-to-r from-amber-400 to-emerald-500 h-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
                <span className="text-[10px] font-black text-slate-700 dark:text-slate-200 tabular-nums truncate">
                  {isTeacherMode
                    ? `${prosperity} 滿級`
                    : `${prosperity}${nextChapter ? `/${nextChapter.requiredProsperity}` : ''}`}
                </span>
              </div>
            </div>

            <div className="h-6 w-px bg-slate-200 dark:bg-slate-800 shrink-0" />

            {/* Coins */}
            <div className="flex items-center gap-1 text-xs font-black text-amber-600 dark:text-amber-400 shrink-0">
              <Coins className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-500" />
              <span className="text-xs sm:text-sm font-black font-mono leading-none">
                {isTeacherMode ? '∞' : coins}
              </span>
            </div>

            {/* 5-Island Selector Popover */}
            {isIslandMenuOpen && (
              <div className="absolute left-0 top-full mt-1.5 w-64 sm:w-72 bg-white dark:bg-slate-900 border-2 border-sky-400 rounded-2xl shadow-2xl p-2.5 z-50 space-y-1.5">
                <div className="flex items-center justify-between text-[11px] font-black text-slate-800 dark:text-white pb-1 border-b border-slate-100 dark:border-slate-800">
                  <span className="flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-sky-500" />
                    <span>切換主題島嶼</span>
                  </span>
                  <button
                    onClick={() => setIsIslandMenuOpen(false)}
                    className="text-[10px] text-slate-500 hover:text-slate-800 dark:hover:text-white font-bold cursor-pointer px-1"
                  >
                    收合
                  </button>
                </div>
                <div className="space-y-1 max-h-56 overflow-y-auto">
                  {ISLAND_THEMES.map(theme => {
                    const unlocked = isTeacherMode || theme.tier <= maxUnlockedTier;
                    const isActive = theme.tier === activeIslandTier;
                    return (
                      <button
                        key={theme.tier}
                        disabled={!unlocked}
                        onClick={() => {
                          if (!unlocked) return;
                          soundEngine.playClick();
                          onSelectIslandTier(theme.tier);
                          setIsIslandMenuOpen(false);
                        }}
                        className={`w-full p-2 rounded-xl border text-left transition-all flex items-center gap-2 ${
                          isActive
                            ? 'bg-sky-50 dark:bg-sky-950/70 border-sky-500 ring-1 ring-sky-400'
                            : unlocked
                            ? 'bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 hover:border-sky-400 cursor-pointer'
                            : 'bg-slate-100/70 dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 opacity-60 cursor-not-allowed'
                        }`}
                      >
                        <span className="text-lg shrink-0">{theme.emoji}</span>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-1">
                            <span className="text-[11px] font-black text-slate-900 dark:text-white truncate">
                              {theme.tier}. {theme.name}
                            </span>
                            {isActive ? (
                              <span className="text-[9.5px] font-black text-sky-600 dark:text-sky-400 shrink-0">
                                目前
                              </span>
                            ) : unlocked ? (
                              <span className="text-[9.5px] font-bold text-emerald-600 dark:text-emerald-400 shrink-0">
                                已建 {islandBuildingCounts?.[theme.tier] ?? 0}
                              </span>
                            ) : (
                              <span className="text-[9.5px] font-bold text-rose-500 flex items-center gap-0.5 shrink-0">
                                <Lock className="w-2.5 h-2.5" /> {theme.requiredProsperity}
                              </span>
                            )}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Collapsible Daily English Challenge Card */}
          <div className="pointer-events-auto bg-white/95 dark:bg-slate-900/95 border border-amber-300 dark:border-amber-700/70 rounded-2xl shadow-md px-2.5 sm:px-3 py-1.5 sm:py-2 w-auto sm:w-full">
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={() => {
                  soundEngine.playClick();
                  setIsChallengeCollapsed(v => !v);
                }}
                className="flex items-center gap-1.5 min-w-0 cursor-pointer text-left"
              >
                <BookOpen className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                <span className="text-[11px] font-black text-amber-700 dark:text-amber-300 truncate">
                  每日英語
                </span>
              </button>

              <div className="flex items-center gap-0.5 shrink-0">
                {!isChallengeCollapsed && (
                  <button
                    onClick={handleRotateChallenge}
                    title="換一題"
                    className="p-1 rounded-md hover:bg-amber-100 dark:hover:bg-slate-800 text-amber-600 dark:text-amber-400 cursor-pointer active:scale-90"
                  >
                    <RefreshCw className="w-3 h-3" />
                  </button>
                )}
                <button
                  onClick={() => {
                    soundEngine.playClick();
                    setIsChallengeCollapsed(v => !v);
                  }}
                  title={isChallengeCollapsed ? '展開每日英語' : '收合每日英語'}
                  className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 cursor-pointer"
                >
                  {isChallengeCollapsed ? (
                    <ChevronDown className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronUp className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            {!isChallengeCollapsed && (
              <div className="mt-1.5 space-y-1.5 w-[230px] sm:w-full">
                <button
                  onClick={() => soundEngine.speakEnglish(currentChallenge.english, 'US', undefined, 0.86)}
                  className="w-full text-left px-2.5 py-1.5 rounded-xl bg-amber-50/90 dark:bg-slate-800/90 hover:bg-amber-100/90 dark:hover:bg-slate-800 border border-amber-200 dark:border-slate-700 transition-colors cursor-pointer flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-black text-slate-900 dark:text-white leading-tight truncate">
                      {currentChallenge.english}
                    </div>
                    <div className="text-[10px] font-bold text-slate-600 dark:text-slate-300 truncate mt-0.5">
                      {currentChallenge.chinese}
                    </div>
                  </div>
                  <span className="p-1 rounded-md bg-amber-500 text-white shrink-0">
                    <Volume2 className="w-3 h-3" />
                  </span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => soundEngine.speakEnglish(currentChallenge.english, 'US', undefined, 0.86)}
                    className="flex-1 py-1 px-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-black text-[10px] flex items-center justify-center gap-1 cursor-pointer active:scale-95"
                  >
                    <Volume2 className="w-2.5 h-2.5" />
                    <span>發音</span>
                  </button>
                  <button
                    onClick={() => soundEngine.speakEnglish(currentChallenge.english, 'US', undefined, 0.62)}
                    className="py-1 px-2 rounded-lg bg-cyan-700 hover:bg-cyan-600 text-white font-black text-[10px] cursor-pointer active:scale-95"
                  >
                    🐢 慢速
                  </button>
                  <button
                    onClick={handlePracticeMic}
                    className={`py-1 px-2 rounded-lg font-black text-[10px] flex items-center gap-1 cursor-pointer active:scale-95 ${
                      isListeningMic
                        ? 'bg-rose-600 text-white'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    }`}
                  >
                    <Mic className="w-2.5 h-2.5" />
                    <span>{isListeningMic ? '收音' : '口說'}</span>
                  </button>
                </div>

                {micFeedback && (
                  <div className="text-[10px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 rounded-lg px-2 py-0.5 leading-snug">
                    {micFeedback}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Right Zone: Always-Accessible Bird's-Eye Toggle + Collapsible Utility Drawer */}
        <div className="pointer-events-auto relative flex flex-col items-end gap-1.5 shrink-0">
          <div className="flex items-center gap-1 sm:gap-1.5">
            {/* Quick Shop button on Tablet & Laptop */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenShop();
              }}
              className="hidden sm:flex min-h-[36px] px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 text-white font-black text-[11px] shadow-md items-center gap-1 transition-transform active:scale-95 cursor-pointer"
            >
              <Store className="w-3.5 h-3.5" />
              <span>工坊</span>
            </button>

            {/* Bird's-Eye View Button (Always directly accessible) */}
            <button
              onClick={() => {
                soundEngine.playClick();
                onToggleBirdsEyeView();
              }}
              title="俯視圖"
              className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-black text-[11px] shadow-md flex items-center gap-1 transition-all active:scale-95 cursor-pointer ${
                isBirdsEyeView
                  ? 'bg-sky-600 hover:bg-sky-500 text-white border-sky-400 ring-2 ring-sky-300'
                  : 'bg-white/95 dark:bg-slate-900/95 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden xs:inline sm:inline">{isBirdsEyeView ? '退出俯視' : '俯視圖'}</span>
            </button>

            {/* Collapsible Tool Drawer Toggle */}
            <button
              onClick={() => {
                soundEngine.playClick();
                setIsToolsOpen(v => !v);
              }}
              title={isToolsOpen ? '收納工具列' : '展開工具列'}
              className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-black text-[11px] shadow-md flex items-center gap-1 transition-all active:scale-95 cursor-pointer ${
                isToolsOpen
                  ? 'bg-slate-800 text-white border-slate-700'
                  : 'bg-white/95 dark:bg-slate-900/95 border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isToolsOpen ? '收合工具' : '工具'}</span>
            </button>
          </div>

          {/* Collapsible Tools Tray: Floating Grid on Mobile/Tablet (<1024px), Neat Row on Laptop (lg+) */}
          {isToolsOpen && (
            <div className="bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-xl p-1.5 grid grid-cols-2 sm:grid-cols-4 lg:flex lg:flex-row lg:items-center gap-1 sm:gap-1.5 w-[184px] sm:w-auto">
              {/* Mobile Shop */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  closeTransientToolDrawerOnCompact();
                  onOpenShop();
                }}
                className="sm:hidden min-h-[36px] px-2 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-[11px] flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
              >
                <Store className="w-3.5 h-3.5" />
                <span>工坊</span>
              </button>

              {/* Move */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  closeTransientToolDrawerOnCompact();
                  onToggleMoveMode();
                }}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-black text-[11px] flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer ${
                  isMoveMode
                    ? 'bg-emerald-500 text-white border-emerald-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                <Move className="w-3.5 h-3.5" />
                <span>{isMoveMode ? '完成' : '移動'}</span>
              </button>

              {/* Paving */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  closeTransientToolDrawerOnCompact();
                  onTogglePavingMode();
                }}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-black text-[11px] flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer ${
                  isPavingMode
                    ? 'bg-sky-500 text-white border-sky-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                <Grid className="w-3.5 h-3.5" />
                <span>{isPavingMode ? '完成' : '鋪磚'}</span>
              </button>

              {/* Demolish */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  closeTransientToolDrawerOnCompact();
                  onToggleDemolishMode();
                }}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-black text-[11px] flex items-center justify-center gap-1 transition-all active:scale-95 cursor-pointer ${
                  isDemolishMode
                    ? 'bg-rose-500 text-white border-rose-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>拆除</span>
              </button>

              {/* Daily Check-In */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  closeTransientToolDrawerOnCompact();
                  onOpenCheckIn();
                }}
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 text-white font-black text-[11px] flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>簽到</span>
              </button>

              {/* Camera Reset */}
              <button
                onClick={() => {
                  closeTransientToolDrawerOnCompact();
                  onResetCamera();
                }}
                title="重置視角"
                className="min-h-[36px] px-2.5 py-1.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 font-black text-[11px] flex items-center justify-center gap-1 active:scale-95 cursor-pointer"
              >
                <Compass className="w-3.5 h-3.5" />
                <span className="lg:hidden">重置</span>
              </button>

              {/* Day / Sunset / Night / Auto Cycle */}
              <button
                onClick={onCycleTimeMode}
                title="日夜切換"
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-extrabold text-[11px] transition-all active:scale-95 flex items-center justify-center gap-1 cursor-pointer ${
                  timeMode === 'day'
                    ? 'bg-amber-100 text-amber-900 border-amber-300'
                    : timeMode === 'sunset'
                    ? 'bg-gradient-to-r from-rose-500 to-amber-500 text-white border-rose-400'
                    : timeMode === 'night'
                    ? 'bg-slate-900 text-sky-200 border-sky-600'
                    : 'bg-indigo-600 text-white border-indigo-400'
                }`}
              >
                {timeMode === 'day' && <Sun className="w-3.5 h-3.5 text-amber-600" />}
                {timeMode === 'sunset' && <Sun className="w-3.5 h-3.5 text-amber-200" />}
                {timeMode === 'night' && <Moon className="w-3.5 h-3.5 text-sky-300" />}
                {timeMode === 'auto' && <Clock className="w-3.5 h-3.5 text-emerald-300" />}
                <span className="lg:hidden">
                  {timeMode === 'day' ? '白晝' : timeMode === 'sunset' ? '黃昏' : timeMode === 'night' ? '夜晚' : '輪播'}
                </span>
              </button>

              {/* Settings */}
              <button
                onClick={() => {
                  soundEngine.playClick();
                  closeTransientToolDrawerOnCompact();
                  onOpenSettings();
                }}
                title="模式設定"
                className={`min-h-[36px] px-2.5 py-1.5 rounded-xl border font-black text-[11px] transition-all active:scale-95 flex items-center justify-center gap-1 cursor-pointer ${
                  isTeacherMode
                    ? 'bg-indigo-600 text-white border-indigo-400'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100'
                }`}
              >
                <Settings className="w-3.5 h-3.5" />
                <span className="lg:hidden">設定</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Area: Contextual Edit Banners + Collapsible Bottom Console */}
      <div className="flex flex-col items-center gap-1.5 w-full">
        {selectedBlueprint && (
          <div className="pointer-events-auto bg-slate-900/95 text-white rounded-2xl px-3.5 py-2 shadow-xl border border-amber-400 flex items-center gap-2.5 max-w-full">
            <span className="text-[11px] font-black truncate">
              <span className="text-amber-400">佈置：</span>
              {selectedBlueprint.chinese} ({selectedBlueprint.footprint?.w ?? 1}×{selectedBlueprint.footprint?.d ?? 1})
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={onRotateItem}
                className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-[11px] font-black flex items-center gap-1 active:scale-95 cursor-pointer"
              >
                <RotateCw className="w-3 h-3" />
                <span>{Math.round((activeRotation * 180) / Math.PI)}°</span>
              </button>
              <button
                onClick={() => onSelectBlueprint(null)}
                className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-[11px] font-black active:scale-95 cursor-pointer"
              >
                取消
              </button>
            </div>
          </div>
        )}

        {isMoveMode && (
          <div className="pointer-events-auto bg-emerald-950/95 text-white rounded-2xl px-3.5 py-2 shadow-xl border border-emerald-400 flex items-center gap-2.5 max-w-full">
            <div className="flex items-center gap-1.5 text-[11px] font-bold truncate">
              <Move className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">
                {movingBuildingName ? `放置【${movingBuildingName}】` : '點擊建築移動位置'}
              </span>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              {movingBuildingName && (
                <button
                  onClick={onRotateItem}
                  className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-[11px] font-black flex items-center gap-1 active:scale-95 cursor-pointer"
                >
                  <RotateCw className="w-3 h-3" />
                  <span>{Math.round((activeRotation * 180) / Math.PI)}°</span>
                </button>
              )}
              <button
                onClick={onCancelMove}
                className="px-2.5 py-1 rounded-lg bg-slate-700 hover:bg-slate-600 text-[11px] font-black active:scale-95 cursor-pointer"
              >
                結束
              </button>
            </div>
          </div>
        )}

        {isDemolishMode && (
          <div className="pointer-events-auto bg-rose-950/95 text-white rounded-2xl px-3.5 py-2 shadow-xl border border-rose-500 flex items-center gap-2.5">
            <Trash2 className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="text-[11px] font-bold">點擊建築即可回收</span>
            <button
              onClick={onClearTileMode}
              className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-[11px] font-black active:scale-95 cursor-pointer"
            >
              結束
            </button>
          </div>
        )}

        {isPavingMode && (
          <div className="pointer-events-auto bg-slate-900/95 text-white rounded-2xl px-3 py-2 shadow-xl border border-sky-400 flex flex-wrap items-center justify-center gap-1.5 max-w-xl">
            <Grid className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            {[
              { type: 'cobblestone' as TilePavingType, label: '石磚', color: 'bg-slate-600 text-white' },
              { type: 'red_brick' as TilePavingType, label: '紅磚', color: 'bg-red-700 text-white' },
              { type: 'stone_plaza' as TilePavingType, label: '大理石', color: 'bg-slate-200 text-slate-800' },
              { type: 'terracotta' as TilePavingType, label: '陶磚', color: 'bg-orange-600 text-white' },
              { type: 'wood_deck' as TilePavingType, label: '木道', color: 'bg-amber-800 text-white' },
              { type: 'grass' as TilePavingType, label: '草地', color: 'bg-emerald-600 text-white' },
            ].map(item => (
              <button
                key={item.type}
                onClick={() => {
                  soundEngine.playClick();
                  onSelectPavingType(item.type);
                }}
                className={`px-2 py-1 rounded-lg text-[10.5px] font-black transition-all active:scale-95 cursor-pointer ${
                  activePavingType === item.type
                    ? 'ring-2 ring-sky-300 ' + item.color
                    : 'opacity-75 hover:opacity-100 ' + item.color
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={onTogglePavingMode}
              className="px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-[10.5px] font-black active:scale-95 text-white cursor-pointer"
            >
              完成
            </button>
          </div>
        )}

        {/* Unified Collapsible Bottom Console (Phone / Tablet / Laptop adaptive) */}
        <div className="pointer-events-auto w-full max-w-md sm:max-w-xl lg:max-w-3xl rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
          {/* Always-visible Slim Console Bar + Collapse Handle */}
          <div className="flex items-center bg-slate-50/90 dark:bg-slate-900/90 p-1 gap-1 border-b border-slate-100 dark:border-slate-800">
            <button
              onClick={() => {
                soundEngine.playClick();
                if (activeTab === 'incidents' && !isCollapsed) {
                  setIsCollapsed(true);
                } else {
                  setActiveTab('incidents');
                  setIsCollapsed(false);
                }
              }}
              className={`flex-1 min-h-[36px] py-1 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                !isCollapsed && activeTab === 'incidents'
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <AlertCircle className="w-3.5 h-3.5" />
              <span>任務</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                onOpenShop();
              }}
              className="flex-1 min-h-[36px] py-1 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold flex items-center justify-center gap-1 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              <Store className="w-3.5 h-3.5" />
              <span>工坊</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                if (activeTab === 'music' && !isCollapsed) {
                  setIsCollapsed(true);
                } else {
                  setActiveTab('music');
                  setIsCollapsed(false);
                }
              }}
              className={`flex-1 min-h-[36px] py-1 px-2 rounded-xl text-[11px] sm:text-xs font-extrabold flex items-center justify-center gap-1 transition-all cursor-pointer ${
                !isCollapsed && activeTab === 'music'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              <Music className="w-3.5 h-3.5" />
              <span>音樂</span>
            </button>

            <button
              onClick={() => {
                soundEngine.playClick();
                setIsCollapsed(v => !v);
              }}
              title={isCollapsed ? '展開控制台' : '收合控制台'}
              className="min-h-[36px] px-2.5 py-1 rounded-xl bg-slate-200/80 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-black flex items-center gap-1 shrink-0 cursor-pointer"
            >
              {isCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">展開</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">收合</span>
                </>
              )}
            </button>
          </div>

          {/* Collapsible Drawer Content */}
          {!isCollapsed && (
            <div className="transition-all">
              {activeTab === 'incidents' && (
                <div className="p-2 sm:p-2.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 max-h-[170px] sm:max-h-[155px] overflow-y-auto pr-0.5">
                    {ISLAND_INCIDENTS.map(inc => {
                      const isLocked = !isTeacherMode && prosperity < inc.requiredProsperity;
                      return (
                        <button
                          key={inc.id}
                          onClick={() => {
                            if (isLocked) {
                              soundEngine.playError();
                              return;
                            }
                            soundEngine.playClick();
                            onOpenIncident(inc);
                          }}
                          className={`p-2 rounded-xl border text-left transition-all flex items-center gap-2 relative overflow-hidden ${
                            isLocked
                              ? 'bg-slate-100/80 dark:bg-slate-800/60 border-slate-300 dark:border-slate-700/60 opacity-65 cursor-not-allowed'
                              : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-amber-400 hover:bg-amber-50/50 cursor-pointer active:scale-[0.98]'
                          }`}
                        >
                          <div className="relative text-xl p-1 rounded-lg bg-amber-100/50 dark:bg-slate-700 shrink-0">
                            {inc.npcAvatar}
                            {isLocked && (
                              <div className="absolute inset-0 bg-slate-900/60 rounded-lg flex items-center justify-center">
                                <Lock className="w-3 h-3 text-amber-300" />
                              </div>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-black text-xs text-slate-900 dark:text-white truncate">
                                {inc.titleChinese}
                              </span>
                              {isLocked ? (
                                <span className="text-[10px] font-extrabold text-rose-500 shrink-0">
                                  需 {inc.requiredProsperity}
                                </span>
                              ) : (
                                <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-slate-700 dark:text-amber-300 shrink-0 tabular-nums">
                                  +{inc.rewardCoins}
                                </span>
                              )}
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'music' && (
                <div className="p-2.5 sm:p-3 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <Music className="w-4 h-4 text-indigo-500 shrink-0" />
                    <span className="text-xs font-black text-slate-800 dark:text-slate-100 truncate">
                      城市漫步輕爵士
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={handleToggleBgm}
                      className={`px-3.5 py-1.5 rounded-xl font-black text-[11px] flex items-center gap-1.5 shadow-sm transition-transform active:scale-95 cursor-pointer ${
                        isBgmPlaying
                          ? 'bg-indigo-600 text-white'
                          : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <Music className="w-3.5 h-3.5" />
                      <span>{isBgmPlaying ? '暫停' : '播放'}</span>
                    </button>

                    <button
                      onClick={handleToggleMute}
                      title="靜音"
                      className={`p-1.5 rounded-xl border transition-all active:scale-90 cursor-pointer ${
                        isMuted
                          ? 'bg-rose-500 text-white border-rose-400'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
