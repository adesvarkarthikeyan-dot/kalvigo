import { Textbook, EducationalVideo } from './textbookCatalogue';
import { class7HindiTextbook, class7EducationalVideos as class7HindiEducationalVideos } from './class7HindiCurriculumData';
import { class7EnglishTextbook, class7EnglishEducationalVideos } from './class7EnglishCurriculumData';
import { class7MathsPart1Textbook, class7MathsPart2Textbook, class7MathsEducationalVideos } from './class7MathsCurriculumData';
import { class7SocialSciencePart1Textbook, class7SocialSciencePart2Textbook, class7SocialScienceEducationalVideos } from './class7SocialScienceCurriculumData';
import { class7SanskritTextbook, class7SanskritEducationalVideos } from './class7SanskritCurriculumData';
import { class7ScienceTextbook, class7ScienceEducationalVideos } from './class7ScienceCurriculumData';

export const class7Textbooks: Textbook[] = [
  class7HindiTextbook,
  class7EnglishTextbook,
  class7MathsPart1Textbook,
  class7MathsPart2Textbook,
  class7SocialSciencePart1Textbook,
  class7SocialSciencePart2Textbook,
  class7SanskritTextbook,
  class7ScienceTextbook
];

export const class7EducationalVideos: EducationalVideo[] = [
  ...class7HindiEducationalVideos,
  ...class7EnglishEducationalVideos,
  ...class7MathsEducationalVideos,
  ...class7SocialScienceEducationalVideos,
  ...class7SanskritEducationalVideos,
  ...class7ScienceEducationalVideos
];

