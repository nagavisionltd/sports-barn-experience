import { booking } from "./site";
import type { Page, VenueSlug } from "./types";

export const venues: Record<VenueSlug, Page> = {
  "big-barn": {
    slug: "big-barn",
    title: "The Big Barn",
    eyebrow: "Indoor arena · The Sports Barn",
    tagline: "90 Minutes. Unlimited Play. Maximum Fun.",
    summary:
      "Our flagship indoor attraction featuring over 25 games and activities, alongside the perfect space for parties, celebrations, community events and private hire.",
    heroImage: "bigBarn2",
    badge: "venueBigBarn",
    intro: [
      "Step into The Sports Barn and experience over 25 exciting sports games and activities — all in one high-energy indoor arena.",
      "Perfect for families, friends, and groups, each 90-minute session gives you the freedom to play, compete, and explore at your own pace.",
      "Whether you're scoring goals, testing your skills, or just burning off energy, there's something for everyone.",
    ],
    book: { label: "Book a 90-min session", href: booking.bigBarnSession },
    secondary: { label: "Private hire enquiry", href: booking.hireEnquiry },
    sections: [
      { type: "statement", text: "No screens. No limits. Just play.", sub: "Fun for all the family!" },
      {
        type: "list",
        eyebrow: "Who it's for",
        title: "Fun for all the family",
        items: [
          { title: "All the family, all ages", text: "Perfect for weekend/after-school entertainment." },
          { title: "Sports fans of all ages", text: "Casual and die-hard fans looking for fan interaction and watch parties." },
          { title: "Corporate teams", text: "For team-building and private events." },
          { title: "Local sports teams", text: "For outreach, sponsorships, and co-branded events." },
          { title: "Youth groups & schools", text: "Field trips and educational outings." },
          { title: "Birthday parties & event hosts", text: "Looking for an exciting, themed venue." },
          { title: "Tourists", text: "Seeking weather-proof family activities." },
          { title: "Everyone", text: "Our experience of creating events makes them inclusive to all abilities." },
        ],
      },
      { type: "gallery", title: "Inside The Big Barn", images: ["bigBarn3", "footballFanatics", "bigBarn5", "bigBarn6", "bigBarn4", "bigBarn1", "bigBarn7", "nerfArena"] },
      {
        type: "list",
        tone: "navy",
        eyebrow: "What this all means",
        title: "“A stadium-like experience without the stadium.”",
        items: [
          { title: "Weather-proof entertainment", text: "With year-round activities." },
          { title: "Interactive fan zones", text: "Replicating popular sports experiences (e.g., penalty kicks, batting cages, mini basketball courts)." },
          { title: "Event space", text: "For parties, celebrations, and community events." },
          { title: "Themed zones for different sports", text: "Rugby, hockey, basketball, football, bowls etc." },
          { title: "Family-focused environment", text: "With food, seating, and accessible fun for all ages." },
        ],
      },
    ],
    closing: {
      title: "Ready to play?",
      text: "Book your 90-minute session online.",
      cta: { label: "Book now", href: booking.bigBarnSession },
      secondary: { label: "Party options", href: "/party" },
    },
  },
  "community-sports-barn": {
    slug: "community-sports-barn",
    title: "The Community Sports Barn",
    shortTitle: "Community Sports Barn",
    eyebrow: "Indoor astro · Training & coaching",
    tagline: "Train Smarter. Play Anytime.",
    summary:
      "A fully astro-turfed indoor space designed for training, coaching, and group sessions — whatever the weather.",
    heroImage: "archery",
    badge: "venueCommunity",
    intro: [
      "The Community Sports Barn is a fully astro-turfed indoor space designed for training, coaching, and group sessions — whatever the weather.",
      "Perfect for clubs, teams, and coaches, it's a flexible, bookable venue where you can run structured sessions, skills training, or private hire on your schedule.",
      "From football and cricket to hockey, archery, and more — this is your space to train, develop, and perform.",
      "For more social experiences, the space transforms — hosting Pickleball sessions and, at the weekend, high-energy Nerf parties for a more social, fun experience.",
    ],
    book: { label: "Book your training slot", href: booking.communityBarnHire },
    secondary: { label: "Coaching & development", href: "/activities/community-coaching" },
    sections: [
      { type: "statement", text: "Reliable. Flexible. Always ready.", sub: "No cancelled sessions. No muddy pitches. No winter disruption." },
      {
        type: "list",
        eyebrow: "Our facilities",
        title: "Built for year-round training",
        items: [
          { title: "Indoor Astro-Turf Arena", text: "A premium all-weather environment designed for year-round training and development." },
          { title: "Flexible Training Space", text: "Suitable for individual coaching, small group sessions and full team training." },
          { title: "Specialist Equipment", text: "Professional training equipment, targets, goals, agility systems and performance tools." },
          { title: "Weatherproof Environment", text: "Train consistently throughout the year without worrying about conditions." },
          { title: "Safe & Secure", text: "A welcoming and professionally managed environment for all ages and abilities." },
        ],
      },
      {
        type: "list",
        tone: "navy",
        eyebrow: "Facility hire",
        title: "Available for",
        items: ["Club training", "School sport", "Coach hire", "Skills sessions", "Team development", "Holiday programmes", "Sporting events", "Community activities"].map((t) => ({ title: t })),
      },
    ],
    closing: {
      title: "Book your training slot today",
      text: "Flexible booking options available.",
      cta: { label: "Book now", href: booking.communityBarnHire },
      secondary: { label: "Ask a question", href: "/contact" },
    },
  },
  "event-field": {
    slug: "event-field",
    title: "The Event Field",
    eyebrow: "Outdoor · Seasonal events",
    tagline: "Something Different Every Time You Visit",
    summary:
      "Home to our Summer Sports Festivals, inflatable fun events, pop-up experiences and TeamDays corporate team-building activities.",
    heroImage: "tugOfWar",
    badge: "venueEventField",
    intro: [
      "The Event Field brings The Sports Barn outdoors — with a rotating calendar of exciting events, pop-ups, and seasonal attractions.",
      "From inflatable sports parks to themed activity weeks and live event experiences, there's always something new to discover.",
      "Whether you're visiting with family, friends, or as part of a group, the Event Field adds an extra layer of energy, fun, and variety to your day.",
    ],
    book: { label: "Check dates", href: booking.all },
    secondary: { label: "What's coming up", href: "/activities/events" },
    sections: [
      {
        type: "list",
        eyebrow: "What's coming up",
        title: "On the field",
        items: [
          { title: "Inflatable Sports Park", text: "A full week of giant games and activities" },
          { title: "World Cup Fan Park", text: "Test your skills and celebrate the game" },
          { title: "Pop-Up Events", text: "New experiences announced throughout the summer" },
        ],
      },
      { type: "statement", text: "Limited-time events", sub: "Each event runs for a short time only — so there's always something new to experience." },
      { type: "gallery", images: ["tugOfWar", "club1", "club2"] },
    ],
    closing: {
      title: "Book early to avoid missing out.",
      text: "Check what's on and make the most of your visit.",
      cta: { label: "Check dates", href: booking.all },
      secondary: { label: "Team Days", href: "/activities/team-days" },
    },
  },
  "longhorn-lanes": {
    slug: "longhorn-lanes",
    title: "Longhorn Lanes",
    eyebrow: "Outdoor social · Coming soon",
    tagline: "Play. Socialise. Stay Longer.",
    summary:
      "Coming soon… our outdoor social destination featuring game lanes, food and drink, Pickleball, Padbol and unique experiences designed for friends, families and groups to enjoy together.",
    heroImage: "longhorn",
    badge: "venueLonghorn",
    comingSoon: true,
    intro: [
      "Longhorn Lanes is where the energy shifts from play to social.",
      "A fun multi-lane experience designed for friends, families, and groups — combining great games, a relaxed atmosphere, and a place to spend time together.",
      "Whether you're competing for bragging rights or just enjoying a night out, Longhorn Lanes is built for fun that lasts beyond the game.",
    ],
    book: { label: "Register for more info", href: booking.longhornRegister },
    sections: [
      { type: "statement", text: "It's not just Petanque, Corn Holes & Skittles. It's a destination." },
      {
        type: "list",
        eyebrow: "Why Longhorn Lanes",
        title: "What's planned",
        items: ["Multiple Game Lanes", "Perfect for Families and Groups", "Ideal for Parties and Celebrations", "Food & Drink", "Day and Evening Experience"].map((t) => ({ title: t })),
      },
    ],
    closing: {
      title: "We'll be opening Longhorn Lanes after the summer.",
      text: "Longhorn Lanes is not open yet. Register now and we'll keep you posted.",
      cta: { label: "Register now for more info", href: booking.longhornRegister },
    },
  },
};

export const venueOrder: VenueSlug[] = ["big-barn", "community-sports-barn", "event-field", "longhorn-lanes"];
