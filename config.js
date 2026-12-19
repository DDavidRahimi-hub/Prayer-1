/* Prayer Times: settings for this installation. Change here, not in index.html. */
window.PT_CONFIG={
  version:'1.0.0',
  /* where audio and books are served from. '' = next to index.html.
     For a CDN or storage service, e.g. 'https://media.example.com/' (with the trailing slash; the server must allow CORS for this site). */
  mediaBase:'',
  /* the Islamic month starts; updated every month without a new app version */
  hijriUrl:'data/hijri.json',
  privacyUrl:'privacy.html',
  /* shown in the app and in the privacy policy */
  publisher:'',
  contactEmail:'',
  /* the adhan recording: who gave permission, and where it comes from */
  adhanLicense:'',
  adhanSource:'',
  /* how long the web server keeps access logs, in days (stated in the privacy policy) */
  logDays:30
};
