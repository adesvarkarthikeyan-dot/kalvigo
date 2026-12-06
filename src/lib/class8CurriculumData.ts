import { Textbook, EducationalVideo } from './textbookCatalogue';
import { class8HindiTextbook, class8HindiEducationalVideos } from './class8HindiCurriculumData';
import { class8EnglishTextbook, class8EnglishEducationalVideos } from './class8EnglishCurriculumData';
import { class8MathsTextbookPart1, class8MathsTextbookPart2, class8MathsEducationalVideos } from './class8MathsCurriculumData';
import { class8SocialScienceTextbookPart1, class8SocialScienceTextbookPart2, class8SocialScienceEducationalVideos } from './class8SocialScienceCurriculumData';
import { class8SanskritTextbook, class8SanskritEducationalVideos } from './class8SanskritCurriculumData';
import { class8ScienceTextbook, class8ScienceEducationalVideos } from './class8ScienceCurriculumData';

export const class8Textbooks: Textbook[] = [
  class8HindiTextbook,
  class8EnglishTextbook,
  class8MathsTextbookPart1,
  class8MathsTextbookPart2,
  class8SocialScienceTextbookPart1,
  class8SocialScienceTextbookPart2,
  class8SanskritTextbook,
  class8ScienceTextbook
];

export const class8EducationalVideos: EducationalVideo[] = [
  ...class8HindiEducationalVideos,
  ...class8EnglishEducationalVideos,
  ...class8MathsEducationalVideos,
  ...class8SocialScienceEducationalVideos,
  ...class8SanskritEducationalVideos,
  ...class8ScienceEducationalVideos
];
