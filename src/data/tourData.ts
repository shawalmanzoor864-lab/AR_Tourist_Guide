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
  {
    id: 'eiffel-tower',
    module: 'paris-eiffel',
    name: 'Eiffel Tower',
    localName: 'La Tour Eiffel',
    era: '1889 CE · Champ de Mars, Paris',
    category: 'Iron Lattice Landmark',
    summary:
      'A 330-metre wrought iron lattice tower on the Champ de Mars, built as the entrance arch of the 1889 World’s Fair and now the most visited paid monument in the world.',
    highlight: 'Four curved lattice piers rising to a slender iron spire',
    position: [0, 3.6, -4.4],
    guideSpot: [0, 0, 0.8],
    cameraPos: [5.2, 3.6, 10.4],
    cameraTarget: [0, 3.4, -4.4],
    narrationEn:
      'This is the Eiffel Tower, three hundred and thirty metres tall, on the Champ de Mars beside the River Seine. It was meant to stand for twenty years, but it became the symbol of Paris. Its four curved piers meet in a single slender spire, and every seven years it is repainted by hand.',
    narrationFr:
      'Voici la tour Eiffel, haute de trois cent trente mètres, sur le Champ-de-Mars, au bord de la Seine. Elle ne devait rester que vingt ans, mais elle est devenue le symbole de Paris. Ses quatre piliers courbes se rejoignent en une flèche élancée, et elle est repeinte à la main tous les sept ans.',
    narrationUr:
      'Yeh hai Eiffel Tower, jo teen sau tees meter oonchi hai aur Seine darya ke kinaray Champ de Mars par khari hai. Isay sirf bees saal ke liye banaya gaya tha, lekin yeh Paris ki pehchaan ban gayi. Is ke chaar muray hue pillar oopar ja kar aik patli noke mein mil jaate hain.',
  },
  {
    id: 'eiffel-lattice',
    module: 'paris-eiffel',
    name: 'Iron Lattice & Piers',
    localName: 'Les Piliers de Fer',
    era: 'Wrought Iron · 18,038 Parts',
    category: 'Structural Engineering',
    summary:
      'The open lattice keeps the tower strong against wind while using very little iron: the whole structure weighs about 10,100 tonnes, light for its height.',
    highlight: 'Riveted cross-bracing that lets wind pass straight through',
    position: [0, 1.0, -4.4],
    guideSpot: [0, 0, 0.8],
    cameraPos: [3.4, 1.8, 0.2],
    cameraTarget: [0, 1.5, -4.4],
    narrationEn:
      'Look closely at the base. The open lattice of iron beams lets the wind pass through, which is why the tower sways only a few centimetres in a storm. Every beam was made to the millimetre in a factory near Paris, then lifted into place and riveted by hand.',
    narrationFr:
      'Regardez bien la base. Le treillis ouvert de poutres de fer laisse passer le vent, c’est pourquoi la tour ne bouge que de quelques centimètres pendant une tempête. Chaque poutre a été usinée au millimètre dans une usine près de Paris, puis hissée et rivetée à la main.',
    narrationUr:
      'Is ke neeche ka hissa ghaur se dekhein. Lohay ki khuli jaali hawa ko beech se guzarne deti hai, isi liye tez toofan mein bhi tower sirf chand centimeter hilta hai. Har beam factory mein millimeter ke hisaab se banai gayi aur haath se rivet ki gayi.',
  },
];

export const ALL_STOPS_BY_MODULE: Record<ModuleId, TourStop[]> = {
  'lahore-fort': LAHORE_FORT_STOPS,
  'japanese-pavilion': JAPANESE_PAVILION_STOPS,
  'paris-eiffel': PARIS_EIFFEL_STOPS,
};