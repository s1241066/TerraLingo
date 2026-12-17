export * from './storyTypes';
import { GRIMM_STORIES_A } from './storiesGrimmA';
import { GRIMM_STORIES_B } from './storiesGrimmB';
import type { NpcStoryEpisode } from './storyTypes';

export const NPC_STORY_EPISODES: NpcStoryEpisode[] = [
  ...GRIMM_STORIES_A,
  ...GRIMM_STORIES_B,
];
