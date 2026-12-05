/* Site settings you may want to change by hand. */
window.EOY_CONFIG = {
  playStore: {
    // true = the game is live on Google Play (live since Dec 3, 2026): the buttons say "Get it on Google Play"
    // and link to the store page. false = they say "Coming soon" and don't link anywhere.
    // The browser demo's end screen reads this too.
    published: true,
    // The store page for the app ID io.github.bruticusx.echoesofyendor (from the game's android/build.gradle)
    url: "https://play.google.com/store/apps/details?id=io.github.bruticusx.echoesofyendor"
  },
  // The "Play the demo" button (home page, top bar, side menu and the Demo page).
  // The demo's files are uploaded to the download subdomain folder (public_html/dl-files/play/), because site
  // deploys delete any other folder this repo doesn't track. echoesofyendor.wiki/play/ forwards there. "" hides it.
  demo: {
    // (the ?b=... part only makes browsers fetch the page anew after the demo is rebuilt: change it with each new build)
    url: "https://dl.echoesofyendor.wiki/play/?b=1205c",
    // The demo's source code (GPLv3), linked from the Demo page. "" hides the link there. (The demo's end screen links to the same file.)
    sourceUrl: "https://dl.echoesofyendor.wiki/play-src/echoes-of-yendor-demo-source.zip"
  },
  // The "Follow for updates" button next to the Google Play button. Set url to "" to hide it.
  instagram: {
    url: "https://www.instagram.com/bruticusx/"
  },
  // The TikTok button next to the Instagram button. Hidden (url ""); the account was https://www.tiktok.com/@_bruticusx
  tiktok: {
    url: ""
  }
};
