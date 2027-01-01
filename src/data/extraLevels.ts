import type {ExtraSubjectMeta, ExtraSubjectTopic, LearningLevelId, Term} from '../types';
import {NIGERIAN_CORE_TOPICS} from './nigerianTextbooksCore';
import {NIGERIAN_SSS_TOPICS} from './nigerianTextbooksSSS';
import {NIGERIAN_TRADE_TOPICS} from './nigerianTextbooksTrades';
import {getCatalogSubjectById, getCatalogSubjectsForLevel} from './subjectCatalog';
import {CRS_EXTRA_CHAPTERS} from './syllabus/crsExpanded';
import {EXTRA_SYLLABUS_BANK_A} from './syllabus/extraSyllabusBankA';
import {EXTRA_SYLLABUS_BANK_B} from './syllabus/extraSyllabusBankB';
import {buildExtraSyllabusTopic} from './syllabus/topicBuilder';
import {AGRIC_TEXTBOOK_TOPICS} from './textbooks/agric';
import {AGRIC_TERM1_PART2_TOPICS} from './textbooks/agricTerm1Part2';
import {AGRIC_TERM2A_TOPICS} from './textbooks/agricTerm2A';
import {AGRIC_TERM2B_TOPICS} from './textbooks/agricTerm2B';
import {AGRIC_TERM3A_TOPICS} from './textbooks/agricTerm3A';
import {AGRIC_TERM3B_TOPICS} from './textbooks/agricTerm3B';
import {CIVIC_SOCIAL_TEXTBOOK_TOPICS} from './textbooks/civicSocial';
import {CRS_TEXTBOOK_TOPICS} from './textbooks/crs';
import {enrichExtraTopic} from './textbooks/enricher';
import {HIS_T1_TOPICS} from './textbooks/hisT1';
import {HIS_T2_TOPICS} from './textbooks/hisT2';
import {HIS_T3_TOPICS} from './textbooks/hisT3';
import {IRS_T1_TOPICS} from './textbooks/irsT1';
import {IRS_T2_TOPICS} from './textbooks/irsT2';
import {IRS_T3_TOPICS} from './textbooks/irsT3';
import {YORUBA_T1_TOPICS} from './textbooks/yorubaT1';
import {YORUBA_T2_TOPICS} from './textbooks/yorubaT2';
import {YORUBA_T3_TOPICS} from './textbooks/yorubaT3';
import {IGBO_T1_TOPICS} from './textbooks/igboT1';
import {IGBO_T2_TOPICS} from './textbooks/igboT2';
import {IGBO_T3_TOPICS} from './textbooks/igboT3';
import {HAUSA_T1_TOPICS} from './textbooks/hausaT1';
import {HAUSA_T2_TOPICS} from './textbooks/hausaT2';
import {HAUSA_T3_TOPICS} from './textbooks/hausaT3';
import {FRENCH_T1_TOPICS} from './textbooks/frenchT1';
import {FRENCH_T2_TOPICS} from './textbooks/frenchT2';
import {FRENCH_T3_TOPICS} from './textbooks/frenchT3';
import {GOV_SSS_T1_TOPICS} from './textbooks/govSSST1';
import {GOV_SSS_T2_TOPICS} from './textbooks/govSSST2';
import {GOV_SSS_T3_TOPICS} from './textbooks/govSSST3';
import {ECO_SSS_T1_TOPICS} from './textbooks/ecoSSST1';
import {ECO_SSS_T2_TOPICS} from './textbooks/ecoSSST2';
import {ECO_SSS_T3_TOPICS} from './textbooks/ecoSSST3';
import {LIT_SSS_T1_TOPICS} from './textbooks/litSSST1';
import {LIT_SSS_T2_TOPICS} from './textbooks/litSSST2';
import {LIT_SSS_T3_TOPICS} from './textbooks/litSSST3';
import {COM_SSS_T1_TOPICS} from './textbooks/comSSST1';
import {COM_SSS_T2_TOPICS} from './textbooks/comSSST2';
import {COM_SSS_T3_TOPICS} from './textbooks/comSSST3';
import {ACC_SSS_T1_TOPICS} from './textbooks/accSSST1';
import {ACC_SSS_T2_TOPICS} from './textbooks/accSSST2';
import {ACC_SSS_T3_TOPICS} from './textbooks/accSSST3';
import {GEO_SSS_T1_TOPICS} from './textbooks/geoSSST1';
import {GEO_SSS_T2_TOPICS} from './textbooks/geoSSST2';
import {GEO_SSS_T3_TOPICS} from './textbooks/geoSSST3';
import {FM_SSS_T1_TOPICS} from './textbooks/fmSSST1';
import {FM_SSS_T2_TOPICS} from './textbooks/fmSSST2';
import {FM_SSS_T3_TOPICS} from './textbooks/fmSSST3';
import {CIVIC_T1_TOPICS} from './textbooks/civicT1';
import {CIVIC_T2_TOPICS} from './textbooks/civicT2';
import {CIVIC_T3_TOPICS} from './textbooks/civicT3';
import {ICT_T1_TOPICS} from './textbooks/ictT1';
import {ICT_T2_TOPICS} from './textbooks/ictT2';
import {ICT_T3_TOPICS} from './textbooks/ictT3';
import {TD_T1_TOPICS} from './textbooks/tdT1';
import {TD_T2_TOPICS} from './textbooks/tdT2';
import {TD_T3_TOPICS} from './textbooks/tdT3';
import {FOOD_NUT_T1_TOPICS} from './textbooks/foodNutT1';
import {FOOD_NUT_T2_TOPICS} from './textbooks/foodNutT2';
import {FOOD_NUT_T3_TOPICS} from './textbooks/foodNutT3';
import {ANIMAL_HUSB_T1_TOPICS} from './textbooks/animalHusbT1';
import {ANIMAL_HUSB_T2_TOPICS} from './textbooks/animalHusbT2';
import {ANIMAL_HUSB_T3_TOPICS} from './textbooks/animalHusbT3';
import {DATA_PROC_T1_TOPICS} from './textbooks/dataProcT1';
import {DATA_PROC_T2_TOPICS} from './textbooks/dataProcT2';
import {DATA_PROC_T3_TOPICS} from './textbooks/dataProcT3';
import {MARKETING_T1_TOPICS} from './textbooks/marketingT1';
import {MARKETING_T2_TOPICS} from './textbooks/marketingT2';
import {MARKETING_T3_TOPICS} from './textbooks/marketingT3';
import {INSURANCE_T1_TOPICS} from './textbooks/insuranceT1';
import {INSURANCE_T2_TOPICS} from './textbooks/insuranceT2';
import {INSURANCE_T3_TOPICS} from './textbooks/insuranceT3';
import {TOURISM_T1_TOPICS} from './textbooks/tourismT1';
import {TOURISM_T2_TOPICS} from './textbooks/tourismT2';
import {TOURISM_T3_TOPICS} from './textbooks/tourismT3';
import {MUSIC_T1_TOPICS} from './textbooks/musicT1';
import {MUSIC_T2_TOPICS} from './textbooks/musicT2';
import {MUSIC_T3_TOPICS} from './textbooks/musicT3';
import {VISUAL_ARTS_T1_TOPICS} from './textbooks/visualArtsT1';
import {VISUAL_ARTS_T2_TOPICS} from './textbooks/visualArtsT2';
import {VISUAL_ARTS_T3_TOPICS} from './textbooks/visualArtsT3';
import {ARABIC_T1_TOPICS} from './textbooks/arabicT1';
import {ARABIC_T2_TOPICS} from './textbooks/arabicT2';
import {ARABIC_T3_TOPICS} from './textbooks/arabicT3';
import {HOME_MGMT_T1_TOPICS} from './textbooks/homeMgmtT1';
import {HOME_MGMT_T2_TOPICS} from './textbooks/homeMgmtT2';
import {HOME_MGMT_T3_TOPICS} from './textbooks/homeMgmtT3';
import {CLOTHING_T1_TOPICS} from './textbooks/clothingT1';
import {CLOTHING_T2_TOPICS} from './textbooks/clothingT2';
import {CLOTHING_T3_TOPICS} from './textbooks/clothingT3';
import {HEALTH_ED_T1_TOPICS} from './textbooks/healthEdT1';
import {HEALTH_ED_T2_TOPICS} from './textbooks/healthEdT2';
import {HEALTH_ED_T3_TOPICS} from './textbooks/healthEdT3';
import {PHYS_ED_T1_TOPICS} from './textbooks/physEdT1';
import {PHYS_ED_T2_TOPICS} from './textbooks/physEdT2';
import {PHYS_ED_T3_TOPICS} from './textbooks/physEdT3';
import {BOOK_KEEPING_T1_TOPICS} from './textbooks/bookKeepingT1';
import {BOOK_KEEPING_T2_TOPICS} from './textbooks/bookKeepingT2';
import {BOOK_KEEPING_T3_TOPICS} from './textbooks/bookKeepingT3';
import {OFFICE_PRAC_T1_TOPICS} from './textbooks/officePracT1';
import {OFFICE_PRAC_T2_TOPICS} from './textbooks/officePracT2';
import {OFFICE_PRAC_T3_TOPICS} from './textbooks/officePracT3';
import {STORE_MGMT_T1_TOPICS} from './textbooks/storeMgmtT1';
import {STORE_MGMT_T2_TOPICS} from './textbooks/storeMgmtT2';
import {STORE_MGMT_T3_TOPICS} from './textbooks/storeMgmtT3';
import {FISHERIES_T1_TOPICS} from './textbooks/fisheriesT1';
import {FISHERIES_T2_TOPICS} from './textbooks/fisheriesT2';
import {FISHERIES_T3_TOPICS} from './textbooks/fisheriesT3';
import {AUTO_MECH_T1_TOPICS} from './textbooks/autoMechT1';
import {AUTO_MECH_T2_TOPICS} from './textbooks/autoMechT2';
import {AUTO_MECH_T3_TOPICS} from './textbooks/autoMechT3';
import {BASIC_ELEC_T1_TOPICS} from './textbooks/basicElecT1';
import {BASIC_ELEC_T2_TOPICS} from './textbooks/basicElecT2';
import {BASIC_ELEC_T3_TOPICS} from './textbooks/basicElecT3';
import {ELECTRICAL_T1_TOPICS} from './textbooks/electricalT1';
import {ELECTRICAL_T2_TOPICS} from './textbooks/electricalT2';
import {ELECTRICAL_T3_TOPICS} from './textbooks/electricalT3';
import {CATERING_T1_TOPICS} from './textbooks/cateringT1';
import {CATERING_T2_TOPICS} from './textbooks/cateringT2';
import {CATERING_T3_TOPICS} from './textbooks/cateringT3';
import {PHOTOGRAPHY_T1_TOPICS} from './textbooks/photographyT1';
import {PHOTOGRAPHY_T2_TOPICS} from './textbooks/photographyT2';
import {PHOTOGRAPHY_T3_TOPICS} from './textbooks/photographyT3';
import {DYEING_T1_TOPICS} from './textbooks/dyeingT1';
import {DYEING_T2_TOPICS} from './textbooks/dyeingT2';
import {DYEING_T3_TOPICS} from './textbooks/dyeingT3';
import {WOODWORK_T1_TOPICS} from './textbooks/woodworkT1';
import {WOODWORK_T2_TOPICS} from './textbooks/woodworkT2';
import {WOODWORK_T3_TOPICS} from './textbooks/woodworkT3';
import {METALWORK_T1_TOPICS} from './textbooks/metalworkT1';
import {METALWORK_T2_TOPICS} from './textbooks/metalworkT2';
import {METALWORK_T3_TOPICS} from './textbooks/metalworkT3';
import {BUILDING_T1_TOPICS} from './textbooks/buildingT1';
import {BUILDING_T2_TOPICS} from './textbooks/buildingT2';
import {BUILDING_T3_TOPICS} from './textbooks/buildingT3';
import {PAINTING_T1_TOPICS} from './textbooks/paintingT1';
import {PAINTING_T2_TOPICS} from './textbooks/paintingT2';
import {PAINTING_T3_TOPICS} from './textbooks/paintingT3';
import {WELDING_T1_TOPICS} from './textbooks/weldingT1';
import {WELDING_T2_TOPICS} from './textbooks/weldingT2';
import {WELDING_T3_TOPICS} from './textbooks/weldingT3';
import {PRINTING_T1_TOPICS} from './textbooks/printingT1';
import {PRINTING_T2_TOPICS} from './textbooks/printingT2';
import {PRINTING_T3_TOPICS} from './textbooks/printingT3';
import {CARPENTRY_T1_TOPICS} from './textbooks/carpentryT1';
import {CARPENTRY_T2_TOPICS} from './textbooks/carpentryT2';
import {CARPENTRY_T3_TOPICS} from './textbooks/carpentryT3';
import {RADIO_TV_T1_TOPICS} from './textbooks/radioTvT1';
import {RADIO_TV_T2_TOPICS} from './textbooks/radioTvT2';
import {RADIO_TV_T3_TOPICS} from './textbooks/radioTvT3';
import {BASIC_TECH_T1_TOPICS} from './textbooks/basicTechT1';
import {BASIC_TECH_T2_TOPICS} from './textbooks/basicTechT2';
import {BASIC_TECH_T3_TOPICS} from './textbooks/basicTechT3';
import {SOCIAL_STUDIES_T1_TOPICS} from './textbooks/socialStudiesT1';
import {SOCIAL_STUDIES_T2_TOPICS} from './textbooks/socialStudiesT2';
import {SOCIAL_STUDIES_T3_TOPICS} from './textbooks/socialStudiesT3';
import {HOME_EC_T1_TOPICS} from './textbooks/homeEcT1';
import {HOME_EC_T2_TOPICS} from './textbooks/homeEcT2';
import {HOME_EC_T3_TOPICS} from './textbooks/homeEcT3';
import {BUSINESS_T1_TOPICS} from './textbooks/businessT1';
import {BUSINESS_T2_TOPICS} from './textbooks/businessT2';
import {BUSINESS_T3_TOPICS} from './textbooks/businessT3';
import {CCA_T1_TOPICS} from './textbooks/ccaT1';
import {CCA_T2_TOPICS} from './textbooks/ccaT2';
import {CCA_T3_TOPICS} from './textbooks/ccaT3';
import {PHE_T1_TOPICS} from './textbooks/pheT1';
import {PHE_T2_TOPICS} from './textbooks/pheT2';
import {PHE_T3_TOPICS} from './textbooks/pheT3';
import {SECURITY_T1_TOPICS} from './textbooks/securityT1';
import {SECURITY_T2_TOPICS} from './textbooks/securityT2';
import {SECURITY_T3_TOPICS} from './textbooks/securityT3';

