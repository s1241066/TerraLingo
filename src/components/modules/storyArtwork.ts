import snowWhiteImg from '../../assets/images/story_snow_white_3d_1797488277546.jpg';
import cinderellaImg from '../../assets/images/story_cinderella_3d_1797488277889.jpg';
import bremenImg from '../../assets/images/story_bremen_3d_1797488278337.jpg';
import hanselGretelImg from '../../assets/images/story_hansel_gretel_3d_1797488277363.jpg';
import littleMermaidImg from '../../assets/images/story_little_mermaid_3d_1797488278210.jpg';
import rapunzelImg from '../../assets/images/story_rapunzel_3d_1797488278969.jpg';

import ending2dGoodCastle from '../../assets/images/ending_2d_good_castle_1797491029137.jpg';
import ending2dGoodHarbor from '../../assets/images/ending_2d_good_harbor_1797491030021.jpg';
import ending2dBadTwilight from '../../assets/images/ending_2d_bad_twilight_1797491030347.jpg';
import ending2dBadWoods from '../../assets/images/ending_2d_bad_woods_1797491029183.jpg';
import ending2dDeathMirrorForest from '../../assets/images/ending_2d_death_mirror_forest_1797491031255.jpg';
import ending2dDeathClockAbyss from '../../assets/images/ending_2d_death_clock_abyss_1797491031234.jpg';

import type { CitizenAnimalType } from '../../three/PlanetScene';
import type { StoryEndingCategory } from '../../data/storyTypes';

export const STORY_3D_ARTWORK: Record<CitizenAnimalType, string> = {
  rabbit: snowWhiteImg,
  dog: cinderellaImg,
  cat: bremenImg,
  bear: hanselGretelImg,
  mouse: littleMermaidImg,
  bird: rapunzelImg,
};

export const ENDING_2D_ARTWORK: Record<
  CitizenAnimalType,
  Record<StoryEndingCategory, string>
> = {
  rabbit: {
    good: ending2dGoodCastle,
    bad: ending2dBadWoods,
    death: ending2dDeathMirrorForest,
  },
  dog: {
    good: ending2dGoodCastle,
    bad: ending2dBadTwilight,
    death: ending2dDeathClockAbyss,
  },
  cat: {
    good: ending2dGoodCastle,
    bad: ending2dBadTwilight,
    death: ending2dDeathMirrorForest,
  },
  bear: {
    good: ending2dGoodCastle,
    bad: ending2dBadWoods,
    death: ending2dDeathMirrorForest,
  },
  mouse: {
    good: ending2dGoodHarbor,
    bad: ending2dBadTwilight,
    death: ending2dDeathClockAbyss,
  },
  bird: {
    good: ending2dGoodHarbor,
    bad: ending2dBadWoods,
    death: ending2dDeathClockAbyss,
  },
};
