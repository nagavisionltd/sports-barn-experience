// Central business facts and booking destinations, migrated from sports-barn.co.uk.
// ROLLER is the source of truth for bookings, availability, prices and payments.

export const business = {
  name: "Sports Barn",
  fullName: "The Sports Barn",
  tagline: "Mid Devon's home of sport, play, community and events.",
  addressLines: ["Watton Farm", "Tiverton", "EX16 7AN"],
  address: "Watton Farm, Tiverton EX16 7AN",
  directionsNote: "Conveniently located just 5 minutes from the M5 Motorway (Jct 27).",
  phone: "07824 514 818",
  phoneHref: "tel:07824514818",
  email: "contact@sports-barn.co.uk",
  emailHref: "mailto:contact@sports-barn.co.uk",
  instagram: "https://www.instagram.com/the_sports_barn/",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Watton+Farm+Tiverton+EX16+7AN",
} as const;

const roller = "https://ecom.roller.app/thesportsbarn/booknow/en";

/** Every booking link used on the site. Only URLs found on the live site are listed. */
export const booking = {
  all: `${roller}/products`,
  bigBarnSession: `${roller}/product/1290035`,
  communityBarnHire: `${roller}/product/1315864`,
  communityCoaching: `${roller}/product/1291487`,
  pickleball: `${roller}/product/1293408`,
  nerfParty: `${roller}/product/1290109`,
  sportsParties: `${roller}/product/1293327`,
  partyUltimate: `${roller}/product/1317121`,
  partyChampions: `${roller}/product/1317123`,
  partyElite: `${roller}/product/1317127`,
  memberStandard: `${roller}/product/1315887`,
  memberPlus: `${roller}/product/1315973`,
  memberFamily: `${roller}/product/1316323`,
  memberFounding: `${roller}/product/1315983`,
  longhornRegister:
    "https://gmail.us8.list-manage.com/subscribe?u=6fa4b079d94a49a4b646cba4d&id=7d10ad31c9",
  barnClubRegister:
    "mailto:contact@sports-barn.co.uk?subject=I%20Want%20to%20Join%20the%20Barn%20Club!",
  barnClubPlaybook:
    "https://www.sports-barn.co.uk/wp-content/uploads/2026/06/The-Barn-Club-Playbook.pdf",
  partyEnquiry:
    "mailto:contact@sports-barn.co.uk?subject=I%27d%20like%20to%20Enquire%20about%20Sports%20Barn%20Parties!",
  teamDaysEnquiry: "mailto:contact@sports-barn.co.uk?subject=Team%20Days%20enquiry",
  hireEnquiry: "mailto:contact@sports-barn.co.uk?subject=Big%20Barn%20private%20hire%20enquiry",
} as const;

export const categoryNav = [
  { slug: "community", label: "Community" },
  { slug: "learn", label: "Learn" },
  { slug: "play", label: "Play" },
  { slug: "hire", label: "Hire" },
  { slug: "live", label: "Live" },
  { slug: "party", label: "Party" },
] as const;

export type CategorySlug = (typeof categoryNav)[number]["slug"];