export const EXTRA_SUBJECTS: ExtraSubjectMeta[] = [];

export const EXTRA_TOPICS: ExtraSubjectTopic[] = [];

function inferTerm(topic: ExtraSubjectTopic): Term | undefined {
  if (topic.term) return topic.term;
  const lower = topic.title.toLowerCase();
  if (lower.startsWith('first term')) return 'First Term';
  if (lower.startsWith('second term')) return 'Second Term';
  if (lower.startsWith('third term')) return 'Third Term';
  return undefined;
}

const HANDWRITTEN_TEXTBOOK_TOPICS: ExtraSubjectTopic[] = [
  ...CRS_TEXTBOOK_TOPICS,
  ...CRS_EXTRA_CHAPTERS,
  ...HIS_T1_TOPICS,
  ...HIS_T2_TOPICS,
  ...HIS_T3_TOPICS,
  ...IRS_T1_TOPICS,
  ...IRS_T2_TOPICS,
  ...IRS_T3_TOPICS,
  ...YORUBA_T1_TOPICS,
  ...YORUBA_T2_TOPICS,
  ...YORUBA_T3_TOPICS,
  ...IGBO_T1_TOPICS,
  ...IGBO_T2_TOPICS,
  ...IGBO_T3_TOPICS,
  ...HAUSA_T1_TOPICS,
  ...HAUSA_T2_TOPICS,
  ...HAUSA_T3_TOPICS,
  ...FRENCH_T1_TOPICS,
  ...FRENCH_T2_TOPICS,
  ...FRENCH_T3_TOPICS,
  ...CIVIC_SOCIAL_TEXTBOOK_TOPICS.filter(
    (t) => t.subjectId !== 'ng-civic' && t.subjectId !== 'ng-history' && t.subjectId !== 'ng-social-studies'
  ),
  ...AGRIC_TEXTBOOK_TOPICS,
  ...AGRIC_TERM1_PART2_TOPICS,
  ...AGRIC_TERM2A_TOPICS,
  ...AGRIC_TERM2B_TOPICS,
  ...AGRIC_TERM3A_TOPICS,
  ...AGRIC_TERM3B_TOPICS,
  ...GOV_SSS_T1_TOPICS,
  ...GOV_SSS_T2_TOPICS,
  ...GOV_SSS_T3_TOPICS,
  ...ECO_SSS_T1_TOPICS,
  ...ECO_SSS_T2_TOPICS,
  ...ECO_SSS_T3_TOPICS,
  ...LIT_SSS_T1_TOPICS,
  ...LIT_SSS_T2_TOPICS,
  ...LIT_SSS_T3_TOPICS,
  ...COM_SSS_T1_TOPICS,
  ...COM_SSS_T2_TOPICS,
  ...COM_SSS_T3_TOPICS,
  ...ACC_SSS_T1_TOPICS,
  ...ACC_SSS_T2_TOPICS,
  ...ACC_SSS_T3_TOPICS,
  ...GEO_SSS_T1_TOPICS,
  ...GEO_SSS_T2_TOPICS,
  ...GEO_SSS_T3_TOPICS,
  ...FM_SSS_T1_TOPICS,
  ...FM_SSS_T2_TOPICS,
  ...FM_SSS_T3_TOPICS,
  ...CIVIC_T1_TOPICS,
  ...CIVIC_T2_TOPICS,
  ...CIVIC_T3_TOPICS,
  ...ICT_T1_TOPICS,
  ...ICT_T2_TOPICS,
  ...ICT_T3_TOPICS,
  ...TD_T1_TOPICS,
  ...TD_T2_TOPICS,
  ...TD_T3_TOPICS,
  ...FOOD_NUT_T1_TOPICS,
  ...FOOD_NUT_T2_TOPICS,
  ...FOOD_NUT_T3_TOPICS,
  ...ANIMAL_HUSB_T1_TOPICS,
  ...ANIMAL_HUSB_T2_TOPICS,
  ...ANIMAL_HUSB_T3_TOPICS,
  ...DATA_PROC_T1_TOPICS,
  ...DATA_PROC_T2_TOPICS,
  ...DATA_PROC_T3_TOPICS,
  ...MARKETING_T1_TOPICS,
  ...MARKETING_T2_TOPICS,
  ...MARKETING_T3_TOPICS,
  ...INSURANCE_T1_TOPICS,
  ...INSURANCE_T2_TOPICS,
  ...INSURANCE_T3_TOPICS,
  ...TOURISM_T1_TOPICS,
  ...TOURISM_T2_TOPICS,
  ...TOURISM_T3_TOPICS,
  ...MUSIC_T1_TOPICS,
  ...MUSIC_T2_TOPICS,
  ...MUSIC_T3_TOPICS,
  ...VISUAL_ARTS_T1_TOPICS,
  ...VISUAL_ARTS_T2_TOPICS,
  ...VISUAL_ARTS_T3_TOPICS,
  ...ARABIC_T1_TOPICS,
  ...ARABIC_T2_TOPICS,
  ...ARABIC_T3_TOPICS,
  ...HOME_MGMT_T1_TOPICS,
  ...HOME_MGMT_T2_TOPICS,
  ...HOME_MGMT_T3_TOPICS,
  ...CLOTHING_T1_TOPICS,
  ...CLOTHING_T2_TOPICS,
  ...CLOTHING_T3_TOPICS,
  ...HEALTH_ED_T1_TOPICS,
  ...HEALTH_ED_T2_TOPICS,
  ...HEALTH_ED_T3_TOPICS,
  ...PHYS_ED_T1_TOPICS,
  ...PHYS_ED_T2_TOPICS,
  ...PHYS_ED_T3_TOPICS,
  ...BOOK_KEEPING_T1_TOPICS,
  ...BOOK_KEEPING_T2_TOPICS,
  ...BOOK_KEEPING_T3_TOPICS,
  ...OFFICE_PRAC_T1_TOPICS,
  ...OFFICE_PRAC_T2_TOPICS,
  ...OFFICE_PRAC_T3_TOPICS,
  ...STORE_MGMT_T1_TOPICS,
  ...STORE_MGMT_T2_TOPICS,
  ...STORE_MGMT_T3_TOPICS,
  ...FISHERIES_T1_TOPICS,
  ...FISHERIES_T2_TOPICS,
  ...FISHERIES_T3_TOPICS,
  ...AUTO_MECH_T1_TOPICS,
  ...AUTO_MECH_T2_TOPICS,
  ...AUTO_MECH_T3_TOPICS,
  ...BASIC_ELEC_T1_TOPICS,
  ...BASIC_ELEC_T2_TOPICS,
  ...BASIC_ELEC_T3_TOPICS,
  ...ELECTRICAL_T1_TOPICS,
  ...ELECTRICAL_T2_TOPICS,
  ...ELECTRICAL_T3_TOPICS,
  ...CATERING_T1_TOPICS,
  ...CATERING_T2_TOPICS,
  ...CATERING_T3_TOPICS,
  ...PHOTOGRAPHY_T1_TOPICS,
  ...PHOTOGRAPHY_T2_TOPICS,
  ...PHOTOGRAPHY_T3_TOPICS,
  ...DYEING_T1_TOPICS,
  ...DYEING_T2_TOPICS,
  ...DYEING_T3_TOPICS,
  ...WOODWORK_T1_TOPICS,
  ...WOODWORK_T2_TOPICS,
  ...WOODWORK_T3_TOPICS,
  ...METALWORK_T1_TOPICS,
  ...METALWORK_T2_TOPICS,
  ...METALWORK_T3_TOPICS,
  ...BUILDING_T1_TOPICS,
  ...BUILDING_T2_TOPICS,
  ...BUILDING_T3_TOPICS,
  ...PAINTING_T1_TOPICS,
  ...PAINTING_T2_TOPICS,
  ...PAINTING_T3_TOPICS,
  ...WELDING_T1_TOPICS,
  ...WELDING_T2_TOPICS,
  ...WELDING_T3_TOPICS,
  ...PRINTING_T1_TOPICS,
  ...PRINTING_T2_TOPICS,
  ...PRINTING_T3_TOPICS,
  ...CARPENTRY_T1_TOPICS,
  ...CARPENTRY_T2_TOPICS,
  ...CARPENTRY_T3_TOPICS,
  ...RADIO_TV_T1_TOPICS,
  ...RADIO_TV_T2_TOPICS,
  ...RADIO_TV_T3_TOPICS,
  ...BASIC_TECH_T1_TOPICS,
  ...BASIC_TECH_T2_TOPICS,
  ...BASIC_TECH_T3_TOPICS,
  ...SOCIAL_STUDIES_T1_TOPICS,
  ...SOCIAL_STUDIES_T2_TOPICS,
  ...SOCIAL_STUDIES_T3_TOPICS,
  ...HOME_EC_T1_TOPICS,
  ...HOME_EC_T2_TOPICS,
  ...HOME_EC_T3_TOPICS,
  ...BUSINESS_T1_TOPICS,
  ...BUSINESS_T2_TOPICS,
  ...BUSINESS_T3_TOPICS,
  ...CCA_T1_TOPICS,
  ...CCA_T2_TOPICS,
  ...CCA_T3_TOPICS,
  ...PHE_T1_TOPICS,
  ...PHE_T2_TOPICS,
  ...PHE_T3_TOPICS,
  ...SECURITY_T1_TOPICS,
  ...SECURITY_T2_TOPICS,
  ...SECURITY_T3_TOPICS,
];

