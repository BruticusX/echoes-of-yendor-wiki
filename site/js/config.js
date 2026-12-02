/* Site settings you may want to change by hand. */
window.EOY_CONFIG = {
  playStore: {
    // When the game is live on Google Play, change this to true.
    // Until then the button says "Coming soon" and doesn't link anywhere.
    published: false,
    // The store page for the app ID io.github.bruticusx.echoesofyendor (from the game's android/build.gradle)
    url: "https://play.google.com/store/apps/details?id=io.github.bruticusx.echoesofyendor"
  },
  // The "Play the demo" button (home page, top bar, side menu and the Demo page).
  // The demo's files are uploaded to the download subdomain folder (public_html/dl-files/play/), because site
  // deploys delete any other folder this repo doesn't track. echoesofyendor.wiki/play/ forwards there. "" hides it.
  demo: {
    url: "https://dl.echoesofyendor.wiki/play/"
  },
  // The "Follow for updates" button next to the Google Play button. Set url to "" to hide it.
  instagram: {
    url: "https://www.instagram.com/bruticusx/"
  },
  // The TikTok button next to the Instagram button. Set url to "" to hide it.
  tiktok: {
    url: "https://www.tiktok.com/@_bruticusx"
  }
};
