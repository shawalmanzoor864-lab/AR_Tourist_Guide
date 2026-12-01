export type ModuleId = 'lahore-fort' | 'japanese-pavilion' | 'paris-eiffel';
export type VoiceLanguage = 'en' | 'ur' | 'ja' | 'fr';
export type ArBackdropMode = 'studio-3d' | 'ar-backdrop' | 'live-camera';
export type LightingPreset = 'golden-hour' | 'twilight';

export interface TourStop {
  id: string;
  module: ModuleId;
  name: string;
  localName: string;
  era: string;
  category: string;
  summary: string;
  highlight: string;
  /** World position of the landmark center */
  position: [number, number, number];
  /** Where the 3D guide avatar stands when narrating this stop */
  guideSpot: [number, number, number];
  /** Ideal camera position when framing this stop */
  cameraPos: [number, number, number];
  /** Ideal OrbitControls target when framing this stop */
  cameraTarget: [number, number, number];
  /** English voice-over script */
  narrationEn: string;
  /** Roman-Urdu / Urdu-English voice-over script for Lahore Fort */
  narrationUr?: string;
  /** Japanese voice-over script for Japanese Pavilion */
  narrationJa?: string;
  /** French voice-over script for the Paris module */
  narrationFr?: string;
}

/** Voice languages offered by each module (the first entry is the fallback) */
export const MODULE_LANGUAGES: Record<ModuleId, VoiceLanguage[]> = {
  'lahore-fort': ['en', 'ur'],
  'japanese-pavilion': ['en', 'ja', 'ur'],
  'paris-eiffel': ['en', 'fr', 'ur'],
};

export const AR_BACKDROP_IMAGES: Record<ModuleId, string> = {
  'lahore-fort': '/src/assets/images/ar_lahore_fort_courtyard_1795114418543.jpg',
  'japanese-pavilion': '/src/assets/images/ar_japanese_garden_machiya_1795114418065.jpg',
  'paris-eiffel': '/src/assets/images/ar_paris_eiffel.svg',
};

/** Recorded Paris voice-over (served from /public/audio) */
export const PARIS_VOICEOVER_URL = `${import.meta.env.BASE_URL}audio/paris-voiceover.mp3`;

/** Recorded Lahore Fort voice-over (served from /public/audio) */
export const LAHORE_FORT_VOICEOVER_URL = `${import.meta.env.BASE_URL}audio/lahore-fort-voiceover.mp3`;
/** Stops that play the recorded voice-over instead of the built-in text-to-speech narration */
export const LAHORE_FORT_VOICEOVER_STOP_IDS = ['alamgiri-gate'];

/** Recorded Japanese commander voice-over (replaces the old text-to-speech narration) */
export const JAPANESE_VOICEOVER_URL = `${import.meta.env.BASE_URL}audio/japanese-voiceover.mp3`;

/**
 * Navigation cues for the recorded Lahore Fort voice-over: when the audio reaches `at` seconds,
 * the camera + guide move to that stop (same as clicking its button).
 * NOTE: these times are PLACEHOLDERS (even split of the 2:45 recording). Replace each `at`
 * with the second where that place starts being mentioned in the audio.
 */
export const LAHORE_FORT_VOICEOVER_CUES: Array<{ at: number; stopId: string }> = [
  { at: 0, stopId: 'alamgiri-gate' },
];

export const LAHORE_FORT_STOPS: TourStop[] = [
  {
    id: 'alamgiri-gate',
    module: 'lahore-fort',
    name: 'Alamgiri Gate',
    localName: 'عالمگیری دروازہ',
    era: '1673 CE · Emperor Aurangzeb',
    category: 'Imperial Entrance',
    summary:
      'Constructed as the ceremonial royal entrance facing the Badshahi Mosque, framed by twin fluted bastion towers topped with lotus-bud marble domes.',
    highlight: 'Twin fluted sandstone bastions & grand pointed Mughal pishtaq arch',
    position: [0, 1.4, 2.5],
    guideSpot: [1.6, 0, 4.2],
    cameraPos: [3.2, 2.0, 9.6],
    cameraTarget: [0.0, 0.1, 0.0],
    narrationEn:
      'Welcome to the Alamgiri Gate, the grand western entrance of Lahore Fort built in 1673 by Emperor Aurangzeb. Notice the twin semi-circular fluted towers crowned with white marble lotus domes. Imperial processions once marched beneath this towering sandstone arch straight toward the Badshahi Mosque courtyard.',
    narrationUr:
      'Assalam-o-Alaikum! Khush amdeed Lahore Fort ke Alamgiri Gate par. Yeh shahi darwaza 1673 mein Badshah Aurangzeb ne banwaya tha. Is ke dono taraf gol minar aur upar safed sang-e-marmar ke gumbad hain, jahan se shahi qafilay Badshahi Masjid ki taraf guzarte thay.',
  },
];