const OVERRIDE_IDS = new Set([
  ...HANDWRITTEN_TEXTBOOK_TOPICS.map((t) => t.id),
]);
// Fully replace combined-term stubs with expanded standalone chapters
const FULL_REPLACE_SUBJECTS = new Set([
  'ng-crs',
  'ng-irs',
  'ng-history',
  'ng-yoruba',
  'ng-igbo',
  'ng-hausa',
  'ng-french',
  'ng-civic',
  'ng-social-studies',
  'ng-agric',
  'ng-ict',
  'sss-government',
  'sss-economics',
  'sss-literature',
  'sss-commerce',
  'sss-accounting',
  'sss-geography',
  'sss-further-maths',
  'sss-td',
  'sss-food-nut',
  'sss-animal-husb',
  'sss-data-proc',
  'sss-marketing',
  'sss-insurance',
  'sss-tourism',
  'sss-music',
  'sss-visual-arts',
  'sss-arabic',
  'sss-home-mgmt',
  'sss-clothing',
  'sss-health-ed',
  'sss-phys-ed',
  'sss-book-keeping',
  'sss-office-prac',
  'sss-store-mgmt',
  'sss-fisheries',
  'sss-auto-mech',
  'sss-basic-elec',
  'sss-electrical',
  'sss-catering',
  'sss-photography',
  'sss-dyeing',
  'sss-woodwork',
  'sss-metalwork',
  'sss-building',
  'sss-painting',
  'sss-welding',
  'sss-printing',
  'sss-carpentry',
  'sss-radio-tv',
  'ng-basic-tech',
  'ng-home-ec',
  'ng-business',
  'ng-cca',
  'ng-phe',
  'ng-security',
]);

