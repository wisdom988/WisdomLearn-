import type {ClassLevel, LessonTopic, SubjectId, Term} from '../types';
import {ENGLISH_BASIC_AND_JSS_TOPICS} from './englishAndBasic';
import {SS_BIOLOGY_TOPICS} from './ssBiology';
import {SS_CHEMISTRY_TOPICS} from './ssChemistry';
import {SS_MATH_TOPICS} from './ssMath';
import {SS_PHYSICS_TOPICS} from './ssPhysics';
import {getSubjectMeta} from './subjects';
import {CORE_SYLLABUS_BANK} from './syllabus/coreSyllabusBank';
import {buildCoreSyllabusTopic} from './syllabus/topicBuilder';
import {BIO_SS1_T1A_TOPICS} from './textbooks/bioSS1T1A';
import {BIO_SS1_T1B_TOPICS} from './textbooks/bioSS1T1B';
import {BIO_SS1_T2A_TOPICS} from './textbooks/bioSS1T2A';
import {BIO_SS1_T2B_TOPICS} from './textbooks/bioSS1T2B';
import {BIO_SS1_T3A_TOPICS} from './textbooks/bioSS1T3A';
import {BIO_SS1_T3B_TOPICS} from './textbooks/bioSS1T3B';
import {BIO_SS2_T1A_TOPICS} from './textbooks/bioSS2T1A';
import {BIO_SS2_T1B_TOPICS} from './textbooks/bioSS2T1B';
import {BIO_SS2_T2A_TOPICS} from './textbooks/bioSS2T2A';
import {BIO_SS2_T2B_TOPICS} from './textbooks/bioSS2T2B';
import {BIO_SS2_T3A_TOPICS} from './textbooks/bioSS2T3A';
import {BIO_SS2_T3B_TOPICS} from './textbooks/bioSS2T3B';
import {BIO_SS3_T1A_TOPICS} from './textbooks/bioSS3T1A';
import {BIO_SS3_T1B_TOPICS} from './textbooks/bioSS3T1B';
import {BIO_SS3_T2A_TOPICS} from './textbooks/bioSS3T2A';
import {BIO_SS3_T2B_TOPICS} from './textbooks/bioSS3T2B';
import {BIO_SS3_T3A_TOPICS} from './textbooks/bioSS3T3A';
import {BIO_SS3_T3B_TOPICS} from './textbooks/bioSS3T3B';
import {CHEM_SS1_T1A_TOPICS} from './textbooks/chemSS1T1A';
import {CHEM_SS1_T1B_TOPICS} from './textbooks/chemSS1T1B';
import {CHEM_SS1_T2A_TOPICS} from './textbooks/chemSS1T2A';
import {CHEM_SS1_T2B_TOPICS} from './textbooks/chemSS1T2B';
import {CHEM_SS1_T3A_TOPICS} from './textbooks/chemSS1T3A';
import {CHEM_SS1_T3B_TOPICS} from './textbooks/chemSS1T3B';
import {CHEM_SS2_T1A_TOPICS} from './textbooks/chemSS2T1A';
import {CHEM_SS2_T1B_TOPICS} from './textbooks/chemSS2T1B';
import {CHEM_SS2_T2A_TOPICS} from './textbooks/chemSS2T2A';
import {CHEM_SS2_T2B_TOPICS} from './textbooks/chemSS2T2B';
import {CHEM_SS2_T3A_TOPICS} from './textbooks/chemSS2T3A';
import {CHEM_SS2_T3B_TOPICS} from './textbooks/chemSS2T3B';
import {CHEM_SS3_T1A_TOPICS} from './textbooks/chemSS3T1A';
import {CHEM_SS3_T1B_TOPICS} from './textbooks/chemSS3T1B';
import {CHEM_SS3_T2A_TOPICS} from './textbooks/chemSS3T2A';
import {CHEM_SS3_T2B_TOPICS} from './textbooks/chemSS3T2B';
import {CHEM_SS3_T3A_TOPICS} from './textbooks/chemSS3T3A';
import {CHEM_SS3_T3B_TOPICS} from './textbooks/chemSS3T3B';
import {PHY_SS1_T1A_TOPICS} from './textbooks/phySS1T1A';
import {PHY_SS1_T1B_TOPICS} from './textbooks/phySS1T1B';
import {PHY_SS1_T2A_TOPICS} from './textbooks/phySS1T2A';
import {PHY_SS1_T2B_TOPICS} from './textbooks/phySS1T2B';
import {PHY_SS1_T3A_TOPICS} from './textbooks/phySS1T3A';
import {PHY_SS1_T3B_TOPICS} from './textbooks/phySS1T3B';
import {PHY_SS2_T1A_TOPICS} from './textbooks/phySS2T1A';
import {PHY_SS2_T1B_TOPICS} from './textbooks/phySS2T1B';
import {PHY_SS2_T2A_TOPICS} from './textbooks/phySS2T2A';
import {PHY_SS2_T2B_TOPICS} from './textbooks/phySS2T2B';
import {PHY_SS2_T3A_TOPICS} from './textbooks/phySS2T3A';
import {PHY_SS2_T3B_TOPICS} from './textbooks/phySS2T3B';
import {PHY_SS3_T1A_TOPICS} from './textbooks/phySS3T1A';
import {PHY_SS3_T1B_TOPICS} from './textbooks/phySS3T1B';
import {PHY_SS3_T2A_TOPICS} from './textbooks/phySS3T2A';
import {PHY_SS3_T2B_TOPICS} from './textbooks/phySS3T2B';
import {PHY_SS3_T3A_TOPICS} from './textbooks/phySS3T3A';
import {PHY_SS3_T3B_TOPICS} from './textbooks/phySS3T3B';
import {ENG_SS1_T1A_TOPICS} from './textbooks/engSS1T1A';
import {ENG_SS1_T1B_TOPICS} from './textbooks/engSS1T1B';
import {ENG_SS1_T2A_TOPICS} from './textbooks/engSS1T2A';
import {ENG_SS1_T2B_TOPICS} from './textbooks/engSS1T2B';
import {ENG_SS1_T3A_TOPICS} from './textbooks/engSS1T3A';
import {ENG_SS1_T3B_TOPICS} from './textbooks/engSS1T3B';
import {ENG_SS2_T1A_TOPICS} from './textbooks/engSS2T1A';
import {ENG_SS2_T1B_TOPICS} from './textbooks/engSS2T1B';
import {ENG_SS2_T2A_TOPICS} from './textbooks/engSS2T2A';
import {ENG_SS2_T2B_TOPICS} from './textbooks/engSS2T2B';
import {ENG_SS2_T3A_TOPICS} from './textbooks/engSS2T3A';
import {ENG_SS2_T3B_TOPICS} from './textbooks/engSS2T3B';
import {ENG_SS3_T1A_TOPICS} from './textbooks/engSS3T1A';
import {ENG_SS3_T1B_TOPICS} from './textbooks/engSS3T1B';
import {ENG_SS3_T2A_TOPICS} from './textbooks/engSS3T2A';
import {ENG_SS3_T2B_TOPICS} from './textbooks/engSS3T2B';
import {ENG_SS3_T3A_TOPICS} from './textbooks/engSS3T3A';
import {ENG_SS3_T3B_TOPICS} from './textbooks/engSS3T3B';
import {MATH_SS1_T1A_TOPICS} from './textbooks/mathSS1T1A';
import {MATH_SS1_T1B_TOPICS} from './textbooks/mathSS1T1B';
import {MATH_SS1_T2A_TOPICS} from './textbooks/mathSS1T2A';
import {MATH_SS1_T2B_TOPICS} from './textbooks/mathSS1T2B';
import {MATH_SS1_T3A_TOPICS} from './textbooks/mathSS1T3A';
import {MATH_SS1_T3B_TOPICS} from './textbooks/mathSS1T3B';
import {MATH_SS2_T1A_TOPICS} from './textbooks/mathSS2T1A';
import {MATH_SS2_T1B_TOPICS} from './textbooks/mathSS2T1B';
import {MATH_SS2_T2A_TOPICS} from './textbooks/mathSS2T2A';
import {MATH_SS2_T2B_TOPICS} from './textbooks/mathSS2T2B';
import {MATH_SS2_T3A_TOPICS} from './textbooks/mathSS2T3A';
import {MATH_SS2_T3B_TOPICS} from './textbooks/mathSS2T3B';
import {MATH_SS3_T1A_TOPICS} from './textbooks/mathSS3T1A';
import {MATH_SS3_T1B_TOPICS} from './textbooks/mathSS3T1B';
import {MATH_SS3_T2A_TOPICS} from './textbooks/mathSS3T2A';
import {MATH_SS3_T2B_TOPICS} from './textbooks/mathSS3T2B';
import {MATH_SS3_T3A_TOPICS} from './textbooks/mathSS3T3A';
import {MATH_SS3_T3B_TOPICS} from './textbooks/mathSS3T3B';
import {enrichCoreTopic} from './textbooks/enricher';
import {BS_SS1_T1_TOPICS} from './textbooks/bsSS1T1';
import {BS_SS1_T2_TOPICS} from './textbooks/bsSS1T2';
import {BS_SS1_T3_TOPICS} from './textbooks/bsSS1T3';
import {BS_SS2_T1_TOPICS} from './textbooks/bsSS2T1';
import {BS_SS2_T2_TOPICS} from './textbooks/bsSS2T2';
import {BS_SS2_T3_TOPICS} from './textbooks/bsSS2T3';
import {BS_SS3_T1_TOPICS} from './textbooks/bsSS3T1';
import {BS_SS3_T2_TOPICS} from './textbooks/bsSS3T2';
import {BS_SS3_T3_TOPICS} from './textbooks/bsSS3T3';
import {MATH_JSS1_T1_TOPICS} from './textbooks/mathJSS1T1';
import {MATH_JSS1_T2_TOPICS} from './textbooks/mathJSS1T2';
import {MATH_JSS1_T3_TOPICS} from './textbooks/mathJSS1T3';
import {ENG_JSS1_T1_TOPICS} from './textbooks/engJSS1T1';
import {ENG_JSS1_T2_TOPICS} from './textbooks/engJSS1T2';
import {ENG_JSS1_T3_TOPICS} from './textbooks/engJSS1T3';
import {BIO_JSS1_T1_TOPICS} from './textbooks/bioJSS1T1';
import {BIO_JSS1_T2_TOPICS} from './textbooks/bioJSS1T2';
import {BIO_JSS1_T3_TOPICS} from './textbooks/bioJSS1T3';
import {CHEM_JSS1_T1_TOPICS} from './textbooks/chemJSS1T1';
import {CHEM_JSS1_T2_TOPICS} from './textbooks/chemJSS1T2';
import {CHEM_JSS1_T3_TOPICS} from './textbooks/chemJSS1T3';
import {PHY_JSS1_T1_TOPICS} from './textbooks/phyJSS1T1';
import {PHY_JSS1_T2_TOPICS} from './textbooks/phyJSS1T2';
import {PHY_JSS1_T3_TOPICS} from './textbooks/phyJSS1T3';
import {BS_JSS1_T1_TOPICS} from './textbooks/bsJSS1T1';
import {BS_JSS1_T2_TOPICS} from './textbooks/bsJSS1T2';
import {BS_JSS1_T3_TOPICS} from './textbooks/bsJSS1T3';
import {MATH_JSS2_T1_TOPICS} from './textbooks/mathJSS2T1';
import {MATH_JSS2_T2_TOPICS} from './textbooks/mathJSS2T2';
import {MATH_JSS2_T3_TOPICS} from './textbooks/mathJSS2T3';
import {ENG_JSS2_T1_TOPICS} from './textbooks/engJSS2T1';
import {ENG_JSS2_T2_TOPICS} from './textbooks/engJSS2T2';
import {ENG_JSS2_T3_TOPICS} from './textbooks/engJSS2T3';
import {BIO_JSS2_T1_TOPICS} from './textbooks/bioJSS2T1';
import {BIO_JSS2_T2_TOPICS} from './textbooks/bioJSS2T2';
import {BIO_JSS2_T3_TOPICS} from './textbooks/bioJSS2T3';
import {CHEM_JSS2_T1_TOPICS} from './textbooks/chemJSS2T1';
import {CHEM_JSS2_T2_TOPICS} from './textbooks/chemJSS2T2';
import {CHEM_JSS2_T3_TOPICS} from './textbooks/chemJSS2T3';
import {PHY_JSS2_T1_TOPICS} from './textbooks/phyJSS2T1';
import {PHY_JSS2_T2_TOPICS} from './textbooks/phyJSS2T2';
import {PHY_JSS2_T3_TOPICS} from './textbooks/phyJSS2T3';
import {BS_JSS2_T1_TOPICS} from './textbooks/bsJSS2T1';
import {BS_JSS2_T2_TOPICS} from './textbooks/bsJSS2T2';
import {BS_JSS2_T3_TOPICS} from './textbooks/bsJSS2T3';
import {MATH_JSS3_T1_TOPICS} from './textbooks/mathJSS3T1';
import {MATH_JSS3_T2_TOPICS} from './textbooks/mathJSS3T2';
import {MATH_JSS3_T3_TOPICS} from './textbooks/mathJSS3T3';
import {ENG_JSS3_T1_TOPICS} from './textbooks/engJSS3T1';
import {ENG_JSS3_T2_TOPICS} from './textbooks/engJSS3T2';
import {ENG_JSS3_T3_TOPICS} from './textbooks/engJSS3T3';
import {BIO_JSS3_T1_TOPICS} from './textbooks/bioJSS3T1';
import {BIO_JSS3_T2_TOPICS} from './textbooks/bioJSS3T2';
import {BIO_JSS3_T3_TOPICS} from './textbooks/bioJSS3T3';
import {CHEM_JSS3_T1_TOPICS} from './textbooks/chemJSS3T1';
import {CHEM_JSS3_T2_TOPICS} from './textbooks/chemJSS3T2';
import {CHEM_JSS3_T3_TOPICS} from './textbooks/chemJSS3T3';
import {PHY_JSS3_T1_TOPICS} from './textbooks/phyJSS3T1';
import {PHY_JSS3_T2_TOPICS} from './textbooks/phyJSS3T2';
import {PHY_JSS3_T3_TOPICS} from './textbooks/phyJSS3T3';
import {BS_JSS3_T1_TOPICS} from './textbooks/bsJSS3T1';
import {BS_JSS3_T2_TOPICS} from './textbooks/bsJSS3T2';
import {BS_JSS3_T3_TOPICS} from './textbooks/bsJSS3T3';

