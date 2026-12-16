export type Mode = 'focus' | 'relax';

export type Mix = {
    rhythm: number;
    pad: number;
    melody: number;
    brightness: number;
};

export type PadPoint = { x: number; y: number };

export type Activity = {
    id: string;
    name: string;
    mode: Mode;
    description: string;
    from: string;
    to: string;
    /** Where this activity sits on the Mood Pad. x: calm (0) to driven (1). y: bright (0) to deep (1). */
    pad: PadPoint;
};

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/** Turns a point on the Mood Pad into four stem levels. Shared by the pad, the cards and the audio engine. */
export function mixFromPad({ x, y }: PadPoint): Mix {
    return {
        rhythm: Math.pow(clamp((x - 0.12) / 0.88), 1.3),
        pad: clamp(0.35 + 0.65 * (1 - x * 0.55)),
        melody: clamp(0.1 + 0.8 * (1 - y) * (1 - Math.abs(x - 0.55))),
        brightness: clamp(0.1 + 0.85 * (1 - y)),
    };
}

// Focus copy matches the live app's Focus-mode home screen.
// Relax names are working names for the Relax tab: confirm against the app before launch.
export const ACTIVITIES: Activity[] = [
    {
        id: 'deep-work',
        name: 'Deep Work',
        mode: 'focus',
        description: 'For demanding tasks that need unbroken attention.',
        from: '#8b7fd4',
        to: '#2b2145',
        pad: { x: 0.55, y: 0.55 },
    },
    {
        id: 'light-work',
        name: 'Light Work',
        mode: 'focus',
        description: 'A steady backdrop for everyday tasks.',
        from: '#c3cf4d',
        to: '#2c2c10',
        pad: { x: 0.64, y: 0.36 },
    },
    {
        id: 'creativity',
        name: 'Creativity',
        mode: 'focus',
        description: 'Open, hazy texture for work that needs room.',
        from: '#e0509e',
        to: '#3a1230',
        pad: { x: 0.42, y: 0.26 },
    },
    {
        id: 'learning',
        name: 'Learning',
        mode: 'focus',
        description: 'Patient pacing for reading and study.',
        from: '#e2a53f',
        to: '#3a260c',
        pad: { x: 0.46, y: 0.7 },
    },
    {
        id: 'motivation',
        name: 'Motivation',
        mode: 'focus',
        description: 'The most driving sound in the catalog.',
        from: '#a768f0',
        to: '#301a4a',
        pad: { x: 0.92, y: 0.2 },
    },
    {
        id: 'wind-down',
        name: 'Wind Down',
        mode: 'relax',
        description: 'Warmer, slower layers to ease out of the workday.',
        from: '#e08a5f',
        to: '#3a1d14',
        pad: { x: 0.24, y: 0.58 },
    },
    {
        id: 'calm',
        name: 'Calm',
        mode: 'relax',
        description: 'Wide, still pads for when your head is loud.',
        from: '#4fb6c9',
        to: '#0f2c33',
        pad: { x: 0.08, y: 0.48 },
    },
    {
        id: 'unwind-reading',
        name: 'Slow Reading',
        mode: 'relax',
        description: 'Quiet texture that stays under the page.',
        from: '#c9a46a',
        to: '#2e2414',
        pad: { x: 0.2, y: 0.4 },
    },
    {
        id: 'sleep',
        name: 'Sleep',
        mode: 'relax',
        description: 'Low, dark and slow, with nothing that jolts.',
        from: '#5d6bd8',
        to: '#141838',
        pad: { x: 0.04, y: 0.92 },
    },
    {
        id: 'breathe',
        name: 'Breathe',
        mode: 'relax',
        description: 'Long, rolling swells for a slower pace.',
        from: '#5fcfa4',
        to: '#0f2e25',
        pad: { x: 0.14, y: 0.72 },
    },
];

export const activitiesFor = (mode: Mode) => ACTIVITIES.filter((activity) => activity.mode === mode);
export const findActivity = (id: string | null) => ACTIVITIES.find((activity) => activity.id === id) ?? null;

export const MODE_COPY: Record<
    Mode,
    {
        label: string;
        eyebrow: string;
        words: string[];
        lead: string;
        sectionTitle: string;
        sectionLead: string;
    }
