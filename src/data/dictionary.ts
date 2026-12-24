import type {DictionaryEntry} from '../types';

const CACHE_KEY = 'wisdomlearn_dictionary_cache_v1';

export const BUILTIN_DICTIONARY: DictionaryEntry[] = [
  // Required WAEC / JAMB Chemistry & Matter terms
  {
    word: 'element',
    partOfSpeech: 'noun',
    meaning: 'A pure substance made of only one type of atom that cannot be broken down into simpler substances by chemical means.',
    example: 'Oxygen and iron are examples of elements found in the periodic table.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'atom',
    partOfSpeech: 'noun',
    meaning: 'The smallest particle of an element that can take part in a chemical reaction, made of protons, neutrons, and electrons.',
    example: 'A water molecule contains two hydrogen atoms and one oxygen atom.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'molecule',
    partOfSpeech: 'noun',
    meaning: 'The smallest unit of a substance made of two or more atoms bonded together that can exist independently.',
    example: 'One molecule of carbon dioxide consists of one carbon atom and two oxygen atoms.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'compound',
    partOfSpeech: 'noun',
    meaning: 'A pure substance formed when two or more different elements combine chemically in a fixed ratio.',
    example: 'Table salt (sodium chloride) is a compound made from sodium and chlorine.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'mixture',
    partOfSpeech: 'noun',
    meaning: 'Two or more substances physically combined in any proportion that can be separated by physical methods.',
    example: 'Air and muddy water are mixtures because their parts are not chemically joined.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'acid',
    partOfSpeech: 'noun',
    meaning: 'A substance that releases hydrogen ions (H+) in water, tastes sour, and turns blue litmus paper red.',
    example: 'Hydrochloric acid helps digest food in the human stomach.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'base',
    partOfSpeech: 'noun',
    meaning: 'A substance that neutralizes an acid to form a salt and water; soluble bases are alkalis that turn red litmus blue.',
    example: 'Sodium hydroxide is a strong base used in making soap.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'salt',
    partOfSpeech: 'noun',
    meaning: 'A compound formed when the hydrogen ion of an acid is partly or completely replaced by a metal or ammonium ion.',
    example: 'Neutralizing hydrochloric acid with sodium hydroxide produces common salt and water.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'isotope',
    partOfSpeech: 'noun',
    meaning: 'Atoms of the same element that have the same number of protons but different numbers of neutrons.',
    example: 'Chlorine-35 and chlorine-37 are two common isotopes of chlorine.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'catalyst',
    partOfSpeech: 'noun',
    meaning: 'A substance that speeds up a chemical reaction without being used up at the end of the reaction.',
    example: 'Finely divided iron acts as a catalyst in the Haber process for making ammonia.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'electrolysis',
    partOfSpeech: 'noun',
    meaning: 'The chemical breakdown of a molten or dissolved ionic compound by passing an electric current through it.',
    example: 'Electrolysis of brine is used to produce chlorine gas and sodium hydroxide.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'oxidation',
    partOfSpeech: 'noun',
    meaning: 'A chemical process involving loss of electrons, gain of oxygen, loss of hydrogen, or an increase in oxidation number.',
    example: 'The rusting of an iron gate during the rainy season is an example of oxidation.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'reduction',
    partOfSpeech: 'noun',
    meaning: 'A chemical process involving gain of electrons, loss of oxygen, gain of hydrogen, or a decrease in oxidation number.',
    example: 'Carbon monoxide brings about the reduction of iron ore in a blast furnace.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'mole',
    partOfSpeech: 'noun',
    meaning: 'The SI unit for amount of substance, containing 6.02 x 10^23 particles (Avogadro’s number).',
    example: 'One mole of any gas occupies 22.4 dm3 at standard temperature and pressure.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'solution',
    partOfSpeech: 'noun',
    meaning: 'A uniform (homogeneous) mixture formed when a solute dissolves completely in a solvent.',
    example: 'Sugar dissolved in warm water forms a clear sweet solution.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'evaporation',
    partOfSpeech: 'noun',
    meaning: 'The change of a liquid into vapour at the surface at any temperature below its boiling point.',
    example: 'Wet clothes dry on a line in the harmattan breeze because of evaporation.',
    category: 'Chemistry',
    source: 'builtin',
  },
  {
    word: 'distillation',
    partOfSpeech: 'noun',
    meaning: 'A separation method that converts a liquid into vapour by boiling and then condenses it back into pure liquid.',
    example: 'Fractional distillation separates crude oil into petrol, kerosene, and diesel.',
    category: 'Chemistry',
    source: 'builtin',
  },

  // Required WAEC / JAMB Physics terms
  {
    word: 'force',
    partOfSpeech: 'noun',
    meaning: 'A push or pull that can change an object’s speed, direction, or shape, measured in Newtons (N).',
    example: 'Gravity is the downward force that pulls a dropped mango toward the ground.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'energy',
    partOfSpeech: 'noun',
    meaning: 'The capacity or ability to do work, measured in Joules (J).',
    example: 'Solar panels turn sunlight energy directly into electrical energy.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'power',
    partOfSpeech: 'noun',
    meaning: 'The rate at which work is done or energy is transferred per unit time, measured in Watts (W).',
    example: 'An electric iron with a higher power rating heats up faster than a small lamp.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'velocity',
    partOfSpeech: 'noun',
    meaning: 'The speed of a moving object in a specified direction, measured in metres per second (m/s).',
    example: 'The bus moved with a constant velocity of 20 m/s due north toward Kaduna.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'acceleration',
    partOfSpeech: 'noun',
    meaning: 'The rate of change of velocity with time, measured in metres per second squared (m/s2).',
    example: 'When the traffic light turned green, the car gained an acceleration of 2 m/s2.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'friction',
    partOfSpeech: 'noun',
    meaning: 'A contact force that opposes relative motion between two surfaces rubbing against each other.',
    example: 'Car tyres have rough treads to increase friction and prevent skidding on wet roads.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'gravity',
    partOfSpeech: 'noun',
    meaning: 'The attractive force exerted by a planet or large mass that pulls objects toward its center.',
    example: 'On Earth, gravity gives free-falling bodies an acceleration of about 10 m/s2.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'momentum',
    partOfSpeech: 'noun',
    meaning: 'The product of an object’s mass and its velocity (p = mv), measured in kg m/s.',
    example: 'A heavy truck moving fast has far more momentum than a bicycle at the same speed.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'density',
    partOfSpeech: 'noun',
    meaning: 'The mass of a substance per unit volume (density = mass / volume), measured in kg/m3.',
    example: 'Oil floats on top of water because oil has a lower density than water.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'pressure',
    partOfSpeech: 'noun',
    meaning: 'Force acting perpendicularly per unit surface area (P = F/A), measured in Pascals (Pa).',
    example: 'A sharp knife cuts easily because it concentrates force into a tiny area, raising pressure.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'voltage',
    partOfSpeech: 'noun',
    meaning: 'The electrical potential difference between two points that drives current around a circuit, measured in Volts (V).',
    example: 'Standard household mains voltage in Nigeria is approximately 220 to 240 volts.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'current',
    partOfSpeech: 'noun',
    meaning: 'The rate of flow of electric charge past a point in a circuit, measured in Amperes (A).',
    example: 'An ammeter connected in series measures the electric current flowing through a bulb.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'resistance',
    partOfSpeech: 'noun',
    meaning: 'The opposition offered by a conductor to the flow of electric current, measured in Ohms.',
    example: 'Thin heating wires in a toaster have high resistance so they glow hot quickly.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'wavelength',
    partOfSpeech: 'noun',
    meaning: 'The distance between two successive crests or troughs of a wave that are in phase.',
    example: 'Radio waves have a much longer wavelength than visible light or X-rays.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'frequency',
    partOfSpeech: 'noun',
    meaning: 'The number of complete waves or oscillations occurring in one second, measured in Hertz (Hz).',
    example: 'A high-pitched whistle produces sound waves of high frequency.',
    category: 'Physics',
    source: 'builtin',
  },
  {
    word: 'refraction',
    partOfSpeech: 'noun',
    meaning: 'The bending of a light or wave ray when it passes obliquely from one medium to another of different density.',
    example: 'A straight pencil appears bent inside a glass of water due to refraction.',
    category: 'Physics',
    source: 'builtin',
  },

  // Required WAEC / JAMB Biology terms
  {
    word: 'photosynthesis',
    partOfSpeech: 'noun',
    meaning: 'The process by which green plants use sunlight, chlorophyll, carbon dioxide, and water to make glucose and release oxygen.',
    example: 'During the daytime, cassava leaves carry out photosynthesis to store food in the roots.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'respiration',
    partOfSpeech: 'noun',
    meaning: 'The breakdown of food molecules like glucose inside living cells to release usable energy (ATP).',
    example: 'Aerobic respiration uses oxygen and releases much more energy than anaerobic respiration.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'cell',
    partOfSpeech: 'noun',
    meaning: 'The basic structural and functional unit of every living organism.',
    example: 'Unlike animal cells, plant cells have a rigid cellulose cell wall and chloroplasts.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'tissue',
    partOfSpeech: 'noun',
    meaning: 'A group of similar cells working together to perform a specific function.',
    example: 'Xylem is a plant tissue that carries water and mineral salts from roots to leaves.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'organ',
    partOfSpeech: 'noun',
    meaning: 'A body structure made of different tissues working together to carry out a major function.',
    example: 'The heart, lungs, and kidneys are vital organs in the human body.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'ecosystem',
    partOfSpeech: 'noun',
    meaning: 'A self-sustaining community of living organisms interacting with each other and their non-living environment.',
    example: 'A mangrove swamp in the Niger Delta forms a rich coastal ecosystem.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'osmosis',
    partOfSpeech: 'noun',
    meaning: 'The movement of water molecules from a dilute solution to a more concentrated solution through a selectively permeable membrane.',
    example: 'A sliced yam strip shrinks in salty water because water leaves its cells by osmosis.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'diffusion',
    partOfSpeech: 'noun',
    meaning: 'The net movement of particles from a region of higher concentration to a region of lower concentration.',
    example: 'The smell of roasting suya spreads across the street by diffusion.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'enzyme',
    partOfSpeech: 'noun',
    meaning: 'A biological protein catalyst that speeds up chemical reactions inside living organisms.',
    example: 'Salivary amylase is an enzyme that breaks starch down into maltose in the mouth.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'chlorophyll',
    partOfSpeech: 'noun',
    meaning: 'The green pigment found inside plant chloroplasts that absorbs light energy for photosynthesis.',
    example: 'Without magnesium ions, plants cannot form enough chlorophyll and leaves turn yellow.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'hormone',
    partOfSpeech: 'noun',
    meaning: 'A chemical messenger secreted by endocrine glands directly into the blood to regulate target organs.',
    example: 'Insulin is a hormone that helps lower high blood sugar levels.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'gene',
    partOfSpeech: 'noun',
    meaning: 'A segment of DNA on a chromosome that controls a specific inherited characteristic.',
    example: 'Eye colour and blood group are passed from parents to children through genes.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'mitosis',
    partOfSpeech: 'noun',
    meaning: 'Cell division that produces two genetically identical daughter cells for growth and tissue repair.',
    example: 'Skin cells divide by mitosis to heal a small cut on your finger.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'meiosis',
    partOfSpeech: 'noun',
    meaning: 'Reduction cell division that produces four genetically varied gametes with half the chromosome number.',
    example: 'Human sperm and egg cells are formed through meiosis.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'transpiration',
    partOfSpeech: 'noun',
    meaning: 'The loss of water vapour from plant leaves and stems into the atmosphere, mainly through stomata.',
    example: 'Transpiration increases on a hot, dry, and windy afternoon.',
    category: 'Biology',
    source: 'builtin',
  },
  {
    word: 'pollination',
    partOfSpeech: 'noun',
    meaning: 'The transfer of pollen grains from the anther of a flower to the stigma.',
    example: 'Bees help carry out pollination as they visit bright hibiscus flowers for nectar.',
    category: 'Biology',
    source: 'builtin',
  },

  // Required Mathematics terms
  {
    word: 'fraction',
    partOfSpeech: 'noun',
    meaning: 'A numerical quantity representing a part of a whole, written as a numerator over a denominator.',
    example: 'If you share an orange equally among four friends, each person gets the fraction 1/4.',
    category: 'Mathematics',
    source: 'builtin',
  },
  {
    word: 'algebra',
    partOfSpeech: 'noun',
    meaning: 'A branch of mathematics that uses letters and symbols to represent numbers and general relationships.',
    example: 'In algebra, we write 2x + 3 = 11 to find the unknown value of x.',
    category: 'Mathematics',
    source: 'builtin',
  },
  {
    word: 'equation',
    partOfSpeech: 'noun',
    meaning: 'A mathematical statement showing that two expressions are equal, separated by an equals sign (=).',
    example: 'Solving the equation 3x = 15 gives x = 5.',
    category: 'Mathematics',
    source: 'builtin',
  },
  {
    word: 'logarithm',
    partOfSpeech: 'noun',
    meaning: 'The power to which a fixed base must be raised to produce a given number.',
    example: 'The logarithm of 100 to base 10 is 2 because 10^2 equals 100.',
    category: 'Mathematics',
    source: 'builtin',
  },
  {
    word: 'probability',
    partOfSpeech: 'noun',
    meaning: 'A measure of how likely an event is to happen, expressed from 0 (impossible) to 1 (certain).',
    example: 'The probability of tossing a head with a fair coin is 1/2.',
    category: 'Mathematics',
    source: 'builtin',
  },
  {
    word: 'polygon',
    partOfSpeech: 'noun',
    meaning: 'A closed flat shape formed by three or more straight line segments.',
    example: 'A hexagon is a six-sided polygon whose interior angles sum to 720 degrees.',
    category: 'Mathematics',
    source: 'builtin',
  },
  {
    word: 'gradient',
    partOfSpeech: 'noun',
    meaning: 'A number measuring the steepness and direction of a line, calculated as vertical rise divided by horizontal run.',
    example: 'The line y = 3x + 2 has a gradient of 3.',
    category: 'Mathematics',
    source: 'builtin',
  },

  // Required English Language terms
  {
    word: 'noun',
    partOfSpeech: 'noun',
    meaning: 'A word that names a person, place, animal, thing, or idea.',
    example: 'In the sentence "Amina lives in Enugu", both "Amina" and "Enugu" are proper nouns.',
    category: 'English',
    source: 'builtin',
  },
  {
    word: 'verb',
    partOfSpeech: 'noun',
    meaning: 'A word that expresses an action, occurrence, or state of being.',
    example: 'The verb in "The students studied hard for WAEC" is "studied".',
    category: 'English',
    source: 'builtin',
  },
  {
    word: 'adjective',
    partOfSpeech: 'noun',
    meaning: 'A word that describes or gives more information about a noun or pronoun.',
    example: 'In "She read a brilliant essay", the word "brilliant" is an adjective.',
    category: 'English',
    source: 'builtin',
  },
  {
    word: 'adverb',
    partOfSpeech: 'noun',
    meaning: 'A word that modifies a verb, an adjective, or another adverb, often telling how, when, or where.',
    example: 'In "He answered the quiz quickly", the word "quickly" is an adverb.',
    category: 'English',
    source: 'builtin',
  },
  {
    word: 'pronoun',
    partOfSpeech: 'noun',
    meaning: 'A word used in place of a noun to avoid repeating the same name.',
    example: 'In "Chidi came early because he wanted a front seat", "he" is a pronoun.',
    category: 'English',
    source: 'builtin',
  },
  {
    word: 'metaphor',
    partOfSpeech: 'noun',
    meaning: 'A figure of speech that compares two different things directly by saying one is the other, without using "like" or "as".',
    example: 'Saying "The exam hall was a furnace" uses a metaphor to show it was very hot.',
    category: 'English',
    source: 'builtin',
  },
  {
    word: 'simile',
    partOfSpeech: 'noun',
    meaning: 'A figure of speech comparing two different things using the words "like" or "as".',
    example: 'He ran as fast as a cheetah during the inter-house sports race.',
    category: 'English',
    source: 'builtin',
  },

  // Required Civic / Government terms
  {
    word: 'democracy',
    partOfSpeech: 'noun',
    meaning: 'A system of government in which power belongs to the people and leaders are chosen through free and fair elections.',
    example: 'Nigeria returned to civilian democracy in 1999 with regular general elections.',
    category: 'Government',
    source: 'builtin',
  },
  {
    word: 'government',
    partOfSpeech: 'noun',
    meaning: 'The group of people and institutions with authority to make laws, enforce them, and manage a country or state.',
    example: 'A democratic government operates through the executive, legislature, and judiciary.',
    category: 'Government',
    source: 'builtin',
  },
  {
    word: 'constitution',
    partOfSpeech: 'noun',
    meaning: 'The supreme body of fundamental laws and principles by which a nation is governed.',
    example: 'The constitution guarantees the basic human rights of every citizen.',
    category: 'Government',
    source: 'builtin',
  },
  {
    word: 'legislature',
    partOfSpeech: 'noun',
    meaning: 'The branch of government responsible for debating, making, and amending laws.',
    example: 'Nigeria’s National Assembly is the federal legislature.',
    category: 'Government',
    source: 'builtin',
  },
  {
    word: 'judiciary',
    partOfSpeech: 'noun',
    meaning: 'The branch of government consisting of courts and judges that interprets laws and settles disputes.',
    example: 'An independent judiciary protects citizens against unfair treatment.',
    category: 'Government',
    source: 'builtin',
  },
  {
    word: 'citizen',
    partOfSpeech: 'noun',
    meaning: 'A legally recognized member of a country who enjoys rights and owes duties to the state.',
    example: 'Every responsible citizen obeys the law and pays taxes honestly.',
    category: 'Government',
    source: 'builtin',
  },
];