const SS1_BIOLOGY_COMPLETE_TOPICS: LessonTopic[] = [
  ...BIO_SS1_T1A_TOPICS,
  ...BIO_SS1_T1B_TOPICS,
  ...BIO_SS1_T2A_TOPICS,
  ...BIO_SS1_T2B_TOPICS,
  ...BIO_SS1_T3A_TOPICS,
  ...BIO_SS1_T3B_TOPICS,
];

const SS2_BIOLOGY_COMPLETE_TOPICS: LessonTopic[] = [
  ...BIO_SS2_T1A_TOPICS,
  ...BIO_SS2_T1B_TOPICS,
  ...BIO_SS2_T2A_TOPICS,
  ...BIO_SS2_T2B_TOPICS,
  ...BIO_SS2_T3A_TOPICS,
  ...BIO_SS2_T3B_TOPICS,
];

const SS3_BIOLOGY_COMPLETE_TOPICS: LessonTopic[] = [
  ...BIO_SS3_T1A_TOPICS,
  ...BIO_SS3_T1B_TOPICS,
  ...BIO_SS3_T2A_TOPICS,
  ...BIO_SS3_T2B_TOPICS,
  ...BIO_SS3_T3A_TOPICS,
  ...BIO_SS3_T3B_TOPICS,
];