> = {
    focus: {
        label: 'Focus',
        eyebrow: 'FOCUS MODE',
        words: ['deep work', 'creativity', 'learning', 'motivation'],
        lead: 'Four live audio stems blend in real time while you work. Rhythm to keep you moving, pads to hold the room, and nothing that pulls you out of it.',
        sectionTitle: 'Sound that keeps you in the zone.',
        sectionLead:
            'Five focus soundscapes, one engine. Each card is its own mix of rhythm, pad, melody and brightness. Tap one to hear a live preview.',
    },
    relax: {
        label: 'Relax',
        eyebrow: 'RELAX MODE',
        words: ['winding down', 'slow evenings', 'quiet reading', 'sleep'],
        lead: 'The same live engine, slowed right down. Warm pads, soft swells, almost no rhythm. Let the day get quieter on its own terms.',
        sectionTitle: 'Calming sound for the other end of the day.',
        sectionLead:
            'Relax mode pulls the rhythm back and opens up the pads. Slower, warmer, softer at the edges. Tap a card to hear it.',
    },
};

export const MODE_PALETTES: Record<Mode, string[]> = {
    focus: ['#8b7fd4', '#a594ff', '#7c3aed', '#6366f1', '#c084fc'],
    relax: ['#4fb6c9', '#5d6bd8', '#2dd4bf', '#8ee3ef', '#3b82f6'],
};

export const STEMS = [
    { key: 'rhythm', label: 'Rhythm', hint: 'Pulse and drive' },
    { key: 'pad', label: 'Pad', hint: 'The warm bed underneath' },
    { key: 'melody', label: 'Melody', hint: 'Sparse notes on top' },
    { key: 'brightness', label: 'Brightness', hint: 'How open the sound feels' },
] as const;

export type SoundCategory = {
    slug: 'nature' | 'acoustic' | 'instrumental' | 'lofi';
    label: string;
    description: string;
    colors: [string, string, string];
};

// Colors match CATEGORY_AMBIENT_PALETTES in the app's theme.
export const SOUND_CATEGORIES: SoundCategory[] = [
    {
        slug: 'nature',
        label: 'Nature',
        description: 'Field textures and organic air, layered for depth.',
        colors: ['#10b981', '#34d399', '#059669'],
    },
    {
        slug: 'acoustic',
        label: 'Acoustic',
        description: 'Warm strings and an unplugged, human tone.',
        colors: ['#f59e0b', '#fbbf24', '#d97706'],
    },
    {
        slug: 'instrumental',
        label: 'Instrumental',
        description: 'Modern electronic pads built for long sessions.',
        colors: ['#8b7fd4', '#a594ff', '#6366f1'],
    },
    {
        slug: 'lofi',
        label: 'Lo-Fi',
        description: 'Tape warmth, soft crackle, unhurried rhythm.',
        colors: ['#ec4899', '#f472b6', '#db2777'],
    },
];

export const DAY_PLAN: { time: string; activityId: string; note: string }[] = [
    { time: '08:30', activityId: 'learning', note: 'Morning reading at a patient pace.' },
    { time: '10:00', activityId: 'deep-work', note: 'The big task, start to finish.' },
    { time: '14:00', activityId: 'light-work', note: 'Inbox, admin, the steady stuff.' },
    { time: '16:30', activityId: 'motivation', note: 'The late-afternoon push.' },
    { time: '20:00', activityId: 'wind-down', note: 'Let the workday go.' },
    { time: '23:00', activityId: 'sleep', note: 'Lights low, sound lower.' },
];

export const STEPS = [
    {
        number: '01',
        title: 'Answer a few quick questions',
        description: 'Your goal, your hardest hour of the day, and how easily you get pulled off-task.',
    },
    {
        number: '02',
        title: 'Land on your starting point',
        description:
            'Resona drops you onto the Mood Pad close to where you need to be: deep work, reading, listening or winding down.',
    },
    {
        number: '03',
        title: 'Fine-tune live, save what works',
        description:
            'Drag the pad and four real audio stems blend instantly. Save the mix as a preset and it is one tap away next time.',
    },
];

