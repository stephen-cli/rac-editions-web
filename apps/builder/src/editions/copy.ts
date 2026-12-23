import type { IconName } from '@rac-editions/ui';

/**
 * The words the builder shows for an edition's features. The installer says which features exist and
 * which a player may switch off; what they are called and do is the builder's to say.
 */
export interface FeatureCopy {
  /** The installer's switch id, for a feature the player may leave out. */
  switch?: string;
  icon: IconName;
  name: string;
  /** One line for the review. */
  text: string;
  /** The fuller line in Edition settings, for a switchable feature. */
  detail?: string;
}

export interface EditionCopy {
  /** What the card says the edition needs, in words players know. */
  needs: string;
  /** Each disc's line on the Discs step. */
  discs: Record<string, string>;
  /** Features in the order the review lists them. */
  features: FeatureCopy[];
  /** The note at the top of Edition settings. */
  designedNote: string;
  economy: Record<string, { label: string; text: string; short: string }>;
}

export const EDITION_COPY: Record<string, EditionCopy> = {
  'rac1-executive': {
    needs: 'Needs the PAL version',
    discs: {
      rac1: 'Required. The edition is built from this.',
      rac2: 'Optional. Adds the Charge Boots and strafing.',
    },
    features: [
      {
        switch: 'charge_boots', icon: 'boots', name: 'Charge Boots',
        text: "Going Commando's equippable gadget, unlocked by a cheat in Challenge Mode.",
        detail: "Going Commando's equippable gadget, unlocked by a cheat in Challenge Mode.",
      },
      {
        switch: 'strafing', icon: 'strafe', name: 'Strafing',
        text: 'Ratchet moves facing the camera while strafing, for easier aim with ranged weapons.',
        detail: "Ratchet moves facing the camera while strafing, for easier aim with ranged weapons. Off by default: turn it on in the game's settings.",
      },
      {
        switch: 'quick_select_pages', icon: 'pages', name: 'Quick Select pages',
        text: 'Three Quick Select rings.',
        detail: "Three Quick Select rings. Off keeps retail's single ring.",
      },
      { icon: 'pause', name: 'Quick Select pause', text: 'The action pauses while the ring is held open.' },
      { icon: 'wide', name: '16:9 widescreen', text: 'Levels, menus, cutscenes and the title screen.' },
      { icon: 'throw', name: 'Free movement after the wrench throw', text: 'Run or jump out of the Comet-Strike.' },
      { icon: 'detector', name: 'Metal Detector', text: '10x bolts in Challenge Mode.' },
      { icon: 'random', name: 'Randomizer', text: 'In Goodies on the title screen, unlocked by beating Drek.' },
      { icon: 'volume', name: 'Movie volume', text: 'Its own row on the Sound page.' },
      { icon: 'fixes', name: 'Fixes', text: "Oltanis's lightning and Kalebo III's Gadgetron sign." },
    ],
    designedNote: 'The Executive Edition is designed to be played with everything here as it comes. Change these only if you want a different game.',
    economy: {
      skill: {
        label: 'Skill',
        text: "A bolt multiplier that rises with enemies killed and resets when you're hit.",
        short: "Skill: a bolt multiplier that rises with kills and resets when you're hit.",
      },
      classic: {
        label: 'Classic',
        text: 'All bolt drops are doubled.',
        short: 'Classic: all bolt drops are doubled.',
      },
    },
  },
};

/** Planned editions, shown beside the ones the installer has, so the three sit side by side. */
export const PLANNED_EDITIONS = [
  { game: 'Going Commando', name: 'Loaded Edition' },
  { game: 'Up Your Arsenal', name: 'Titanium Edition' },
];

/** A version as players see it: a release number as it is, a commit hash cut to its first 7 characters. */
export function versionName(version: string): string {
  return /^[0-9a-f]{40}$/.test(version) ? version.slice(0, 7) : version;
}

/** A region as players say it, for messages such as "This is the US version". */
export function regionName(region: string): string {
  return { PAL: 'PAL (European)', USA: 'US', NTSC: 'US', JPN: 'Japanese' }[region] ?? region;
}