const SS1_CHEMISTRY_COMPLETE_TOPICS: LessonTopic[] = [
  ...CHEM_SS1_T1A_TOPICS,
  ...CHEM_SS1_T1B_TOPICS,
  ...CHEM_SS1_T2A_TOPICS,
  ...CHEM_SS1_T2B_TOPICS,
  ...CHEM_SS1_T3A_TOPICS,
  ...CHEM_SS1_T3B_TOPICS,
];

const SS2_CHEMISTRY_COMPLETE_TOPICS: LessonTopic[] = [
  ...CHEM_SS2_T1A_TOPICS,
  ...CHEM_SS2_T1B_TOPICS,
  ...CHEM_SS2_T2A_TOPICS,
  ...CHEM_SS2_T2B_TOPICS,
  ...CHEM_SS2_T3A_TOPICS,
  ...CHEM_SS2_T3B_TOPICS,
];

const SS3_CHEMISTRY_COMPLETE_TOPICS: LessonTopic[] = [
  ...CHEM_SS3_T1A_TOPICS,
  ...CHEM_SS3_T1B_TOPICS,
  ...CHEM_SS3_T2A_TOPICS,
  ...CHEM_SS3_T2B_TOPICS,
  ...CHEM_SS3_T3A_TOPICS,
  ...CHEM_SS3_T3B_TOPICS,
];

