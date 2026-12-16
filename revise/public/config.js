// Where the API lives. In a browser it is the same site; in the iOS app the page is
// served from the phone itself, so it needs the full address.
window.REVISE_CONFIG = {
  api: location.protocol === 'capacitor:' || location.hostname === 'localhost' && location.port === ''
    ? 'https://REVISE_API_HOST' : '',
};
