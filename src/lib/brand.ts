// Central brand constants — change once, propagate everywhere.

export const BRAND = {
  name: 'Servant King Junk Removal & Demolition',
  shortName: 'Servant King',
  tagline: 'Same-Day Junk Removal & Demolition — From Stockton to Palo Alto.',
  subTagline: "Family-owned, faith-rooted crew that treats your home like it's ours.",
  phone: '2099387407',
  phoneFormatted: '(209) 938-7407',
  email: 'info@servantkingdemolition.com',
  emailSecondary: 'servantkingjunkremoval@gmail.com',
  address: {
    street: '149 Commonwealth Drive',
    suite: 'Suite 1172C',
    city: 'Menlo Park',
    state: 'CA',
    zip: '94025',
    country: 'US'
  },
  licenses: {
    cslb: 'CSLB C-21 #1142322',
    cslbId: '1142322',
    tireHauler: 'Certified Tire Hauler'
  },
  // Source of truth is the Menlo Park Google Business Profile, which shows 350+.
  // Keep this at or below the GBP number — an aggregateRating that overstates a
  // verifiable public count is the kind of mismatch that gets rich results pulled.
  reviews: {
    count: 350,
    rating: 5.0
  },
  donationPartners: [
    'Habitat for Humanity',
    'Goodwill',
    'Salvation Army',
    'St. Vincent De Paul',
    'Snowline Hospice'
  ],
  social: {
    facebook: 'https://www.facebook.com/ServantKingJunkRemoval',
    instagram: 'https://www.instagram.com/servantking_'
  },
  // Verified third-party entity profiles. These become schema.org `sameAs` values,
  // which is how answer engines resolve "Servant King" to one real business instead
  // of treating each mention as an unrelated string.
  sameAs: [
    'https://www.facebook.com/ServantKingJunkRemoval',
    'https://www.instagram.com/servantking_',
    'https://www.yelp.com/biz/servant-king-junk-removal-stockton-2',
    'https://nextdoor.com/pages/servant-king-junk-removal-stockton-ca/',
    'https://www.zoominfo.com/c/servant-king-junk-removal/557011151',
    'https://reviews.birdeye.com/servant-king-junk-removal-171744836626249',
    'https://www.servantkingjunkremoval.com',
    'https://www.servantkingdemolition.com'
  ],
  // Canonical host. Every canonical tag, schema @id, sitemap URL and OG url is built
  // from this. servantkingdemolition.com serves the same app and is treated as an
  // alternate that points its equity here.
  siteUrl: 'https://www.servantkingjunkremoval.com',
  alternateSiteUrl: 'https://www.servantkingdemolition.com',
  coordinates: {
    latitude: 37.4814016,
    longitude: -122.174109
  }
} as const;

/**
 * Physical locations. Servant King is a multi-location operator, and answer engines
 * resolve "junk removal near me" through location entities — so each one needs its
 * own LocalBusiness node with its own @id, not a single HQ address doing all the work.
 *
 * `role` distinguishes a customer-facing branch from a yard-only site. Only branches
 * are emitted as LocalBusiness; a 'yard' entry would be emitted as a Place instead,
 * because listing a site with no customer-facing presence as a business location
 * invites a GBP suspension. All four current sites are staffed branches.
 *
 * Addresses and ZIPs are confirmed against each location's Google Business Profile.
 *
 * Coordinates for all four sites were read from each address's own Google Maps
 * place record (2026-09-08); `coordinatesArePlaceholder` stays on the type so a
 * future site can be flagged until it is pinned. All four `gbpUrl` values are verified against each profile's own
 * `1s0x0:<cid>` link — the other /maps/place URL on those pages is a shared brand
 * link that is identical across locations and must NOT be used per-location.
 */
export type Location = {
  id: string;
  city: string;
  label: string;
  role: 'branch' | 'yard';
  isPrimary: boolean;
  street?: string;
  suite?: string;
  state: string;
  zip?: string;
  country: string;
  latitude: number;
  longitude: number;
  /** Approximate — replace when the real site coordinates are known. */
  coordinatesArePlaceholder: boolean;
  /**
   * This location's own Google Business Profile, as a stable maps.google.com/?cid=
   * URL. Emitted as `sameAs` on that branch's LocalBusiness node and linked from
   * /locations, so Google and the answer engines can tie the page, the schema and
   * the profile together as one place instead of three unrelated records.
   */
  gbpUrl?: string;
  blurb: string;
  countiesServed: string[];
};

