/** Which sets this module has. What the rest of the code needs to know about them is in scripts/looks. */

export const MODULE_ID = "sogrom-dnd-dice-forgotten-realms";

/** The sets, by the series they're from. Each is a folder under `assets/dice`. */
export const GROUPS = {
  AdventuresInFaerun: ["icewind", "calimshan", "moonshae", "dalelands", "baldursgate"],
  HeroesOfFaerun: ["spellfire", "harpers", "zhentarim", "emeraldenclave", "lordsalliance", "gauntlet", "purpledragon", "dragoncult"],
  ArcanaUnleashed: ["spellduel", "familiars", "endlesscity"],
  Deadfall: ["redwizards", "dreadlegion", "raisedead"],
  PhandelverAndBelow: ["obelisk", "farrealm", "waveecho"],
  DragonHeist: ["yawningportal", "vaultofdragons", "golorr"],
  RimeOfTheFrostmaiden: ["auril", "chardalyn", "ythryn"],
  TombOfAnnihilation: ["chult", "deathcurse", "ninegods"],
  PrincesOfTheApocalypse: ["blackearth", "crushingwave", "howlinghatred", "eternalflame"],
  OutOfTheAbyss: ["neverlight"],
  AcquisitionsIncorporated: ["acqinc", "orrery", "darkmagic"]
};