const BASE_TOPICS: ExtraSubjectTopic[] = [
  ...EXTRA_TOPICS,
  ...NIGERIAN_CORE_TOPICS,
  ...NIGERIAN_SSS_TOPICS,
  ...NIGERIAN_TRADE_TOPICS,
].filter((t) => !OVERRIDE_IDS.has(t.id) && !FULL_REPLACE_SUBJECTS.has(t.subjectId));

const ALL_SYLLABUS_BANKS = {
  ...EXTRA_SYLLABUS_BANK_A,
  ...EXTRA_SYLLABUS_BANK_B,
};

const SYLLABUS_TERMS: Term[] = ['First Term', 'Second Term', 'Third Term'];

function resolveSubjectMeta(subjectId: string): {levelId: LearningLevelId; name: string} {
  const existing = EXTRA_SUBJECTS.find((s) => s.id === subjectId);
  if (existing) return {levelId: existing.levelId, name: existing.name};
  const cat = getCatalogSubjectById(subjectId);
  if (cat) return {levelId: cat.levels[0] ?? 'sss', name: cat.name};
  return {levelId: 'sss', name: subjectId};
}

function buildExpandedExtraTopics(): ExtraSubjectTopic[] {
  const seeded: ExtraSubjectTopic[] = [...HANDWRITTEN_TEXTBOOK_TOPICS, ...BASE_TOPICS].map((t) => ({
    ...t,
    term: inferTerm(t),
  }));

  // Collect every unique subject ID across old extra + full Nigerian catalog
  const allSubjectIds = new Set<string>([
    ...EXTRA_SUBJECTS.map((s) => s.id),
    ...seeded.map((t) => t.subjectId),
    ...Object.keys(ALL_SYLLABUS_BANKS),
  ]);

  const result: ExtraSubjectTopic[] = [...seeded];

  for (const subjectId of allSubjectIds) {
    const subjTopics = result.filter((t) => t.subjectId === subjectId);
    // Assign any untagged legacy topics evenly across terms so First/Second/Third all stay tidy
    subjTopics.forEach((item, idx) => {
      if (!item.term) {
        item.term = SYLLABUS_TERMS[idx % 3];
      }
    });

    const meta = resolveSubjectMeta(subjectId);
    const bank = ALL_SYLLABUS_BANKS[subjectId];
    // For ng-civic & ng-social-studies (which have 3 hand-written base chapters), pull authentic topics cleanly
    const fallbackBank =
      subjectId === 'ng-civic'
        ? [
            [
              {title: 'Meaning & Importance of Civic Education', focus: 'Understand why Nigerian youths study values, rights, and national duties.'},
              {title: 'Discipline, Hard Work & Punctuality', focus: 'Build reliable personal habits at home, school, and future workplaces.'},
              {title: 'Respect for Elders & Authority', focus: 'Show polite conduct toward parents, teachers, and lawful community leaders.'},
              {title: 'Tolerance & Peaceful Coexistence', focus: 'Respect Nigerians of different tribes, cultures, and religions.'},
              {title: 'Self-Control & Avoiding Peer Pressure', focus: 'Stand firmly for good values even when classmates push wrongdoing.'},
              {title: 'Patriotism & Loving Nigeria', focus: 'Express loyalty through honesty, cleanliness, and service to the nation.'},
              {title: 'National Symbols: Flag, Anthem, Coat of Arms', focus: 'Respect Green-White-Green, the Pledge, Eagle, and Silver Y.'},
            ],
            [
              {title: 'The 1999 Nigerian Constitution Overview', focus: 'Know Nigeria’s supreme law protecting rights and guiding leaders.'},
              {title: 'Three Arms of Government & Separation', focus: 'Compare Legislature, Executive, and Judiciary roles simply.'},
              {title: 'Federal, State & Local Government Roles', focus: 'Match roads, schools, health, and refuse services to each tier.'},
              {title: 'Protection of Fundamental Human Rights', focus: 'Learn lawful ways courts and NHRC defend abused citizens.'},
              {title: 'Duties & Tax Obligations of Citizens', focus: 'Connect honest taxes to clean roads, power, and public schools.'},
              {title: 'Traffic Regulations & Road Courtesy', focus: 'Follow traffic signs, seatbelts, pedestrian bridges, and calm driving.'},
              {title: 'Anti-Corruption Bodies (EFCC & ICPC)', focus: 'Reject bribery, embezzlement, and cyber fraud permanently.'},
            ],
            [
              {title: 'Voter Registration & Honest Voting', focus: 'Prepare responsibly to vote at age 18 without selling votes.'},
              {title: 'Role of Media & Press Freedom', focus: 'Spot truthful journalism vs fake news and hate speech online.'},
              {title: 'Youth Empowerment & Skill Acquisition', focus: 'Learn farming, coding, trades, and crafts for self-reliance.'},
              {title: 'Rejecting Cultism in Schools', focus: 'Recognize secret cult traps and report threats safely.'},
              {title: 'Rejecting Examination Malpractice', focus: 'Prepare steadily to earn genuine, respected certificates.'},
              {title: 'Community Service & Volunteering', focus: 'Join sanitation, literacy, and charity projects willingly.'},
              {title: 'Civic Revision & BECE/WAEC Prep', focus: 'Consolidate values, rights, democracy, and national agencies.'},
            ],
          ]
        : subjectId === 'ng-social-studies'
        ? [
            [
              {title: 'Meaning & Objectives of Social Studies', focus: 'Study how humans interact peacefully with society and environment.'},
              {title: 'Physical Environment (Rivers, Climate, Land)', focus: 'Connect Nigerian landforms and weather to daily work.'},
              {title: 'Social Environment & Community Life', focus: 'Learn how neighbours, schools, markets, and clubs cooperate.'},
              {title: 'Friendship, Honesty & Good Company', focus: 'Choose positive peers who lift grades and character.'},
              {title: 'Respect for Parents & Siblings', focus: 'Build harmony, sharing, and peace inside every household.'},
              {title: 'Home Chores & Responsibility', focus: 'Learn practical cleaning, cooking, and time habits early.'},
              {title: 'Personal Cleanliness & Sanitation', focus: 'Prevent diseases through clean water, baths, and toilets.'},
            ],
            [
              {title: 'Major Ethnic Groups in Nigeria', focus: 'Locate and appreciate Hausa, Igbo, Yoruba, Ijaw, Tiv, Edo, Kanuri.'},
              {title: 'Traditional Festivals & Heritage', focus: 'Celebrate New Yam, Durbar, Argungu, Osun-Osogbo, Eyo.'},
              {title: 'Respect for Religious Diversity', focus: 'Promote peace among Christians, Muslims, and traditionalists.'},
              {title: 'Transportation Systems in Nigeria', focus: 'Compare road, rail, air, water, and pipeline uses safely.'},
              {title: 'Communication: Past & Modern', focus: 'Contrast talking drums/town criers with phones and internet.'},
              {title: 'Science & Technology in Society', focus: 'Weigh helpful gadgets and medicines against misuse risks.'},
              {title: 'Saving, Banking & Smart Consumer Habits', focus: 'Budget pocket money wisely and avoid fraud.'},
            ],
            [
              {title: 'Environmental Pollution & Flooding', focus: 'Stop dumping waste in gutters and protect clean rivers.'},
              {title: 'Drug Abuse & Trafficking Risks', focus: 'Stay completely free from illegal drugs and peer traps.'},
              {title: 'Cultism & Gang Violence Prevention', focus: 'Protect your education by saying NO to secret groups.'},
              {title: 'HIV/AIDS Awareness & Empathy', focus: 'Know accurate transmission facts and reject stigma.'},
              {title: 'Peacekeeping & Global Cooperation (ECOWAS)', focus: 'Understand Nigeria’s friendly West African leadership.'},
              {title: 'Human Rights & Child Protection', focus: 'Stop child labour, bullying, and abuse lawfully.'},
              {title: 'Third Term Social Studies BECE Review', focus: 'Review family, culture, unity, safety, and social issues.'},
            ],
          ]
        : bank;

    SYLLABUS_TERMS.forEach((term, tIdx) => {
      const inTerm = result.filter((t) => t.subjectId === subjectId && t.term === term);
      const seenTitles = new Set(inTerm.map((t) => t.title.toLowerCase()));
      let count = inTerm.length;
      let nextOrder = result
        .filter((t) => t.subjectId === subjectId)
        .reduce((max, t) => Math.max(max, t.order), 0) + 1;

      const specs = fallbackBank?.[tIdx] ?? [];
      for (let i = 0; i < specs.length && count < 8; i++) {
        const spec = specs[i];
        if (seenTitles.has(spec.title.toLowerCase())) continue;
        const id = `${subjectId}-t${tIdx + 1}-s${i + 1}`;
        result.push(
          buildExtraSyllabusTopic(id, meta.levelId, subjectId, meta.name, term, nextOrder++, spec)
        );
        seenTitles.add(spec.title.toLowerCase());
        count++;
      }
    });
  }

  // Re-number orders cleanly inside each subject keeping Term 1 → Term 2 → Term 3 sequence
  const termRank: Record<string, number> = {
    'First Term': 1,
    'Second Term': 2,
    'Third Term': 3,
  };
  const grouped = new Map<string, ExtraSubjectTopic[]>();
  for (const t of result) {
    if (!grouped.has(t.subjectId)) grouped.set(t.subjectId, []);
    grouped.get(t.subjectId)!.push(t);
  }
  const normalized: ExtraSubjectTopic[] = [];
  for (const items of grouped.values()) {
    items.sort((a, b) => {
      const tr = (termRank[a.term ?? 'First Term'] ?? 9) - (termRank[b.term ?? 'First Term'] ?? 9);
      return tr !== 0 ? tr : a.order - b.order;
    });
    items.forEach((item, idx) => {
      normalized.push(enrichExtraTopic({...item, order: idx + 1}));
    });
  }
  return normalized;
}

