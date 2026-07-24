export type Language = 'es' | 'en' | 'la' | 'it' | 'fr' | 'pt';

export type StoryCategory = 'jesus' | 'saints' | 'popes' | 'apostles';

export interface RouteStop {
  id: string;
  name: string;
  locationName: string;
  lat: number;
  lng: number;
  yearOrPeriod: string;
  title: string;
  description: string;
  whatDidHeDo: string; // "Qué hizo aquí"
  biblicalOrHistoricalQuote: string;
  imageUrl: string;
}

export interface CatholicStory {
  id: string;
  category: StoryCategory;
  title: string;
  subtitle: string;
  character: string;
  summary: string;
  coverImage: string;
  stops: RouteStop[];
}

export type LiturgicalColor = 'verde' | 'morado' | 'blanco' | 'rojo' | 'rosado';

export interface LiturgicalDay {
  dateString: string; // YYYY-MM-DD
  dayName: string;
  season: string; // e.g. "Tiempo Ordinario", "Cuaresma", "Pascua", "Adviento"
  color: LiturgicalColor;
  saintOfDay: string;
  saintTitle: string;
  saintBiography: string;
  firstReading: {
    reference: string;
    text: string;
  };
  psalm: {
    reference: string;
    response: string;
    text: string;
  };
  gospel: {
    reference: string;
    text: string;
  };
  feastName?: string;
  type: 'solemnity' | 'feast' | 'memorial' | 'weekday';
}

export type MysteryType = 'gozosos' | 'luminosos' | 'dolorosos' | 'gloriosos';

export interface MysteryDecade {
  number: number;
  title: string;
  fruitOfMystery: string;
  scriptureReference: string;
  meditation: string;
}

export interface Prayer {
  id: string;
  title: Record<Language, string>;
  category: 'basicas' | 'marianas' | 'proteccion' | 'eucaristicas' | 'latin';
  text: Record<Language, string>;
  latinNote?: string;
}

export interface CatholicNewsItem {
  id: string;
  title: string;
  summary: string;
  source: 'Vatican News' | 'ACI Prensa' | 'EWTN' | 'Rome Reports' | 'Conferencia Episcopal';
  date: string;
  category: 'Vaticano' | 'Mundo Católico' | 'Devociones' | 'Liturgia';
  imageUrl: string;
  link: string;
}

export interface Sacramental {
  id: string;
  name: string;
  subtitle: string;
  meaning: string;
  properUse: string;
  history: string;
  imageUrl: string;
}

export interface CuriousFact {
  id: string;
  title: string;
  fact: string;
  explanation: string;
  sourceOrDoc: string;
  category: 'Historia' | 'Liturgia' | 'Símbolos' | 'Tradición';
}

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  bio?: string;
  createdAt?: any;
}

export interface PrayerIntention {
  id: string;
  authorUid: string;
  authorName: string;
  authorAvatar: string;
  intentionText: string;
  category: 'Salud' | 'Paz' | 'Familia' | 'Vocaciones' | 'Difuntos' | 'Agradecimiento';
  candlesLitCount: number;
  litByUids: string[];
  moderationStatus: 'approved' | 'flagged';
  flaggedCount?: number;
  flaggedByUids?: string[];
  createdAt: any;
  // Computed for current user
  userHasLitCandle?: boolean;
}

export interface Friendship {
  id: string;
  user1Uid: string;
  user2Uid: string;
  user1Name?: string;
  user2Name?: string;
  user1Avatar?: string;
  user2Avatar?: string;
  status: 'pending' | 'accepted' | 'declined';
  requestedBy: string;
  createdAt: any;
}

export interface FriendContact {
  id: string;
  name: string;
  phoneOrEmail: string;
  avatar: string;
  isCrucisUser: boolean;
  status: 'friend' | 'pending' | 'invite';
  recentIntention?: string;
}
