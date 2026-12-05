// The Wealspring web app: free to start in any browser (no App Store app
// yet). Every "start free" button on the site opens it, tagged with where
// on the site it was tapped, so the funnel can be read in analytics.
export const APP_URL = 'https://wealspring.web.app/';
export const appUrl = (placement: string) =>
  `${APP_URL}?utm_source=wealspring.app&utm_medium=site&utm_campaign=${encodeURIComponent(placement)}`;