const COMBINED_EXTRA_TOPICS: ExtraSubjectTopic[] = buildExpandedExtraTopics();
export const TOTAL_EXTRA_TOPICS = COMBINED_EXTRA_TOPICS.length;

function catalogToExtraMeta(levelId: LearningLevelId): ExtraSubjectMeta[] {
  return getCatalogSubjectsForLevel(levelId).map((s) => ({
    id: s.id,
    levelId,
    name: s.name,
    shortName: s.shortName,
    description: s.description,
    accentHex: s.accentHex,
    iconBg: s.iconBg,
    iconColor: s.iconColor,
    buttonBg: s.buttonBg,
    iconName: s.iconName,
  }));
}

export function getExtraSubjectsForLevel(levelId: LearningLevelId): ExtraSubjectMeta[] {
  const existing = EXTRA_SUBJECTS.filter((s) => s.levelId === levelId);
  const catalog = catalogToExtraMeta(levelId);
  const seenNames = new Set(existing.map((s) => s.name.toLowerCase()));
  const merged = [...existing];
  for (const item of catalog) {
    if (!seenNames.has(item.name.toLowerCase())) {
      seenNames.add(item.name.toLowerCase());
      merged.push(item);
    }
  }
  return merged;
}

export function getExtraSubjectById(subjectId: string): ExtraSubjectMeta | undefined {
  const existing = EXTRA_SUBJECTS.find((s) => s.id === subjectId);
  if (existing) return existing;
  const cat = getCatalogSubjectById(subjectId);
  if (!cat) return undefined;
  return {
    id: cat.id,
    levelId: cat.levels[0] ?? 'sss',
    name: cat.name,
    shortName: cat.shortName,
    description: cat.description,
    accentHex: cat.accentHex,
    iconBg: cat.iconBg,
    iconColor: cat.iconColor,
    buttonBg: cat.buttonBg,
    iconName: cat.iconName,
  };
}

export function getExtraTopicsForSubject(subjectId: string): ExtraSubjectTopic[] {
  return COMBINED_EXTRA_TOPICS.filter((t) => t.subjectId === subjectId).sort(
    (a, b) => a.order - b.order
  );
}

export function getExtraTopicById(topicId: string): ExtraSubjectTopic | undefined {
  return COMBINED_EXTRA_TOPICS.find((t) => t.id === topicId);
}

export function searchExtraTopics(query: string): ExtraSubjectTopic[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return COMBINED_EXTRA_TOPICS.filter((t) => {
    const subj = getExtraSubjectById(t.subjectId);
    const haystack = [
      t.title,
      t.summary,
      t.levelId,
      subj?.name ?? '',
      ...t.definitions.map((d) => `${d.term} ${d.meaning}`),
      ...t.notes,
    ]
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