export const JAPANESE_PAVILION_STOPS: TourStop[] = [
  {
    id: 'character-intro',
    module: 'japanese-pavilion',
    name: 'Kenji · Heritage Storyteller',
    localName: '健二 · 案内人',
    era: 'Edo Tradition · 3D Narrator',
    category: '3D Character Model',
    summary:
      'Standing before his ancestral wooden residence, Kenji introduces the architecture, seasonal garden customs, and hospitality of a classic Kyoto machiya.',
    highlight: 'Articulated kimono & hakama figure with synchronized voice-over',
    position: [0, 1.1, 0.8],
    guideSpot: [0, 0, 0.8],
    cameraPos: [0, 1.9, 6.6],
    cameraTarget: [0, 0.5, -0.6],
    narrationEn:
      'Konnichiwa, and welcome to my family’s traditional wooden residence. I am Kenji, your 3D cultural guide. Behind me stands our Edo-style machiya home, built from fragrant Japanese cedar without a single iron nail, overlooking a quiet stone and cherry-blossom garden.',
    narrationJa:
      'こんにちは、ようこそ我が家へ。私は案内人の健二です。後ろに見えるのが、杉の木と障子で作られた伝統的な京都の町家です。静かな石庭と桜とともに、日本の暮らしをご紹介します。',
    narrationUr:
      'Konnichiwa! Mera naam Kenji hai aur main aap ka Japanese 3D guide hoon. Mere peechay mera rawayati Japanese ghar hai jo cedar ki lakri, shoji darwazon aur sukoon bakhsh zen garden ke sath banaya gaya hai.',
  },
];

export const PARIS_EIFFEL_STOPS: TourStop[] = [
  {
    id: 'eiffel-builder',
    module: 'paris-eiffel',
    name: 'Gustave Eiffel · The Builder',
    localName: 'Gustave Eiffel · Le Bâtisseur',
    era: '1887–1889 · Master Engineer',
    category: '3D Character Model',
    summary:
      'Standing before his iron masterpiece, the builder introduces how the Eiffel Tower was designed, riveted and raised in just over two years for the 1889 World’s Fair.',
    highlight: 'Articulated builder figure with synchronized voice-over',
    position: [0, 1.1, 0.8],
    guideSpot: [0, 0, 0.8],
    cameraPos: [0, 2.2, 7.4],
    cameraTarget: [0, 1.6, -1.2],
    narrationEn:
      'Bonjour, and welcome to Paris. I am the builder of this tower. Behind me rises the Eiffel Tower, raised in two years, two months and five days for the 1889 World’s Fair. More than eighteen thousand wrought iron pieces were joined with two and a half million rivets, and it stood as the tallest structure in the world for forty-one years.',
    narrationFr:
      'Bonjour et bienvenue à Paris. Je suis le bâtisseur de cette tour. Derrière moi s’élève la tour Eiffel, construite en deux ans, deux mois et cinq jours pour l’Exposition universelle de 1889. Plus de dix-huit mille pièces de fer puddlé ont été assemblées avec deux millions et demi de rivets.',
    narrationUr:
      'Bonjour! Main is tower ka builder hoon. Mere peechay Eiffel Tower hai, jo 1889 ki World’s Fair ke liye sirf do saal, do mahine aur paanch din mein tameer hui. Is mein atharah hazaar se zyada lohay ke tukray aur dhai million rivets lagaye gaye, aur yeh 41 saal tak duniya ki sab se oonchi imarat rahi.',
  },
];

export const ALL_STOPS_BY_MODULE: Record<ModuleId, TourStop[]> = {
  'lahore-fort': LAHORE_FORT_STOPS,
  'japanese-pavilion': JAPANESE_PAVILION_STOPS,
  'paris-eiffel': PARIS_EIFFEL_STOPS,
};