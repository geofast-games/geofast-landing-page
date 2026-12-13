// The site's own store buttons, tagged with where on the page they were tapped.
// One place, so the two stores' rules are written once:
//
// Google Play forwards only the `referrer` parameter to the installed app. Tags
// set as top-level utm_* parameters never reach the game, which is why no
// install from these buttons carried the website's tag before 2026-12-09.
//
// Apple counts a campaign only when the link carries BOTH pt (provider token)
// and ct (campaign token). With ct alone it is discarded. APPLE_PT was generated
// in App Store Connect on 2026-12-14 (Analytics > Acquisition > Campaigns);
// public/c/index.html holds the same value as `applePT`, and the backend as
// AttributionApplePT. Change all three together.
export const APPLE_PT = "127561726";

const APPLE_APP = "https://apps.apple.com/app/geofast-battle-of-nations/id6740595527";
const PLAY_APP = "https://play.google.com/store/apps/details?id=com.geofast.geofastbattleofnations";

export const appleURL = (campaign: string) =>
  APPLE_PT
    ? `${APPLE_APP}?pt=${APPLE_PT}&ct=${encodeURIComponent(`website-${campaign}`.slice(0, 30))}&mt=8`
    : `${APPLE_APP}?ct=website-${campaign}`;

export const playURL = (campaign: string) =>
  `${PLAY_APP}&referrer=${encodeURIComponent(
    `utm_source=website&utm_medium=organic&utm_campaign=${campaign}`,
  )}`;
