import type { TermsContent } from "./types";

// Source language. Written for EU consumers: no unilateral change or
// termination without reason and notice, no liability exclusions the law
// forbids, consumers keep their home courts. Sections 7 to 9 are what the
// Digital Services Act requires of a service that stores player chat: how
// moderation works, including automated tools and human review, how to
// report, and how to appeal. Enforcement is described in shape, not with
// tunable numbers, so the text does not go stale when a threshold moves.
export const en: TermsContent = {
  lang: "en",
  label: "English",
  pageTitle: "Terms of Service | Geofast: Battle of Nations",
  metaDescription:
    "The rules for playing Geofast: Battle of Nations: accounts, conduct, moderation and appeals, purchases, the Battle Pass and the web shop, changes, and your rights.",
  gameName: "Geofast: Battle of Nations",
  docName: "Terms of Service",
  lastUpdated: "Last updated: December 17, 2026",
  sectionsLabel: "Sections",
  languageLabel: "Language",
  contact: {
    line: "Questions? Ask on Discord. Requests about your data: email us.",
    discord: "Ask on Discord",
    back: "Back to Geofast Games",
  },
  sections: [
    {
      id: "who-we-are",
      title: "1. Who we are and what these Terms cover",
      blocks: [
        {
          type: "p",
          text: "These Terms of Service are the agreement between you and Geofast Games, an independent game studio based in Belgium, for *Geofast: Battle of Nations* (the game), the website geofastgames.com and the Geofast web shop. You reach us at [contact@geofastgames.com](mailto:contact@geofastgames.com).",
        },
        {
          type: "p",
          text: "By creating an account or playing, you accept these Terms. If you do not agree with them, do not play. Our [Privacy Policy](/privacy) explains what we do with your data; it is a separate document and applies alongside these Terms.",
        },
        {
          type: "p",
          text: "On iOS the app is licensed to you under Apple's standard end user licence agreement, which governs your use of the app itself. These Terms govern the game service, your account and how you play with others. Where the two overlap, Apple's agreement applies to the app licence and these Terms to everything else.",
        },
        {
          type: "p",
          text: "These Terms are written in English. Translations are provided for convenience; if a translation differs from the English text, the English text applies.",
        },
      ],
    },
    {
      id: "who-can-play",
      title: "2. Who can play",
      blocks: [
        {
          type: "p",
          text: "You must be at least 13 years old to play. If you are under 18, you need the permission of a parent or guardian to play and to make any purchase, and by playing you confirm that you have it. Parents and guardians are responsible for what minors in their care do in the game and for purchases made through their store account. The parental controls of Google Play and the App Store can restrict purchases and downloads; they do not cover the Geofast web shop (section 12).",
        },
        {
          type: "p",
          text: "The game's age ratings in the stores reflect that it has chat between players and optional purchases.",
        },
      ],
    },
    {
      id: "account",
      title: "3. Your account",
      blocks: [
        {
          type: "p",
          text: "When you first play online, the game creates an account linked to your device. You can link an email address and password, or a Google or Apple sign-in, to keep your progress across devices. Keep your credentials to yourself: everything done through your account is your responsibility, and you should tell us at once if you think someone else is using it.",
        },
        {
          type: "p",
          text: "Only one device can be connected to an account at a time. Connecting from a new device disconnects the previous one.",
        },
        {
          type: "p",
          text: "If you lose or reset your device without having linked an email address or a Google or Apple sign-in, we have no way to confirm that the account is yours, and it cannot be restored. Link your account if your progress matters to you.",
        },
        {
          type: "p",
          text: "An account is for one person. Letting anyone else play on your account, or playing on someone else's, is not allowed, whoever it is (a friend, a family member, a teammate or a paid service) and whichever device is used, because it gives an unfair advantage in leaderboards and rankings. Having more than one account is allowed, as long as none of them is used to gain an unfair advantage, to fix matches, or to get around a sanction on another account. Accounts and what they contain cannot be sold, bought, traded or given away.",
        },
        {
          type: "p",
          text: "World War editions have a stricter device rule, so that an edition's ranking shows what one player did. As soon as your account wins its first medal in an edition, the device it was won on becomes the account's device for that edition. Until the edition ends, the account cannot be opened from any other device. Before your first medal of an edition, and again from the start of the next edition, you can use any device.",
        },
        {
          type: "p",
          text: "If your device is lost, broken or replaced during an edition, or you have another good reason to change device, write to us at [contact@geofastgames.com](mailto:contact@geofastgames.com) or on Discord and explain what happened. A member of our staff looks at the account's records and, where the request is genuine, moves the account to your new device. We decide case by case; the rule is there to stop shared accounts, not to keep fair players out.",
        },
        {
          type: "p",
          text: "Your username is visible to everyone. It must not be offensive, misleading, or impersonate anyone, including our staff. You can change it once in the game, for the fee shown there. We can change a username that breaks these rules.",
        },
        {
          type: "p",
          text: "We do not delete inactive accounts. You can delete your account at any time in the game, from your profile, or through our [data deletion page](/datadeletion). An account you delete in the game is deleted 14 days after you ask; logging in to it before then lets you keep it. Deletion is permanent and includes your progress, virtual currencies and items.",
        },
      ],
    },
    {
      id: "licence",
      title: "4. Your licence to play",
      blocks: [
        {
          type: "p",
          text: "We grant you a personal, non-exclusive, non-transferable licence to install and play the game on devices you own or control, for your own entertainment. The game, its artwork, sounds, text, code and design belong to Geofast Games or our licensors and are protected by intellectual property law. You may not copy, modify, distribute, sell or rent any part of the game, or reverse engineer it, except where the law expressly allows it.",
        },
        {
          type: "p",
          text: "The game runs on the Android and iOS versions listed in the stores. Playing online requires a reasonably current version of the game: we release updates through the stores, and an outdated version can lose access to online features until it is updated.",
        },
        {
          type: "p",
          text: "You may record, stream and publish videos and screenshots of your gameplay, including on platforms where you earn money from ads or memberships. Do not present your content as made or endorsed by us, do not sell merchandise using our artwork, and do not feature cheats or exploits. We can ask you to take down content that breaks these rules or the law.",
        },
      ],
    },
    {
      id: "conduct",
      title: "5. Rules of conduct",
      blocks: [
        { type: "p", text: "Play fair and treat other players decently. You may not:" },
        {
          type: "ul",
          items: [
            "use cheats, exploits, bots, automation, modified clients, or any tool that interferes with the game or its servers;",
            "exploit bugs to gain an advantage instead of reporting them;",
            "collude with other players, fix matches, trade wins, or otherwise manipulate rankings, leaderboards or rewards, including with additional accounts;",
            "share, sell, buy or transfer accounts, play on someone else's account or let someone else play on yours, or trade virtual items outside the game;",
            "harass, threaten, insult or bully other players, or post hateful, sexual, violent or otherwise abusive content;",
            "impersonate other players, our staff, or any person or organisation;",
            "spam, advertise, or share links to harmful content;",
            "ask for or collect other players' personal information or login details, or share your own or anyone else's in chat;",
            "knowingly make false reports about other players, or misuse the appeal process;",
            "organise or take part in betting or gambling on matches or on anything else in the game;",
            "attack, probe or overload our servers, or interfere with other players' connections;",
            "deliberately ruin the game for other players;",
            "use the game for anything illegal.",
          ],
        },
        {
          type: "p",
          text: "Rivalry, taunting and war talk between nations are part of the game. Abuse of real people, hate directed at groups, threats, and sexual content are not.",
        },
      ],
    },
    {
      id: "content",
      title: "6. Chat, usernames and content you create",
      blocks: [
        {
          type: "p",
          text: "The game has chat between players. What you write is delivered to the other players in that chat and stored on our servers for the periods set out in the Privacy Policy, so that moderators can review reports. Chat is not private: other players see it, and moderators can read it when handling a report. Do not share personal details in chat.",
        },
        {
          type: "p",
          text: "You keep the rights to what you write. You give us permission to store, display, moderate and, where needed, remove it in order to run the game. You are responsible for what you post. We remove content that breaks these Terms or the law.",
        },
        {
          type: "p",
          text: "If you send us suggestions or ideas, through the game, our website or Discord, we can use them freely, without payment or any obligation to you, and without naming you.",
        },
      ],
    },
    {
      id: "moderation",
      title: "7. How we moderate",
      blocks: [
        { type: "p", text: "Moderation combines automated tools and people:" },
        {
          type: "ul",
          items: [
            "Before a message is delivered, an automated filter on our servers checks it against rate limits, a word list and hate speech patterns. A blocked message is never sent.",
            "When we have it switched on, delivered messages are also classified by an automated service (Google's Gemini), which receives the message and your recent messages in that chat for context. Usernames are checked the same way when you set or change them. A message classified as abusive is deleted and a violation is recorded against your account.",
            "Human moderators review reports from players and act on what they find. Their access to chat history is logged.",
          ],
        },
        {
          type: "p",
          text: "The consequences of chat violations are warnings and temporary mutes. Automated violations lead to a warning first, and to a short mute if you repeat quickly. Mutes applied by moderators are temporary and escalate with each mute you have already received, from hours to months. The record of your violations and mutes stays on your account so that repeat behaviour can be recognised.",
        },
        {
          type: "p",
          text: "Whenever we mute you, remove your content or penalise your account, we tell you in the game what was done and why, and you can contest it as described in section 9.",
        },
      ],
    },
    {
      id: "fair-play",
      title: "8. Fair play enforcement",
      blocks: [
        {
          type: "p",
          text: "Battle actions are validated on our servers as they happen, so a modified client cannot change the outcome of a match. An automated check regularly reviews recent match records for players who land in the same matches far more often than chance allows; this is how match fixing and collusion are detected.",
        },
        {
          type: "p",
          text: "Cheating and collusion are punished in steps. A player is warned first, once. Penalties escalate only when there is new evidence after the warning and with time between steps: resets of rankings and currencies, then a full reset of progress, and finally a permanent ban of the device, which also blocks new accounts created from it. Accounts involved in serious or repeated cheating can be closed. Before applying a reset we save a snapshot of the account, so that a penalty which turns out to be wrong can be reversed. The record of penalties stays on your account.",
        },
        {
          type: "p",
          text: "Account sharing is checked through the records of the devices an account logs in and plays from. The device rule of World War editions (section 3) is applied automatically. In addition, before an edition ends our staff review the leading accounts. Where the records show that an account was played by more than one person, we can remove the medals, rank, titles and prizes obtained that way and exclude the account from that edition's prizes. Repeated account sharing is punished in the steps described above. These decisions are made by a person, not by an automated check.",
        },
        {
          type: "p",
          text: "Every penalty comes with a notice in the game stating what was done and why, and you can contest it as described in section 9.",
        },
      ],
    },
    {
      id: "reporting",
      title: "9. Reporting and appeals",
      blocks: [
        {
          type: "p",
          text: "To report a player or content that breaks these Terms or the law, use the Report button in the game, the [report form on our website](/report), or email [contact@geofastgames.com](mailto:contact@geofastgames.com). Tell us who, what and where. We confirm that we received your report and let you know what we decided, without undue delay. Reports are handled by people, with the help of the tools described above, in good faith and without arbitrariness.",
        },
        {
          type: "p",
          text: "If you think a mute, penalty, ban or content removal was wrong, appeal by email or on Discord within one month. A person who was not involved in the original decision reviews it, and we answer within 14 days. If the decision was wrong, we lift it and, where possible, restore what was lost. Nothing here limits your right to take the matter to a court or to a consumer body.",
        },
      ],
    },
    {
      id: "purchases",
      title: "10. Virtual currencies, items and purchases",
      blocks: [
        {
          type: "p",
          text: "The game has virtual currencies (diamonds, coins and stars) and virtual items such as weapons, skins, upgrades and Battle Pass rewards. Diamonds can be bought with real money through Google Play, the App Store or the Geofast web shop (section 12); coins and stars are earned by playing or exchanged inside the game. Prices are shown in your local currency in the store, on the web shop and in the game before you buy. Diamonds do not expire.",
        },
        {
          type: "p",
          text: "Virtual currencies and items are licensed to you for use in the game. They are not your property, have no value outside the game, cannot be exchanged for real money, goods or services, and cannot be transferred to another account or person. Buying for another player on the web shop (section 12) is the one exception: the purchase goes straight to that player's account.",
        },
        {
          type: "p",
          text: "Purchases are delivered immediately. By buying, you ask us to deliver at once and acknowledge that, once delivery has begun, the statutory 14-day right of withdrawal no longer applies. Otherwise purchases are final, except where the law gives you a right to a refund. Refund requests go to the store you bought from, or for the web shop to Xsolla (section 12), which handles the payment; we never see your payment details.",
        },
        {
          type: "p",
          text: "We can change, rebalance, add or retire virtual currencies and items for valid reasons: keeping the game balanced and fun, fixing bugs, security, or legal requirements. Where a change would significantly affect something you recently paid for, we tell you in advance, and where the law gives you a right to end the agreement and be refunded because of such a change, we honour it. Your statutory rights as a consumer, including the right to a game that works as described, are not affected.",
        },
        {
          type: "p",
          text: "The game has no forced advertising. Where the game offers optional rewarded ads, watching one is your choice, and we can change or remove that offer.",
        },
      ],
    },
    {
      id: "battle-pass",
      title: "11. The Battle Pass",
      blocks: [
        {
          type: "p",
          text: "Bought through Google Play or the App Store, the Battle Pass is a subscription. It renews automatically each month at the price shown in the store until you cancel. You can cancel at any time in your store's subscription settings; the pass then stays active until the end of the period you paid for, and you keep the rewards you claimed. Price changes apply from the next renewal, and the store tells you before they do.",
        },
        {
          type: "p",
          text: "Battle Pass rewards are unlocked by playing during the season; a pass does not by itself grant every reward. Refunds for subscriptions are handled by the store under its rules and the law. On the web shop the Battle Pass is a one-time pass for 30 days instead (section 12).",
        },
      ],
    },
    {
      id: "webshop",
      title: "12. The Geofast web shop",
      blocks: [
        {
          type: "p",
          text: "Diamonds and a 30-day Battle Pass can also be bought outside the game, on the Geofast web shop. The web shop is run by Xsolla, which sells these purchases to you as the seller (merchant of record) under its own [End User License Agreement](https://xsolla.com/eula) and [Refund Policy](https://xsolla.com/refund-policy): it takes the payment, charges the taxes and handles refunds. The Xsolla company that sells to you is named on your receipt. We deliver what you bought to the game account and remain responsible for the game and for what the purchase gives you in it. These Terms apply to it like to any other purchase.",
        },
        {
          type: "p",
          text: "You do not log in to the web shop: you enter a Player Code. Every account has one, shown on the player's profile in the game. The web shop shows the username of the account the code belongs to; check it before you pay. What you buy is delivered to that account, normally within a few minutes: the Battle Pass starts at once, and diamonds wait in the game's Rewards until you claim them. We cannot move a purchase to another account once it has been delivered, so a purchase made for the wrong Player Code stays on that account.",
        },
        {
          type: "p",
          text: "You can buy for another player by entering their Player Code. The purchase then belongs to that player's account like any other purchase, the buyer cannot take it back, and buying it gives the buyer no rights over that account. Only the person who paid can ask Xsolla for a refund. Buying for others must not be used to sell or trade items between players for money.",
        },
        {
          type: "p",
          text: "On the web shop the Battle Pass is a one-time pass for 30 days. It does not renew and you are never charged again for it. Each purchase adds 30 days to the end of the pass you already have. If a Battle Pass subscription from Google Play or the App Store is active when you buy, your 30 days wait and start when that subscription ends; until then the subscription gives you the same benefits.",
        },
        {
          type: "p",
          text: "Purchases are delivered immediately. At checkout Xsolla asks you to agree to immediate delivery and to acknowledge that, once delivery has started, the statutory 14-day right of withdrawal no longer applies. Refunds and payment questions go to Xsolla's support, which your receipt links to, under its Refund Policy and the law. If something you bought has not arrived, contact us with the order or transaction number from your receipt and we will deliver it. Please contact us or Xsolla before asking your bank to reverse a payment. If a payment is refunded or reversed, we may remove from the account what it bought, as far as it has not been used.",
        },
        {
          type: "p",
          text: "The web shop, Google Play and the App Store are the only places to buy diamonds and the Battle Pass. Diamonds or passes obtained through anyone else, such as resellers or account services, can be removed, and the accounts involved can be sanctioned.",
        },
        {
          type: "p",
          text: "If you are under 18, you need the permission of a parent or guardian to buy on the web shop, as for any purchase. The parental controls of Google Play and the App Store do not cover the web shop.",
        },
      ],
    },
    {
      id: "programs",
      title: "13. Referral rewards and the creator program",
      blocks: [
        {
          type: "p",
          text: "The game rewards you when a new player joins with your referral code, and rewards them too. Referral rewards are for genuine new players. Referring yourself, your own other accounts, or accounts created only to collect the reward is not allowed, and rewards obtained that way are removed.",
        },
        {
          type: "p",
          text: "The Geofast web shop has its own referral program. Once you have entered your Player Code there, you get a link to share. When a player who follows it makes their first purchase on the web shop, you both receive a reward in the game, currently 30 diamonds each. The new player's reward comes once, with that first purchase. You collect yours for each such player in the web shop, then claim it in the game. Rewards are free and have no money value: they are not refunded or exchanged, and if the purchase that earned them is refunded or reversed, they can be removed. The rule above against referring yourself, your own other accounts or accounts created to collect the reward applies here too, and the number of rewards per player can be limited. We may change or end the program at any time; rewards already received are kept.",
        },
        {
          type: "p",
          text: "Our creator program rewards players who publish videos about the game: once for a first video, then each time the views of their videos reach a milestone. It runs in the game, in the Creator Hub, where the milestones, rewards and rules are shown; they can change. To take part, you link your social media accounts there and show that each one is yours by placing a text with your Player Code in its public bio. A social media account can be linked to one game account only. Videos count when they are public, are about the game and carry #geofast in their description; the game reads their public view counts itself.",
        },
        {
          type: "p",
          text: "You ask for each reward in the Creator Hub. A member of our staff reviews every request, and we decide in case of doubt. Each reward is given once; a request we decline can be made again later. Follow the rules of every platform you publish on. Rewards claimed with faked views, or with content that breaks these Terms, are refused or removed.",
        },
      ],
    },
    {
      id: "third-parties",
      title: "14. Third-party services",
      blocks: [
        {
          type: "p",
          text: "The game uses Google Play and the App Store for downloads, payments and subscriptions, and Xsolla for the Geofast web shop; Google and Apple for optional sign-in; Google AdMob for optional rewarded ads; and Discord for our community server. Your use of those services is governed by their own terms and privacy policies, which we do not control.",
        },
      ],
    },
    {
      id: "availability",
      title: "15. Availability and changes to the game",
      blocks: [
        {
          type: "p",
          text: "We work to keep the game available, but we cannot promise that it will never be interrupted. Online features can be unavailable during maintenance, because of technical problems, or for reasons outside our control. Offline modes keep working without a connection.",
        },
        {
          type: "p",
          text: "The game is a live service and changes over time: we add, adjust and remove features, weapons, nations, seasons and events to keep it balanced and fresh, to fix problems, for security, and to meet legal requirements. Changes that significantly affect how you can play are announced in the game in advance. Your statutory rights are not affected.",
        },
      ],
    },
    {
      id: "ending",
      title: "16. Ending the agreement",
      blocks: [
        {
          type: "p",
          text: "You can stop playing at any time by uninstalling the game, and you can delete your account in the game, from your profile, or through our [data deletion page](/datadeletion). Deleting your account permanently removes your progress, virtual currencies and items; nothing is refunded for them.",
        },
        {
          type: "p",
          text: "We can suspend or close your account if you seriously or repeatedly break these Terms, or if the law requires it. Except in serious cases, such as cheating, abuse or a legal obligation, we warn you first and give you a chance to respond. We tell you the reason and how to appeal (section 9). Closing an account ends your licence and your access to its virtual currencies and items.",
        },
        {
          type: "p",
          text: "If we ever have to shut the game down, we give at least 30 days' notice in the game and on our website. Virtual currencies and items end with the game. Your statutory rights regarding recent purchases are not affected.",
        },
      ],
    },
    {
      id: "liability",
      title: "17. Our responsibility",
      blocks: [
        {
          type: "p",
          text: "We are responsible to you as the law provides. We do not exclude or limit our liability for death or personal injury caused by our negligence, for fraud, for intentional or grossly negligent conduct, or for anything else that cannot be excluded under the law that protects you as a consumer, including your right to a game that conforms to what was promised.",
        },
        {
          type: "p",
          text: "Beyond that, we are liable only for damage that was foreseeable when you accepted these Terms and that results from our breach of them. The game is free to play and provided as a live service; we are not liable for losses caused by interruptions, by other players' behaviour, or by events outside our reasonable control, except where the law says otherwise.",
        },
        {
          type: "p",
          text: "You are responsible for damage you cause us by breaking these Terms, to the extent the law allows.",
        },
      ],
    },
    {
      id: "privacy",
      title: "18. Privacy",
      blocks: [
        {
          type: "p",
          text: "How we collect and use your data is described in our [Privacy Policy](/privacy). It is not part of these Terms and does not depend on your agreement to them: it tells you what we do and what your rights are.",
        },
      ],
    },
    {
      id: "changes",
      title: "19. Changes to these Terms",
      blocks: [
        {
          type: "p",
          text: "We change these Terms when the game, the law or our services change, or to make them clearer. For changes that affect your rights or how you play, we give at least 30 days' notice in the game before they take effect, and you can stop playing and delete your account before then if you do not agree. Clarifications and corrections that do not affect you take effect when posted. The date at the top tells you when the current version took effect.",
        },
      ],
    },
    {
      id: "law",
      title: "20. Law, disputes and complaints",
      blocks: [
        {
          type: "p",
          text: "These Terms are governed by Belgian law. If you live in another country, you keep the protection of the mandatory consumer law of that country, and you can bring a claim before the courts of the place where you live. We can bring a claim against you only there.",
        },
        {
          type: "p",
          text: "If you have a complaint, contact us first at [contact@geofastgames.com](mailto:contact@geofastgames.com) or on Discord; most things can be sorted out directly. You can also turn to a consumer dispute resolution body in your country; in Belgium that is the Consumer Mediation Service (Consumentenombudsdienst / Service de Médiation pour le Consommateur). These Terms contain no arbitration clause and no class action waiver.",
        },
      ],
    },
    {
      id: "final",
      title: "21. Final provisions",
      blocks: [
        {
          type: "p",
          text: "We contact you through notices in the game, on our website and, if you linked an email address, by email. You contact us at [contact@geofastgames.com](mailto:contact@geofastgames.com); that is also our address for legal notices and our point of contact for authorities.",
        },
        {
          type: "p",
          text: "If a part of these Terms turns out to be invalid, the rest stays in force. If we do not enforce a rule at some point, we can still enforce it later. We may transfer this agreement to a company that takes over the game, provided your rights are not reduced; you may not transfer your account or this agreement. These Terms and the Privacy Policy are the whole agreement between you and us about the game.",
        },
      ],
    },
  ],
};