export function normalizeQuery(raw: string): string {
  return raw.trim().toLowerCase().replace(/\s+/g, ' ');
}

export function loadCachedDictionary(): {entries: DictionaryEntry[]; failed: boolean} {
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) {
      return {entries: [], failed: false};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return {entries: [], failed: true};
    }
    const valid = parsed.filter(
      (item): item is DictionaryEntry =>
        typeof item === 'object' &&
        item !== null &&
        typeof (item as DictionaryEntry).word === 'string' &&
        typeof (item as DictionaryEntry).meaning === 'string'
    );
    return {entries: valid, failed: false};
  } catch {
    return {entries: [], failed: true};
  }
}

export function saveCachedEntry(entry: DictionaryEntry): void {
  try {
    const {entries} = loadCachedDictionary();
    const key = normalizeQuery(entry.word);
    const filtered = entries.filter((e) => normalizeQuery(e.word) !== key);
    const next = [{...entry, word: key, source: 'online-cached' as const}, ...filtered].slice(0, 500);
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or private-mode errors
  }
}

export function getAllOfflineEntries(cachedEntries: DictionaryEntry[]): DictionaryEntry[] {
  const map = new Map<string, DictionaryEntry>();
  for (const item of cachedEntries) {
    map.set(normalizeQuery(item.word), item);
  }
  // Built-in student-friendly meanings take priority so curated WAEC definitions are never overwritten
  for (const item of BUILTIN_DICTIONARY) {
    map.set(normalizeQuery(item.word), item);
  }
  return Array.from(map.values()).sort((a, b) => a.word.localeCompare(b.word));
}