const SS1_PHYSICS_COMPLETE_TOPICS: LessonTopic[] = [
  ...PHY_SS1_T1A_TOPICS,
  ...PHY_SS1_T1B_TOPICS,
  ...PHY_SS1_T2A_TOPICS,
  ...PHY_SS1_T2B_TOPICS,
  ...PHY_SS1_T3A_TOPICS,
  ...PHY_SS1_T3B_TOPICS,
];

const SS2_PHYSICS_COMPLETE_TOPICS: LessonTopic[] = [
  ...PHY_SS2_T1A_TOPICS,
  ...PHY_SS2_T1B_TOPICS,
  ...PHY_SS2_T2A_TOPICS,
  ...PHY_SS2_T2B_TOPICS,
  ...PHY_SS2_T3A_TOPICS,
  ...PHY_SS2_T3B_TOPICS,
];

const SS3_PHYSICS_COMPLETE_TOPICS: LessonTopic[] = [
  ...PHY_SS3_T1A_TOPICS,
  ...PHY_SS3_T1B_TOPICS,
  ...PHY_SS3_T2A_TOPICS,
  ...PHY_SS3_T2B_TOPICS,
  ...PHY_SS3_T3A_TOPICS,
  ...PHY_SS3_T3B_TOPICS,
];

const SS1_ENGLISH_COMPLETE_TOPICS: LessonTopic[] = [
  ...ENG_SS1_T1A_TOPICS,
  ...ENG_SS1_T1B_TOPICS,
  ...ENG_SS1_T2A_TOPICS,
  ...ENG_SS1_T2B_TOPICS,
  ...ENG_SS1_T3A_TOPICS,
  ...ENG_SS1_T3B_TOPICS,
];