export const LOCATIONS: Location[] = [
  {
    id: 'menlo-park',
    city: 'Menlo Park',
    label: 'Menlo Park (Headquarters)',
    role: 'branch',
    isPrimary: true,
    street: '149 Commonwealth Drive',
    suite: 'Suite 1172C',
    state: 'CA',
    zip: '94025',
    country: 'US',
    gbpUrl: 'https://maps.google.com/?cid=3586641254274458822',
    latitude: 37.4814016,
    longitude: -122.174109,
    coordinatesArePlaceholder: false,
    blurb:
      'Our headquarters and the base for Peninsula work — Menlo Park, Palo Alto, Redwood City, Atherton, Mountain View, and the surrounding San Mateo and Santa Clara County cities.',
    countiesServed: ['San Mateo County', 'Santa Clara County']
  },
  {
    id: 'san-ramon',
    city: 'San Ramon',
    label: 'San Ramon',
    role: 'branch',
    isPrimary: false,
    street: '2010 Crow Canyon Place',
    suite: 'Suite 100',
    state: 'CA',
    zip: '94583',
    country: 'US',
    gbpUrl: 'https://maps.google.com/?cid=8743281642351882757',
    latitude: 37.7793225,
    longitude: -121.9737585,
    coordinatesArePlaceholder: false,
    blurb:
      'Our East Bay base, covering the I-680 corridor — San Ramon, Danville, Alamo, Walnut Creek, Dublin, Pleasanton, Concord, and the rest of Contra Costa and Alameda County.',
    countiesServed: ['Contra Costa County', 'Alameda County']
  },
  {
    id: 'lathrop',
    city: 'Lathrop',
    label: 'Lathrop',
    role: 'branch',
    isPrimary: false,
    street: '3085 Garden Farms Avenue',
    state: 'CA',
    zip: '95330',
    country: 'US',
    gbpUrl: 'https://maps.google.com/?cid=12178289965899810438',
    latitude: 37.8088676,
    longitude: -121.3430812,
    coordinatesArePlaceholder: false,
    blurb:
      'Our Central Valley base, covering Lathrop, Manteca, Tracy, Stockton, Modesto, Ripon, and the surrounding San Joaquin County communities.',
    countiesServed: ['San Joaquin County', 'Stanislaus County']
  },
  {
    id: 'stockton',
    city: 'Stockton',
    label: 'Stockton',
    role: 'branch',
    isPrimary: false,
    street: '1221 N El Dorado Street',
    state: 'CA',
    zip: '95202',
    country: 'US',
    gbpUrl: 'https://maps.google.com/?cid=10400907704616522833',
    latitude: 37.964934,
    longitude: -121.2932978,
    coordinatesArePlaceholder: false,
    blurb:
      'Our Stockton location, with a meeting room and working space for customers and contractors, and the yard the fleet is parked and dispatched from. Covers Stockton, Lodi, Manteca, Tracy, and the surrounding San Joaquin County communities.',
    countiesServed: ['San Joaquin County']
  }
];

export const BRANCH_LOCATIONS = LOCATIONS.filter((l) => l.role === 'branch');

/** One-line postal address for a location, as Google Maps expects it. */
export function locationAddress(loc: Location): string {
  return [loc.street && `${loc.street}${loc.suite ? ` ${loc.suite}` : ''}`, `${loc.city}, ${loc.state} ${loc.zip ?? ''}`.trim()]
    .filter(Boolean)
    .join(', ');
}

/**
 * Key-free Google Maps embed for a location — the same URL Google Maps' own
 * "Share → Embed a map" produces for a business, with no API key or billing.
 * It is pinned to the branch's own Business Profile (the cid in `gbpUrl`, as hex)
 * and centred on the real coordinates, so the frame shows that profile's card —
 * name, address, rating, directions — rather than a text-search guess. (A plain
 * `?q=<name>, <address>` search resolved the brand to the wrong place.)
 */
export function locationMapEmbedUrl(loc: Location): string {
  const cid = loc.gbpUrl?.match(/cid=(\d+)/)?.[1];
  const name = encodeURIComponent(BRAND.name);
  if (cid) {
    const hex = BigInt(cid).toString(16);
    return `https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d3000!2d${loc.longitude}!3d${loc.latitude}!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x${hex}!2s${name}!5e0!3m2!1sen!2sus!4v1`;
  }
  const q = encodeURIComponent(`${BRAND.name}, ${locationAddress(loc)}`);
  return `https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${q}!6i15`;
}
export const PRIMARY_LOCATION = LOCATIONS.find((l) => l.isPrimary) ?? LOCATIONS[0];

