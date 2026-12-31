/**
 * The sets that leave something, by set, and what. Sizes and distances are measured against the size of the die.
 *
 * - `kind`     "powder" is soft and grainy, "ember" burns out, "slime" is wet, "ring" spreads out, and "icon" is one of `icons`
 * - `colours`  each mark is somewhere between the two
 * - `size`     how wide each mark is, and `every`, how far apart they are
 * - `life`     how many seconds each lasts
 * - `strong`   how solid it is, up to 1
 * - `spread`   how far to the side it can land
 * - `walk`     that they're footprints: left, then right, facing the way it's going
 * - `grow`     how much bigger it gets
 * - `glow`     how much of its light spills out
 * - `dull`     that slime has no spots of wet shine on it
 * - `kinds`    what's different for each of the set's kinds, by number, such as { 1: { colours: [...] } }, or null for none
 * - `also`     something else now and then, with how often
 * - `off`      that it only leaves one if a player turns it on
 */
export const TRAILS = {
  icewind: { kind: "powder", colours: ["d8f0fc", "ffffff"], size: 1.35, every: 0.28, life: 6, strong: 0.85, spread: 0.16,
    also: { kind: "icon", icons: ["snowflake-1", "snowflake-2"], colours: ["ffffff", "c8ecff"], size: 0.5, often: 0.12, strong: 1, spread: 0.8 } },
  calimshan: { kind: "powder", colours: ["d89c4c", "f4d08c"], size: 1.3, every: 0.28, life: 6, strong: 0.8, spread: 0.16 },
  spellfire: { kind: "ember", colours: ["30b8ff", "e0fcff"], size: 0.85, every: 0.3, life: 5, strong: 0.95, spread: 0.2, glow: 0.8 },
  emeraldenclave: { kind: "icon", icons: ["deer-track"], colours: ["2cb868", "a0e890"], size: 0.72, every: 0.9, life: 6, strong: 0.95, walk: 0.2 },
  familiars: { kind: "icon", icons: ["paw-print"], colours: ["b088f0", "8c60d8"], size: 0.26, every: 0.42, life: 4, strong: 0.5, walk: 0.16 },
  raisedead: { kind: "icon", icons: ["skeletal-hand"], colours: ["48d860", "b0ff90"], size: 0.75, every: 0.9, life: 6, strong: 0.9, walk: 0.34, glow: 0.35 }
};