const SS2_ENGLISH_COMPLETE_TOPICS: LessonTopic[] = [
  ...ENG_SS2_T1A_TOPICS,
  ...ENG_SS2_T1B_TOPICS,
  ...ENG_SS2_T2A_TOPICS,
  ...ENG_SS2_T2B_TOPICS,
  ...ENG_SS2_T3A_TOPICS,
  ...ENG_SS2_T3B_TOPICS,
];

const SS3_ENGLISH_COMPLETE_TOPICS: LessonTopic[] = [
  ...ENG_SS3_T1A_TOPICS,
  ...ENG_SS3_T1B_TOPICS,
  ...ENG_SS3_T2A_TOPICS,
  ...ENG_SS3_T2B_TOPICS,
  ...ENG_SS3_T3A_TOPICS,
  ...ENG_SS3_T3B_TOPICS,
];

const SS1_MATH_COMPLETE_TOPICS: LessonTopic[] = [
  ...MATH_SS1_T1A_TOPICS,
  ...MATH_SS1_T1B_TOPICS,
  ...MATH_SS1_T2A_TOPICS,
  ...MATH_SS1_T2B_TOPICS,
  ...MATH_SS1_T3A_TOPICS,
  ...MATH_SS1_T3B_TOPICS,
];

const SS2_MATH_COMPLETE_TOPICS: LessonTopic[] = [
  ...MATH_SS2_T1A_TOPICS,
  ...MATH_SS2_T1B_TOPICS,
  ...MATH_SS2_T2A_TOPICS,
  ...MATH_SS2_T2B_TOPICS,
  ...MATH_SS2_T3A_TOPICS,
  ...MATH_SS2_T3B_TOPICS,
];

const SS3_MATH_COMPLETE_TOPICS: LessonTopic[] = [
  ...MATH_SS3_T1A_TOPICS,
  ...MATH_SS3_T1B_TOPICS,
  ...MATH_SS3_T2A_TOPICS,
  ...MATH_SS3_T2B_TOPICS,
  ...MATH_SS3_T3A_TOPICS,
  ...MATH_SS3_T3B_TOPICS,
];