export const TRACKING = {
  metaPixelId: '413008923033500',
  /**
   * Google Ads conversion tracking (account 349-173-6698). The Google tag loads
   * on every page (see src/components/GoogleAdsTag.tsx) and fires a conversion
   * when a visitor taps a tel: or sms: link. Google only attributes the event
   * when the visitor arrived from a Google ad (gclid), so organic clicks are
   * recorded by nobody. Labels come from Goals → Conversions in Google Ads.
   */
  googleAdsId: 'AW-499245484',
  googleAdsConversions: {
    /** "Go - Call Click" — Phone call lead, primary. */
    goCallClick: 'AW-499245484/0shsCKiQ5-4cEKzDh-4B',
    /** "Go - Text Click" — Contact. */
    goTextClick: 'AW-499245484/NPHSCKuQ5-4cEKzDh-4B',
    /**
     * "Go - Website Call (30s)" — Phone call lead, primary. Google swaps the
     * 650 number on the page for a forwarding number for visitors who arrived
     * from an ad, so each ≥30s call is attributed to the exact ad and keyword.
     */
    goWebsiteCall: 'AW-499245484/rJ_qCOGF7u4cEKzDh-4B'
  },
  /** The number Google's forwarding snippet looks for and replaces — must match the page text exactly. */
  googleAdsPhoneDisplay: '(650) 502-5464',
  /**
   * Zapier Catch Hook the /go page POSTs its lead events to (tap on what/size,
   * call, text) with gclid + utm_* attribution. No phone number is ever in
   * that payload — the caller's number arrives via Quo on the 650 line.
   */
  goWebhookUrl: 'https://hooks.zapier.com/hooks/catch/13145166/4heoska/',
  /**
   * OpenAI Ads (ChatGPT ads) measurement pixel — data source "Servant King
   * Website Pixel" in ads.openai.com. See src/components/OpenAIAdsPixel.tsx.
   * Conversion events: lead_created ("Lead - Call or Text Tap") fires on any
   * tel:/sms: tap and on quote-form submit; order_created ("Job Booked (HCP)")
   * is sent server-side from Zapier when a Housecall Pro job is won.
   */
  openaiPixelId: '6XPcGW16WghG944ZeFT7oT',
  /**
   * Dedicated Quo line for ChatGPT-ads visitors. /go swaps its call and text
   * buttons to this number when utm_source=chatgpt so inbound calls/texts are
   * attributable to ChatGPT (the 650-502 line stamps unknown callers as
   * Google Ads). Inbox "CHATGPT" in Quo.
   */
  chatgptLeadPhone: '6503833366',
  chatgptLeadPhoneFormatted: '(650) 383-3366'
} as const;

/**
 * Servant King Demolition (SKD) — the demolition DBA. Its paid landing page
 * (/demolition) and ads use a dedicated Quo lead line so demolition calls and
 * texts land in their own inbox and are attributable to SKD campaigns.
 *
 * googleAdsId / conversions are for the separate SKD Google Ads account
 * (625-000-4546). GoogleAdsTag configures it only on /demolition pages. The
 * website-call number must match the page text exactly.
 */
export const SKD = {
  name: 'Servant King Demolition',
  leadPhone: '6504143366',
  leadPhoneFormatted: '(650) 414-3366',
  /**
   * Zapier Catch Hook for /demolition lead events (Zap "SKD /demolition Lead -
   * Speed-to-Lead", editor id 379294864). Separate from the /go hook so demo
   * leads get the SKD Touch 1 from the DEMO line, not junk-removal copy.
   */
  webhookUrl: 'https://hooks.zapier.com/hooks/catch/13145166/4hxfciy/',
  /** Google Ads account 625-000-4546 (Servant King Demolition). */
  googleAdsId: 'AW-18432937997',
  googleAdsConversions: {
    /** "SKD - Website Call (30s)" — phone call lead, primary. */
    websiteCall: 'AW-18432937997/VHKjCM-D2vAcEI2gwdVE',
    /** "SKD - Call Click" — secondary. */
    callClick: 'AW-18432937997/JxpGCIPK3PAcEI2gwdVE',
    /** "SKD - Text Click" — secondary. */
    textClick: 'AW-18432937997/eGt0CIbK3PAcEI2gwdVE'
  }
} as const;

// Tel/SMS helpers
export const telHref = `tel:+1${BRAND.phone}`;
export const smsHref = (body?: string) => {
  const defaultBody = "Hey Chris, I've got a job for Servant King — here's a photo:";
  const encoded = encodeURIComponent(body ?? defaultBody);
  return `sms:+1${BRAND.phone}?&body=${encoded}`;
};
export const mailtoHref = `mailto:${BRAND.email}`;

/**
 * Housecall Pro online booking page. Opens in the same tab so that, once HCP
 * redirects to /booked after a booking, the Google Ads conversion fires.
 */
export const bookOnlineHref =
  'https://book.housecallpro.com/book/Servant-King-Junk-Removal--Demolition/0947f149d4d84c2eac9526af63977b50?v2=true';
