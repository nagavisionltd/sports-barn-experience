// Photos and logos migrated from sports-barn.co.uk (CDN-hosted). Replace a pointer to swap an image.
import archery from "@/assets/img/archery.jpg.asset.json";
import barnClubLogo from "@/assets/img/barn-club-logo.png.asset.json";
import bigBarn1 from "@/assets/img/big-barn-1.jpg.asset.json";
import bigBarn2 from "@/assets/img/big-barn-2.jpg.asset.json";
import bigBarn3 from "@/assets/img/big-barn-3.jpg.asset.json";
import bigBarn4 from "@/assets/img/big-barn-4.jpg.asset.json";
import bigBarn5 from "@/assets/img/big-barn-5.jpg.asset.json";
import bigBarn6 from "@/assets/img/big-barn-6.jpg.asset.json";
import bigBarn7 from "@/assets/img/big-barn-7.jpg.asset.json";
import club1 from "@/assets/img/club-1.jpg.asset.json";
import club2 from "@/assets/img/club-2.jpg.asset.json";
import community2 from "@/assets/img/community-2.png.asset.json";
import footballFanatics from "@/assets/img/football-fanatics.jpg.asset.json";
import footballSkills from "@/assets/img/football-skills.jpg.asset.json";
import logo from "@/assets/img/logo.png.asset.json";
import longhorn from "@/assets/img/longhorn.jpg.asset.json";
import nerfArena from "@/assets/img/nerf-arena.jpg.asset.json";
import nerfLogo from "@/assets/img/nerf-logo.png.asset.json";
import padbol from "@/assets/img/padbol.jpg.asset.json";
import parties from "@/assets/img/parties.png.asset.json";
import pickleball from "@/assets/img/pickleball.jpg.asset.json";
import tugOfWar from "@/assets/img/tug-of-war.jpg.asset.json";
import venueBigBarn from "@/assets/img/venue-big-barn.png.asset.json";
import venueCommunity from "@/assets/img/venue-community.png.asset.json";
import venueEventField from "@/assets/img/venue-event-field.png.asset.json";
import venueLonghorn from "@/assets/img/venue-longhorn.png.asset.json";

export const img = {
  archery: archery.url,
  barnClubLogo: barnClubLogo.url,
  bigBarn1: bigBarn1.url,
  bigBarn2: bigBarn2.url,
  bigBarn3: bigBarn3.url,
  bigBarn4: bigBarn4.url,
  bigBarn5: bigBarn5.url,
  bigBarn6: bigBarn6.url,
  bigBarn7: bigBarn7.url,
  club1: club1.url,
  club2: club2.url,
  community2: community2.url,
  footballFanatics: footballFanatics.url,
  footballSkills: footballSkills.url,
  logo: logo.url,
  longhorn: longhorn.url,
  nerfArena: nerfArena.url,
  nerfLogo: nerfLogo.url,
  padbol: padbol.url,
  parties: parties.url,
  pickleball: pickleball.url,
  tugOfWar: tugOfWar.url,
  venueBigBarn: venueBigBarn.url,
  venueCommunity: venueCommunity.url,
  venueEventField: venueEventField.url,
  venueLonghorn: venueLonghorn.url,
} as const;

export type ImageKey = keyof typeof img;
