import type { CitizenAnimalType } from '../three/PlanetScene';

export type StorySubtitleMode = 'bilingual' | 'en' | 'zh';

export type StoryMood =
  | 'happy'
  | 'curious'
  | 'excited'
  | 'shy'
  | 'proud'
  | 'surprised'
  | 'worried'
  | 'tragic';

export type StoryBackdropTheme =
  | 'clockwork_street'
  | 'royal_parade'
  | 'starlight_rail'
  | 'london_tearoom'
  | 'bellflower_garden'
  | 'sky_clouds';

export type StoryEndingCategory = 'good' | 'bad' | 'death';

export type StoryCameraShot = 'wide' | 'hero' | 'closeup' | 'dramatic' | 'ending';

export type StoryEndingAtmosphere =
  | 'golden_dawn'
  | 'moonlit_sorrow'
  | 'crimson_abyss'
  | 'emerald_curse'
  | 'crystal_shatter'
  | 'starlight_ascension';

export interface StoryVocabNote {
  term: string;
  partOfSpeech: string;
  meaningZh: string;
  nuanceNoteZh: string;
}

export interface StoryChoice {
  id: string;
  labelEn: string;
  labelZh: string;
  toneHintZh?: string;
  nextNodeId: string;
}

export interface StoryActBanner {
  actNumber: string;
  titleEn: string;
  titleZh: string;
  subtitleZh: string;
}

export interface StoryNode {
  id: string;
  speakerEn: string;
  speakerZh: string;
  speakerSpecies: CitizenAnimalType | 'narrator';
  voiceGender?: 'female' | 'male';
  mood: StoryMood;
  cameraShot?: StoryCameraShot;
  actBanner?: StoryActBanner;
  textEn: string;
  textZh: string;
  vocabNote?: StoryVocabNote;
  nextNodeId?: string;
  choices?: StoryChoice[];
  ending?: {
    code: string;
    category: StoryEndingCategory;
    titleEn: string;
    titleZh: string;
    cgSubtitleEn: string;
    summaryZh: string;
    keyExpression: string;
    atmosphere: StoryEndingAtmosphere;
    bonusCoins: number;
    bonusProsperity: number;
  };
}

export interface NpcStoryEpisode {
  id: string;
  npcType: CitizenAnimalType;
  npcName: string;
  npcRoleZh: string;
  fairytaleTagZh: string;
  cefrLevel: string;
  estimatedMinutes: number;
  titleEn: string;
  titleZh: string;
  synopsisZh: string;
  genreTag: string;
  backdrop: StoryBackdropTheme;
  accentColor: string;
  rewardCoins: number;
  rewardProsperity: number;
  startNodeId: string;
  totalPathSteps: number;
  nodes: Record<string, StoryNode>;
}