const EXISTING_CORE_TOPICS: LessonTopic[] = [
  ...SS_MATH_TOPICS.filter(
    (t) =>
      !(
        (t.classLevel === 'SS1' || t.classLevel === 'SS2' || t.classLevel === 'SS3') &&
        t.subject === 'mathematics'
      )
  ),
  ...SS1_MATH_COMPLETE_TOPICS,
  ...SS2_MATH_COMPLETE_TOPICS,
  ...SS3_MATH_COMPLETE_TOPICS,
  ...SS_PHYSICS_TOPICS.filter(
    (t) =>
      !(
        (t.classLevel === 'SS1' || t.classLevel === 'SS2' || t.classLevel === 'SS3') &&
        t.subject === 'physics'
      )
  ),
  ...SS1_PHYSICS_COMPLETE_TOPICS,
  ...SS2_PHYSICS_COMPLETE_TOPICS,
  ...SS3_PHYSICS_COMPLETE_TOPICS,
  ...SS_CHEMISTRY_TOPICS.filter(
    (t) =>
      !(
        (t.classLevel === 'SS1' || t.classLevel === 'SS2' || t.classLevel === 'SS3') &&
        t.subject === 'chemistry'
      )
  ),
  ...SS1_CHEMISTRY_COMPLETE_TOPICS,
  ...SS2_CHEMISTRY_COMPLETE_TOPICS,
  ...SS3_CHEMISTRY_COMPLETE_TOPICS,
  ...SS_BIOLOGY_TOPICS.filter(
    (t) =>
      !(
        (t.classLevel === 'SS1' || t.classLevel === 'SS2' || t.classLevel === 'SS3') &&
        t.subject === 'biology'
      )
  ),
  ...SS1_BIOLOGY_COMPLETE_TOPICS,
  ...SS2_BIOLOGY_COMPLETE_TOPICS,
  ...SS3_BIOLOGY_COMPLETE_TOPICS,
  ...ENGLISH_BASIC_AND_JSS_TOPICS.filter(
    (t) =>
      !(
        (t.classLevel === 'SS1' || t.classLevel === 'SS2' || t.classLevel === 'SS3') &&
        t.subject === 'english'
      )
  ),
  ...SS1_ENGLISH_COMPLETE_TOPICS,
  ...SS2_ENGLISH_COMPLETE_TOPICS,
  ...SS3_ENGLISH_COMPLETE_TOPICS,
  ...BS_SS1_T1_TOPICS,
  ...BS_SS1_T2_TOPICS,
  ...BS_SS1_T3_TOPICS,
  ...BS_SS2_T1_TOPICS,
  ...BS_SS2_T2_TOPICS,
  ...BS_SS2_T3_TOPICS,
  ...BS_SS3_T1_TOPICS,
  ...BS_SS3_T2_TOPICS,
  ...BS_SS3_T3_TOPICS,
  ...MATH_JSS1_T1_TOPICS,
  ...MATH_JSS1_T2_TOPICS,
  ...MATH_JSS1_T3_TOPICS,
  ...ENG_JSS1_T1_TOPICS,
  ...ENG_JSS1_T2_TOPICS,
  ...ENG_JSS1_T3_TOPICS,
  ...BIO_JSS1_T1_TOPICS,
  ...BIO_JSS1_T2_TOPICS,
  ...BIO_JSS1_T3_TOPICS,
  ...CHEM_JSS1_T1_TOPICS,
  ...CHEM_JSS1_T2_TOPICS,
  ...CHEM_JSS1_T3_TOPICS,
  ...PHY_JSS1_T1_TOPICS,
  ...PHY_JSS1_T2_TOPICS,
  ...PHY_JSS1_T3_TOPICS,
  ...BS_JSS1_T1_TOPICS,
  ...BS_JSS1_T2_TOPICS,
  ...BS_JSS1_T3_TOPICS,
  ...MATH_JSS2_T1_TOPICS,
  ...MATH_JSS2_T2_TOPICS,
  ...MATH_JSS2_T3_TOPICS,
  ...ENG_JSS2_T1_TOPICS,
  ...ENG_JSS2_T2_TOPICS,
  ...ENG_JSS2_T3_TOPICS,
  ...BIO_JSS2_T1_TOPICS,
  ...BIO_JSS2_T2_TOPICS,
  ...BIO_JSS2_T3_TOPICS,
  ...CHEM_JSS2_T1_TOPICS,
  ...CHEM_JSS2_T2_TOPICS,
  ...CHEM_JSS2_T3_TOPICS,
  ...PHY_JSS2_T1_TOPICS,
  ...PHY_JSS2_T2_TOPICS,
  ...PHY_JSS2_T3_TOPICS,
  ...BS_JSS2_T1_TOPICS,
  ...BS_JSS2_T2_TOPICS,
  ...BS_JSS2_T3_TOPICS,
  ...MATH_JSS3_T1_TOPICS,
  ...MATH_JSS3_T2_TOPICS,
  ...MATH_JSS3_T3_TOPICS,
  ...ENG_JSS3_T1_TOPICS,
  ...ENG_JSS3_T2_TOPICS,
  ...ENG_JSS3_T3_TOPICS,
  ...BIO_JSS3_T1_TOPICS,
  ...BIO_JSS3_T2_TOPICS,
  ...BIO_JSS3_T3_TOPICS,
  ...CHEM_JSS3_T1_TOPICS,
  ...CHEM_JSS3_T2_TOPICS,
  ...CHEM_JSS3_T3_TOPICS,
  ...PHY_JSS3_T1_TOPICS,
  ...PHY_JSS3_T2_TOPICS,
  ...PHY_JSS3_T3_TOPICS,
  ...BS_JSS3_T1_TOPICS,
  ...BS_JSS3_T2_TOPICS,
  ...BS_JSS3_T3_TOPICS,
];