export type Feature = {
    icon: 'bolt' | 'sliders' | 'target' | 'split' | 'download' | 'wave';
    title: string;
    description: string;
};

export const FEATURES: Feature[] = [
    {
        icon: 'target',
        title: 'The Mood Pad',
        description: 'One drag reshapes rhythm, pad, melody and brightness together. No menus, no sliders to babysit.',
    },
    {
        icon: 'sliders',
        title: 'Live multi-stem mixing',
        description: 'Four real audio stems blended in real time. Not a pre-rendered playlist that ignores you.',
    },
    {
        icon: 'split',
        title: 'Focus and Relax',
        description: 'Two modes built for opposite ends of the day, sharing one catalog and one engine.',
    },
    {
        icon: 'bolt',
        title: 'Guest-first',
        description: 'Press play in one tap. No account, no email, no signup wall.',
    },
    {
        icon: 'download',
        title: 'Presets and offline',
        description: 'Save your mixes, favorite tracks, and download them with Pro for flights and bad Wi-Fi.',
    },
    {
        icon: 'wave',
        title: 'No lyrics, no jolts',
        description: 'Long, uninterrupted tracks with nothing that grabs your attention back.',
    },
];

export const COMPARISON: { label: string; playlist: string; resona: string }[] = [
    {
        label: 'Reacts to how you feel right now',
        playlist: 'Fixed tracklist',
        resona: 'Four stems, mixed live',
    },
    {
        label: 'Changing the mood',
        playlist: 'Hunt for a new playlist',
        resona: 'One drag on the Mood Pad',
    },
    {
        label: 'Lyrics and sudden transitions',
        playlist: 'Often',
        resona: 'Never',
    },
    {
        label: 'Focus and winding down',
        playlist: 'Separate apps or playlists',
        resona: 'One app, two modes',
    },
    {
        label: 'Account needed to start',
        playlist: 'Usually',
        resona: 'No',
    },
];

export const FAQ: { q: string; a: string }[] = [
    {
        q: 'Is Resona free?',
        a: 'Resona is free to start, and you can press play without creating an account. Resona Pro unlocks extras like offline downloads.',
    },
    {
        q: 'What is the difference between Focus and Relax?',
        a: 'Focus mode keeps a gentle rhythm and a brighter mix to hold your attention. Relax mode pulls the rhythm back, warms the pads and slows everything down for the end of the day. Both run on the same live engine.',
    },
    {
        q: 'How is this different from a focus playlist?',
        a: 'A playlist is a fixed set of finished tracks. Resona plays four separate audio stems at once and mixes them live, so a single drag on the Mood Pad changes the sound while it plays.',
    },
    {
        q: 'Do I need to create an account?',
        a: 'No. Resona is guest-first. Open the app and press play. You can create an account later if you want your presets to follow you.',
    },
    {
        q: 'Can I listen offline?',
        a: 'Yes, with Resona Pro. Save tracks and presets to your device and they play without a connection.',
    },
    {
        q: 'Is Resona a medical or therapy app?',
        a: 'No. Resona makes no clinical claims. It is a sound app built around one question: how do you want to feel right now?',
    },
    {
        q: 'Is the sound on this page the real app?',
        a: 'The preview here is generated live in your browser as a simplified sketch of how the Mood Pad moves four stems. The app uses studio-produced stems across four sound worlds.',
    },
    {
        q: 'When can I get it?',
        a: 'Resona is coming to iOS and Android. The store links on this page go live at launch.',
    },
];

export const TRUST_FACTS = [
    'Guest-first, no signup wall',
    '4 live audio stems, not static tracks',
    'Focus and Relax in one app',
    'No lyrics, no sudden jolts',
    'iOS and Android',
    'Presets that remember your mix',
];

export const NAV_LINKS = [
    { label: 'Modes', href: '#modes' },
    { label: 'Mood Pad', href: '#mood-pad' },
    { label: 'Sound', href: '#sound' },
    { label: 'FAQ', href: '#faq' },
];

export const LEGAL_LINKS = {
    privacy: 'https://sites.google.com/peax.io/resona-privacy/',
    terms: 'https://sites.google.com/peax.io/resona-terms-of-service/',
};
