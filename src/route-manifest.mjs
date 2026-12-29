export const publicRoutes = [
    { path: "/", page: "CEOLandingPage", title: "Radhakrishna T | CEO & Co-Founder" },
    { path: "/oxy-foundation", page: "OxyFoundationPage", title: "OXY Foundation | Radhakrishna T" },
    { path: "/links", page: "OxyLinksPage", title: "OXY Links & Jobs" },
    { path: "/bridgital-nation", page: "BridgitalNationPage", title: "Bridgital Nation | Radhakrishna T" },
    { path: "/certificates", page: "CertificatesPage", title: "Certificates | Radhakrishna T" },
    { path: "/zoommeet", page: "ZoomMeetSection", title: "Daily Zoom Meeting" },
    { path: "/hisff-2027", page: "HISFF2027Page", title: "HISFF 2027 | Radhakrishna T" },
    { path: "/hisff", page: "HISFF2027Page", title: "HISFF 2027 | Radhakrishna T" },
    { path: "/wearehiring", page: "HiringPage", title: "We Are Hiring | ASKOXY.AI" },
    { path: "/hiring", page: "HiringPage", title: "We Are Hiring | ASKOXY.AI" },
    { path: "/sell-your-old-gold", page: "SellYourOldGoldPage", title: "Sell Your Old Gold | oxyGold.ai" },
    { path: "/sell-old-gold", page: "SellYourOldGoldPage", title: "Sell Your Old Gold | oxyGold.ai" },
    { path: "/smlinks", page: "SocialMediaPage", title: "Social Media | Radhakrishna T" },
    { path: "/sm-links", page: "SocialMediaPage", title: "Social Media | Radhakrishna T" },
    { path: "/bank-proposal", page: "BankPartnershipProposal", title: "Bank Partnership Proposal | Radhakrishna T" },
    { path: "/knee-gpt", page: "KneeGpt", title: "KneeGPT | Radhakrishna T" },
  ];
  
  export const pageTitles = Object.fromEntries(
    publicRoutes.map(({ path, title }) => [path, title])
  );