const CORE_CLASSES: ClassLevel[] = ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'];
const CORE_SUBJECTS: SubjectId[] = [
  'mathematics',
  'english',
  'biology',
  'chemistry',
  'physics',
  'basic-science',
];
const TERMS: Term[] = ['First Term', 'Second Term', 'Third Term'];

function buildExpandedCoreTopics(): LessonTopic[] {
  const result: LessonTopic[] = [...EXISTING_CORE_TOPICS];

  for (const cls of CORE_CLASSES) {
    for (const subj of CORE_SUBJECTS) {
      const bank = CORE_SYLLABUS_BANK[`${cls}:${subj}`];
      const subjectName = getSubjectMeta(subj).name;

      TERMS.forEach((term, tIdx) => {
        const existingInTerm = EXISTING_CORE_TOPICS.filter(
          (item) => item.classLevel === cls && item.subject === subj && item.term === term
        );
        const existingTitles = new Set(existingInTerm.map((x) => x.title.toLowerCase()));
        let count = existingInTerm.length;
        let nextOrder =
          existingInTerm.reduce((max, item) => Math.max(max, item.order), 0) + 1;

        const candidates = bank?.[tIdx] ?? [];
        for (let i = 0; i < candidates.length && count < 8; i++) {
          const spec = candidates[i];
          if (existingTitles.has(spec.title.toLowerCase())) continue;
          const id = `${cls.toLowerCase()}-${subj}-t${tIdx + 1}-s${i + 1}`;
          result.push(
            buildCoreSyllabusTopic(id, cls, subj, subjectName, term, nextOrder++, spec)
          );
          existingTitles.add(spec.title.toLowerCase());
          count++;
        }
      });
    }
  }

  return result.map(enrichCoreTopic);
}

export const ALL_TOPICS: LessonTopic[] = buildExpandedCoreTopics();

export function getTopicById(id: string): LessonTopic | undefined {
  return ALL_TOPICS.find((t) => t.id === id);
}

export function getTopicsFor(classLevel: ClassLevel, subject: SubjectId): LessonTopic[] {
  const exact = ALL_TOPICS.filter((t) => t.classLevel === classLevel && t.subject === subject);
  if (exact.length > 0) {
    return exact.sort((a, b) => a.order - b.order);
  }
  return [];
}

export function groupTopicsByTerm(topics: LessonTopic[]): Array<{term: Term; items: LessonTopic[]}> {
  const terms: Term[] = ['First Term', 'Second Term', 'Third Term'];
  return terms
    .map((term) => ({
      term,
      items: topics.filter((t) => t.term === term),
    }))
    .filter((group) => group.items.length > 0);
}

export function searchTopics(
  query: string,
  classFilter?: ClassLevel | 'ALL',
  subjectFilter?: SubjectId | 'ALL'
): LessonTopic[] {
  const q = query.trim().toLowerCase();
  return ALL_TOPICS.filter((t) => {
    if (classFilter && classFilter !== 'ALL' && t.classLevel !== classFilter) {
      return false;
    }
    if (subjectFilter && subjectFilter !== 'ALL' && t.subject !== subjectFilter) {
      return false;
    }
    if (!q) {
      return true;
    }
    const haystack = [
      t.title,
      t.summary,
      t.classLevel,
      t.term,
      t.subject,
      ...t.definitions.map((d) => `${d.term} ${d.meaning}`),
      ...t.formulas.map((f) => `${f.label} ${f.expression}`),
      ...t.notes,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}

export function getTotalTopicsCount(classLevel: ClassLevel): number {
  return ALL_TOPICS.filter((t) => t.classLevel === classLevel).length;
}