export function findOfflineEntry(
  rawQuery: string,
  allEntries: DictionaryEntry[]
): DictionaryEntry | undefined {
  const q = normalizeQuery(rawQuery);
  if (!q) return undefined;
  return allEntries.find((entry) => normalizeQuery(entry.word) === q);
}

export function getWordSuggestions(
  rawQuery: string,
  allEntries: DictionaryEntry[],
  limit = 10
): DictionaryEntry[] {
  const q = normalizeQuery(rawQuery);
  if (!q) return [];
  const startsWith: DictionaryEntry[] = [];
  const contains: DictionaryEntry[] = [];

  for (const entry of allEntries) {
    const w = normalizeQuery(entry.word);
    if (w.startsWith(q)) {
      startsWith.push(entry);
    } else if (w.includes(q)) {
      contains.push(entry);
    }
  }
  return [...startsWith, ...contains].slice(0, limit);
}

interface FreeDictionaryApiResponseItem {
  word?: string;
  meanings?: Array<{
    partOfSpeech?: string;
    definitions?: Array<{
      definition?: string;
      example?: string;
    }>;
  }>;
}

export async function fetchOnlineDictionaryWord(
  rawWord: string
): Promise<{entry: DictionaryEntry | null; networkError: boolean}> {
  const cleaned = normalizeQuery(rawWord);
  if (!cleaned) {
    return {entry: null, networkError: false};
  }
  try {
    const res = await fetch(
      `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(cleaned)}`
    );
    if (res.status === 404) {
      return {entry: null, networkError: false};
    }
    if (!res.ok) {
      return {entry: null, networkError: true};
    }
    const data = (await res.json()) as FreeDictionaryApiResponseItem[];
    if (!Array.isArray(data) || data.length === 0) {
      return {entry: null, networkError: false};
    }
    const first = data[0];
    const meaningBlock = first.meanings?.find((m) => m.definitions && m.definitions.length > 0);
    const defWithExample =
      meaningBlock?.definitions?.find((d) => d.definition && d.example) ??
      meaningBlock?.definitions?.find((d) => d.definition);

    if (!defWithExample?.definition) {
      return {entry: null, networkError: false};
    }

    const entry: DictionaryEntry = {
      word: (first.word || cleaned).toLowerCase(),
      partOfSpeech: meaningBlock?.partOfSpeech || 'noun',
      meaning: defWithExample.definition,
      example:
        defWithExample.example ||
        `Try using "${first.word || cleaned}" in your own sentence during revision.`,
      category: 'Online lookup',
      source: 'online-cached',
    };
    saveCachedEntry(entry);
    return {entry, networkError: false};
  } catch {
    return {entry: null, networkError: true};
  }
}
