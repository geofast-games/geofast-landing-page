import type { PrivacyContent } from "./types";

// Dutch (Belgium). Informal "je", matching the conversational register of the
// English source and common practice in Dutch-language consumer apps and games.
// Game terms follow the game's own Dutch translation: "gevecht" for battle,
// "natie" for nation; "Battle Pass" stays untranslated, as in the game.
export const nl: PrivacyContent = {
  lang: "nl",
  label: "Nederlands",
  pageTitle: "Privacyverklaring | Geofast: Battle of Nations",
  metaDescription:
    "Welke gegevens Geofast: Battle of Nations verzamelt, hoe ze worden gebruikt, met wie ze worden gedeeld en hoe je verwijdering aanvraagt.",
  gameName: "Geofast: Battle of Nations",
  policyName: "Privacyverklaring",
  lastUpdated: "Laatst bijgewerkt: 16 december 2026",
  sectionsLabel: "Onderdelen",
  languageLabel: "Taal",
  legalBasisLabel: "Rechtsgrond:",
  contact: {
    line: "Vragen? Stel ze op Discord. Verzoeken over je gegevens: mail ons.",
    discord: "Vraag het op Discord",
    back: "Terug naar Geofast Games",
  },
  sections: [
    {
      id: "who-we-are",
      title: "Wie we zijn",
      blocks: [
        {
          type: "p",
          text: "Geofast Games is een onafhankelijke gamestudio gevestigd in België. Wij maken *Geofast: Battle of Nations* en beheren deze website. Wij zijn de verwerkingsverantwoordelijke voor de persoonsgegevens die in deze verklaring worden beschreven: wij bepalen wat er wordt verzameld en waarom.",
        },
        {
          type: "p",
          text: "Je bereikt ons via [contact@geofastgames.com](mailto:contact@geofastgames.com). We zijn een studio van twee personen en hebben geen functionaris voor gegevensbescherming aangesteld; via hetzelfde adres bereik je de mensen die verantwoordelijk zijn voor je gegevens.",
        },
        {
          type: "p",
          text: "Deze verklaring geldt voor de game op iOS en Android, voor de website geofastgames.com en voor wat we met je gegevens doen wanneer je iets koopt in de Geofast-webshop. Ze geldt niet voor Discord, de App Store, Google Play, Xsolla (dat de webshop en de betaalpagina's ervan beheert) of andere diensten die je naast de game gebruikt; die hebben hun eigen beleid, waarnaar we linken waar het ter sprake komt.",
        },
      ],
    },
    {
      id: "at-a-glance",
      title: "In een oogopslag",
      blocks: [
        {
          type: "table",
          head: ["Wat", "Waarom", "Hoe lang"],
          rows: [
            [
              "Account: een apparaat-ID, je gebruikersnaam en, als je dat kiest, een e-mailadres met wachtwoord of een aanmelding via Google of Apple",
              "Om je account te beheren en je online te laten spelen",
              "Tot je je account verwijdert; inactieve accounts verwijderen we niet",
            ],
            [
              "Spel: gevechten, ranglijsten, items, aankoopbevestigingen",
              "Om de game, de ranglijsten en je inventaris te laten werken",
              "Tot je je account verwijdert; herhalingen van gevechten 7 dagen, daarna gearchiveerd",
            ],
            [
              "Chatberichten",
              "Om ze te bezorgen en misbruik te modereren",
              "Gevechtschat 30 dagen, daarna verwijderd; andere chat 90 dagen, daarna gearchiveerd",
            ],
            [
              "IP-adres, apparaat-ID, telefoonmodel",
              "Om valsspelen, samenspel en het delen van accounts op te sporen, de één-apparaatregel van de edities van de Wereldoorlog toe te passen en bans af te dwingen",
              "Gevechtsrecords 30 dagen en record van de eerste start 90 dagen, daarna gearchiveerd; inlogrecords 90 dagen, daarna verwijderd; records van het aanmaken van accounts één jaar, daarna verwijderd; de apparaat-ID blijft bij je account; een banrecord blijft tot we de ban opheffen",
            ],
            [
              "Webshopbestellingen: Spelerscode, wat er is gekocht, prijs, valuta, land, terugbetalingsstatus",
              "Om aankopen in de webshop te leveren en je te helpen bij vragen",
              "Tot je je account verwijdert",
            ],
            [
              "Programma voor contentmakers, als je meedoet: de socialemedia-accounts die je koppelt, hun openbare video's en aantallen weergaven, je beloningsaanvragen en je berichten aan ons team",
              "Om te controleren dat de accounts van jou zijn, de weergaven van je video's te tellen, je beloningsaanvragen af te handelen en je te antwoorden",
              "Tot je je account verwijdert",
            ],
            [
              "Pushmeldingstoken",
              "Om meldingen te sturen die je kunt uitschakelen",
              "Tot het token niet meer werkt (bijvoorbeeld na het verwijderen van de app) of je je account verwijdert",
            ],
            [
              "Analysegebeurtenissen over hoe je speelt",
              "Om speelpatronen te begrijpen en problemen op te lossen",
              "400 dagen, daarna gearchiveerd",
            ],
            [
              "Advertentie-ID, uitgelezen door de software van Google AdMob",
              "Om beloningsadvertenties te laden en te tonen die je kunt kiezen te bekijken",
              "Naar Google gestuurd bij het starten van de game en bij het laden van een advertentie; wij slaan ze niet op; het beleid van AdMob geldt",
            ],
          ],
        },
        { type: "lead", text: "Vier dingen die je moet weten voordat je verder leest" },
        {
          type: "ul",
          items: [
            "Chat is niet privé. Berichten worden tot 30 dagen (gevechtschat) of 90 dagen (andere chat) bewaard zodat moderators meldingen kunnen bekijken; elk bericht gaat door een automatisch filter, en wanneer we die functie inschakelen, worden berichten ook geclassificeerd door de Gemini-dienst van Google.",
            "We registreren je IP-adres en een apparaat-ID wanneer je inlogt en wanneer je speelt, om valsspelen en het delen van accounts op te sporen en bans te laten standhouden.",
            "Onze servers staan in Frankfurt, Duitsland. Enkele leveranciers die we gebruiken (Google, Apple, Xsolla, Discord, ScrapeCreators) verwerken gegevens buiten de Europese Unie.",
            "Records die uit onze live database verlopen (chat behalve gevechtschat, gevechtsrecords, analysegegevens en meer) worden in Frankfurt gearchiveerd in plaats van vernietigd. Zie 'Hoe lang we gegevens bewaren'.",
          ],
        },
      ],
    },
    {
      id: "account",
      title: "Je account",
      blocks: [
        {
          type: "p",
          text: "Wanneer je voor het eerst online speelt, maken we een account voor je aan en koppelen we het aan een ID die op je apparaat wordt aangemaakt. Meer is er niet nodig om te spelen, en je hoeft ons nooit je naam te geven.",
        },
        {
          type: "p",
          text: "Je kiest een gebruikersnaam, die andere spelers kunnen zien. Daarnaast slaan we op wat de game nodig heeft om voor jou te werken: je voortgang, je instellingen en vrienden, en de versie van de game die je gebruikt.",
        },
        {
          type: "p",
          text: "Wil je je voortgang op meerdere apparaten behouden, dan kun je een e-mailadres met wachtwoord toevoegen of je aanmelden met Google of Apple. Wachtwoorden worden gehasht opgeslagen, wat betekent dat wij ze niet kunnen lezen. Van Google of Apple ontvangen we alleen wat nodig is om het account te koppelen, en je e-mailadres gebruiken we om het account te beveiligen, het wachtwoord te resetten en je af en toe nieuws over de game te sturen (zie Nieuws per e-mail).",
        },
        {
          type: "p",
          text: "De apparaat-ID is vereist om online te spelen. Alles daarbuiten is optioneel.",
        },
        { type: "basis", text: "uitvoering van onze overeenkomst met jou (het aanbieden van de game)." },
      ],
    },
    {
      id: "gameplay",
      title: "Spel, voortgang en aankopen",
      blocks: [
        {
          type: "p",
          text: "Om onlinegevechten, ranglijsten en je inventaris te laten werken, slaan we je spelvoortgang op: gevechtsresultaten, ranglijstposities, de items en valuta die je bezit, en je voortgang in events en seizoenen. Je recente gevechten worden bewaard als geschiedenis; herhalingen van gevechten verlaten de live database na 7 dagen en worden gearchiveerd.",
        },
        {
          type: "p",
          text: "Betalingen worden volledig afgehandeld door Google Play, de App Store of, in de webshop, Xsolla (zie Aankopen in de webshop). Wij zien je kaart- of bankgegevens nooit. De store laat ons weten wat je hebt gekocht, en we slaan die bevestiging op en, voor de Battle Pass, de status van het abonnement, zodat we items kunnen leveren, aankopen kunnen herstellen en je kunnen helpen bij vragen.",
        },
        {
          type: "basis",
          text: "uitvoering van onze overeenkomst met jou. Aankoopgegevens die we voor de boekhouding moeten bewaren, bewaren we op grond van onze wettelijke verplichtingen.",
        },
      ],
    },
    {
      id: "webshop",
      title: "Aankopen in de webshop",
      blocks: [
        {
          type: "p",
          text: "In de Geofast-webshop, die door Xsolla wordt beheerd, vul je een Spelerscode in in plaats van je aan te melden. Xsolla stuurt ons de code, en wij antwoorden of die bij een account hoort en, zo ja, met de gebruikersnaam van dat account, die de webshop toont zodat de koper kan controleren of die klopt. Dat gebeurt ook wanneer iemand iets voor jou koopt: iedereen die je Spelerscode heeft, kan je gebruikersnaam zien, zoals andere spelers dat in de game al kunnen.",
        },
        {
          type: "p",
          text: "Xsolla treedt bij deze aankopen op als verkoper en handelt de betaling af als zelfstandige verwerkingsverantwoordelijke, onder zijn eigen [privacybeleid](https://xsolla.com/privacypolicy). Wij zien je kaart- of bankgegevens nooit. Na een betaling laat Xsolla ons de Spelerscode weten, wat er is gekocht, de prijs, de valuta en het land, de bestel- en transactienummers en later of de betaling is terugbetaald. Zijn berichten bevatten ook het IP-adres en de postcode van de koper; die bewaren wij niet. We bewaren het bestelrecord bij het account waaraan de aankoop is geleverd, zodat we de aankoop kunnen leveren, je kunnen helpen bij vragen en terugbetalingen kunnen afhandelen.",
        },
        {
          type: "basis",
          text: "uitvoering van onze overeenkomst met jou (het leveren van wat je hebt gekocht); bij een aankoop die iemand voor jou heeft gedaan, ons gerechtvaardigd belang om die aan je account te leveren.",
        },
      ],
    },
    {
      id: "chat",
      title: "Chat en moderatie",
      blocks: [
        {
          type: "p",
          text: "De game heeft chat tussen spelers. Berichten worden bezorgd bij de andere spelers in die chat en opgeslagen op onze servers: chat binnen een gevecht 30 dagen, waarna hij wordt verwijderd; alle andere chat 90 dagen, waarna hij wordt gearchiveerd (zie 'Hoe lang we gegevens bewaren'). We bewaren ze zodat moderators meldingen van misbruik of valsspelen kunnen onderzoeken. Elke raadpleging door een moderator wordt gelogd.",
        },
        {
          type: "p",
          text: "Moderatie werkt in drie stappen. Ten eerste gaat elk bericht vóór bezorging door een automatisch filter op onze servers (snelheidslimieten, een woordenlijst en patronen van haatspraak); een geblokkeerd bericht wordt nooit verstuurd. Ten tweede worden bezorgde berichten, wanneer we die functie inschakelen, ook geclassificeerd door de Gemini-dienst van Google, die het bericht en je recente berichten in die chat als context ontvangt. Gebruikersnamen worden door Gemini gecontroleerd wanneer je ze instelt of wijzigt. Een bericht dat Gemini als beledigend classificeert, wordt verwijderd en er wordt een overtreding geregistreerd. Ten derde handelen menselijke moderators meldingen af.",
        },
        {
          type: "p",
          text: "Overtredingen leiden tot waarschuwingen en tijdelijke chatblokkeringen, zoals beschreven in onze [gebruiksvoorwaarden](/termsofservice). Het record van je overtredingen en blokkeringen blijft bij je account zodat herhaald gedrag herkend kan worden. Deze automatische stappen raken alleen je mogelijkheid om te chatten. Vind je dat een beslissing onterecht was, mail ons dan of vraag het op Discord; een mens bekijkt het dan.",
        },
        {
          type: "p",
          text: "Deel geen persoonlijke gegevens in de chat. Andere spelers kunnen zien wat je schrijft.",
        },
        {
          type: "basis",
          text: "ons gerechtvaardigd belang om de game veilig en eerlijk te houden voor iedereen die hem speelt.",
        },
      ],
    },
    {
      id: "fair-play",
      title: "Fair play en beveiliging",
      blocks: [
        {
          type: "p",
          text: "Valsspelen verpest een competitieve game voor iedereen. Daarom bewaren we een kleine hoeveelheid technische gegevens om het op te sporen en bans te laten standhouden:",
        },
        {
          type: "ul",
          items: [
            "Bij de eerste start van de game registreren we je apparaat-ID, telefoonmodel, platform en IP-adres, samen met de stappen van de tutorial die je voltooit. Dit record verlaat de live database na 90 dagen en wordt gearchiveerd.",
            "Van elk onlinegevecht registreren we welke accounts meededen, met hun apparaat-ID en IP-adres. Een automatische controle doorzoekt regelmatig recente records op paren spelers die veel vaker in dezelfde gevechten terechtkomen dan het toeval toelaat. Onze medewerkers gebruiken deze records ook om na te gaan of op een account vanaf meerdere apparaten of door meerdere personen wordt gespeeld, wat onze gebruiksvoorwaarden niet toestaan. Gevechtsrecords verlaten de live database na 30 dagen en worden gearchiveerd.",
            "Telkens wanneer je account inlogt, registreren we het tijdstip, je apparaat-ID, telefoonmodel, platform en IP-adres. We gebruiken dit record om de in onze gebruiksvoorwaarden vastgelegde één-apparaatregel van de edities van de Wereldoorlog toe te passen, om na te gaan of een account door meer dan één persoon wordt gebruikt, en om verzoeken te controleren om een account naar een nieuw apparaat over te zetten. Het wordt na 90 dagen verwijderd.",
            "Wanneer een account wordt aangemaakt, registreren we het tijdstip en de apparaat-ID van het apparaat waarop het is aangemaakt. We gebruiken dit record om te beperken hoeveel nieuwe accounts op één apparaat kunnen worden aangemaakt. Het wordt na één jaar verwijderd.",
            "Vastgesteld valsspelen leidt tot straffen, tot en met een ban, zoals beschreven in onze [gebruiksvoorwaarden](/termsofservice). De strafgeschiedenis blijft bij je account, en je kunt elke straf door een mens laten beoordelen.",
            "Een apparaatban blokkeert ook nieuwe accounts vanaf dat apparaat. Banrecords hebben geen einddatum; we verwijderen ze wanneer een beoordeling aantoont dat de ban onterecht was.",
          ],
        },
        {
          type: "p",
          text: "Acties in een gevecht worden op onze servers gecontroleerd terwijl ze gebeuren; daar zijn geen gegevens buiten het gevecht zelf voor nodig. We gebruiken je IP-adres niet om je locatie te bepalen. Wanneer je voor het eerst deelneemt, stelt de game een natie voor op basis van de taal- en regio-instelling van je apparaat; dat uitlezen gebeurt op het apparaat, en je kunt in plaats daarvan elke natie kiezen.",
        },
        {
          type: "basis",
          text: "ons gerechtvaardigd belang om valsspelen, fraude en misbruik te voorkomen en de dienst veilig te houden.",
        },
      ],
    },
    {
      id: "notifications",
      title: "Pushmeldingen",
      blocks: [
        {
          type: "p",
          text: "Als je meldingen toestaat, geeft je apparaat ons een pushtoken, dat we opslaan en gebruiken om je te informeren over gebeurtenissen in de game: dingen die je account, je vrienden en je natie aangaan, nieuwe events en seizoenen, en een herinnering als je een tijdje niet hebt gespeeld.",
        },
        {
          type: "p",
          text: "Meldingen worden bezorgd via Firebase Cloud Messaging (Google) op Android en de Apple Push Notification service op iOS. Je kunt ze op elk moment uitschakelen in de instellingen van je apparaat; dan worden ze niet meer getoond. Het token zelf blijft bewaard tot het ongeldig wordt (bijvoorbeeld wanneer je de game verwijdert) of je je account verwijdert. Bezorgde meldingen bewaren we 30 dagen, daarna worden ze gearchiveerd.",
        },
        {
          type: "basis",
          text: "ons gerechtvaardigd belang om je op de hoogte te houden van je account en de game die je speelt, met een afmelding die één tik kost.",
        },
      ],
    },
    {
      id: "email-news",
      title: "Nieuws per e-mail",
      blocks: [
        {
          type: "p",
          text: "Als je account een e-mailadres heeft, kunnen we je af en toe e-mails over de game sturen: wat er nieuw is, events en seizoenen, cadeaus en aanbiedingen, en een bericht als je een tijd weg bent geweest. Elke e-mail van dit soort bevat een afmeldlink die met één klik werkt; daarna sturen we je geen nieuws meer. Accountmails, zoals het resetten van je wachtwoord, vallen hier niet onder.",
        },
        {
          type: "basis",
          text: "ons gerechtvaardigd belang om je op de hoogte te houden van de game die je speelt, met een afmeldmogelijkheid in elke e-mail.",
        },
      ],
    },
    {
      id: "ads",
      title: "Optionele beloningsadvertenties",
      blocks: [
        {
          type: "p",
          text: "De game heeft geen gedwongen advertenties: niets onderbreekt een gevecht of een menu. De shop biedt beloningsadvertenties aan die alleen afspelen wanneer je erop tikt, in ruil voor spelvaluta.",
        },
        {
          type: "p",
          text: "Advertenties worden geleverd door Google AdMob. De software daarvan maakt deel uit van de game, start ermee op en laadt op de achtergrond een advertentie zodat er een klaarstaat als je tikt. Op dat moment ontvangt AdMob, of je ooit een advertentie bekijkt of niet, je advertentie-ID en een globale locatie afgeleid van je IP-adres; bekijk je er een, dan ook hoe je ermee omging. Op iOS vraagt het systeem bij de eerste start je toestemming voordat de advertentie-ID voor tracking wordt gebruikt; op Android kun je de advertentie-ID resetten of verwijderen in de instellingen van je apparaat. Wat Google met deze gegevens doet, staat in zijn [privacybeleid](https://policies.google.com/privacy).",
        },
        {
          type: "basis",
          text: "je toestemming, gegeven via de toestemmings- en advertentie-instellingen van je apparaat, die je daar op elk moment kunt intrekken.",
        },
      ],
    },
    {
      id: "analytics",
      title: "Analyse",
      blocks: [
        {
          type: "p",
          text: "Om te begrijpen hoe de game wordt gespeeld en om problemen te vinden, stuurt de game gebeurtenissen naar onze eigen servers: begin en einde van een sessie, gespeelde en afgeronde gevechten, voortgang in de tutorial, aankopen in de shop, geopende meldingen, fouten en, op Android, de store-verwijzing waarmee je bij de game kwam. Elke gebeurtenis bevat je account-ID, apparaat-ID, platform, telefoonmodel en gameversie. We gebruiken geen Google Analytics, Firebase Analytics of een andere analysedienst van derden. Crashrapporten bereiken ons via Google Play en de App Store onder hun eigen beleid.",
        },
        {
          type: "p",
          text: "Analysegebeurtenissen worden 400 dagen bewaard. Statistieken die eruit zijn afgeleid, bevatten geen persoonsgegevens en worden onbeperkt bewaard.",
        },
        {
          type: "basis",
          text: "ons gerechtvaardigd belang om de game te verbeteren en goed te laten draaien.",
        },
      ],
    },
    {
      id: "creator-program",
      title: "Programma voor contentmakers",
      blocks: [
        {
          type: "p",
          text: "Het programma voor contentmakers is optioneel. Als je eraan deelneemt in de Creator Hub van de game, bewaren we dat je bent toegetreden en de socialemedia-accounts die je koppelt: het platform (TikTok, YouTube, Instagram, Facebook of een ander), de naam van het account en de link ernaar. Om te controleren dat een account van jou is, lezen we de openbare bio ervan en zoeken we daarin je Spelerscode. De biotekst die we hebben gelezen bewaren we alleen als de code er niet in staat, zodat jij en ons team kunnen zien wat er is gelezen. Een geverifieerd account blijft gereserveerd voor je game-account, ook nadat je het hebt verwijderd, zodat geen andere speler het kan gebruiken.",
        },
        {
          type: "p",
          text: "Voor je geverifieerde accounts lezen we de openbare lijst met video's en bewaren we van elke video die sinds 24 januari 2026 is geplaatst de identificatie, de link, de datum, het openbare aantal weergaven en of de beschrijving de game noemt of #geofast bevat. We lezen alleen wat openbaar is en vragen nooit om de inloggegevens van je socialemedia-accounts. Het uitlezen gebeurt via de openbare pagina's van de platforms, de API-diensten van YouTube (het [privacybeleid](https://policies.google.com/privacy) van Google is van toepassing) en een uitleesdienst, ScrapeCreators, die de naam of link van het uit te lezen account ontvangt.",
        },
        {
          type: "p",
          text: "Wanneer je een beloning aanvraagt, ziet ons team je gebruikersnaam, je geverifieerde accounts, de getelde weergaven en de beloningen die je al hebt ontvangen, en beslist het. Je kunt ons team ook schrijven vanuit de Creator Hub. Je berichten gaan door hetzelfde automatische filter als de chat, en je berichten en de antwoorden van ons team worden vertaald door een geautomatiseerde dienst (Gemini van Google), die de tekst ervan ontvangt. Aanvragen en berichten bereiken ons team in een privékanaal van onze Discord-server, onder het [privacybeleid van Discord](https://discord.com/privacy).",
        },
        {
          type: "p",
          text: "Andere spelers kunnen op je profiel je makersbadge zien en daarbij je geverifieerde accounts en getelde weergaven; een schakelaar in de Creator Hub verbergt de accounts en de weergaven. We bewaren de gegevens van het programma voor contentmakers tot je je account verwijdert.",
        },
        {
          type: "basis",
          text: "uitvoering van onze overeenkomst met jou (het uitvoeren van het programma waaraan je hebt gekozen deel te nemen) en ons gerechtvaardigd belang om misbruik van de beloningen ervan te voorkomen.",
        },
      ],
    },
    {
      id: "support",
      title: "Support en community",
      blocks: [
        {
          type: "p",
          text: "Als je ons mailt, bewaren we de correspondentie zolang de afhandeling duurt.",
        },
        {
          type: "p",
          text: "Onze Discord-server draait op Discord onder het [privacybeleid van Discord](https://discord.com/privacy). Moderators daar kunnen de chatgeschiedenis in de game raadplegen om meldingen af te handelen, zoals beschreven onder 'Chat en moderatie'.",
        },
        {
          type: "basis",
          text: "uitvoering van onze overeenkomst met jou (support) en ons gerechtvaardigd belang om een community rond de game te onderhouden.",
        },
      ],
    },
    {
      id: "sharing",
      title: "Met wie we gegevens delen",
      blocks: [
        {
          type: "p",
          text: "We verkopen geen persoonsgegevens en delen ze niet met datahandelaren. De onderstaande bedrijven verwerken gegevens in onze opdracht of ontvangen ze omdat de game zo werkt:",
        },
        {
          type: "table",
          head: ["Leverancier", "Waarvoor", "Waar"],
          rows: [
            ["DigitalOcean", "Hosting van onze gameservers en database", "Frankfurt, Duitsland"],
            [
              "Gcore",
              "Content delivery network dat een deel van het gameverkeer naar onze servers leidt; het ziet je IP-adres onderweg",
              "Edge-servers wereldwijd; het bedrijf is gevestigd in Luxemburg",
            ],
            [
              "Google Cloud Storage",
              "Archief van verlopen records (zie 'Hoe lang we gegevens bewaren')",
              "Frankfurt, Duitsland",
            ],
            [
              "Google (Gemini API)",
              "Classificatie van gebruikersnamen en, wanneer ingeschakeld, chatberichten; vertaling van berichten tussen jou en ons team in het programma voor contentmakers",
              "Wereldwijd: Google legt zich voor deze API niet vast op een regio",
            ],
            ["Google AdMob", "Beloningsadvertenties die je kunt kiezen te bekijken", "Verenigde Staten"],
            ["Google Firebase Cloud Messaging", "Bezorging van pushmeldingen op Android", "Verenigde Staten"],
            ["Apple Push Notification service", "Bezorging van pushmeldingen op iOS", "Verenigde Staten"],
            ["Zoho Mail", "Onze e-mail, inclusief e-mails om je wachtwoord te resetten", "Europese Unie"],
            ["Zoho Campaigns", "Het versturen van de e-mails met nieuws over de game", "Europese Unie"],
            [
              "Google Play en de App Store",
              "Aanmelden, betalingen, abonnementen en crashrapporten",
              "Onder hun eigen beleid",
            ],
            [
              "Xsolla",
              "Verkoper en betaalverwerker van de Geofast-webshop, als zelfstandige verwerkingsverantwoordelijke; ontvangt de gebruikersnaam bij een Spelerscode die daar wordt ingevuld",
              "Verenigde Staten en andere landen, onder zijn eigen beleid",
            ],
            [
              "Discord",
              "Privékanaal van het team waar aanvragen en berichten van het programma voor contentmakers worden afgehandeld",
              "Verenigde Staten en andere landen, onder zijn eigen beleid",
            ],
            [
              "ScrapeCreators",
              "Uitlezen van de openbare bio en videolijst van socialemedia-accounts die in het programma voor contentmakers zijn gekoppeld; ontvangt de naam of link van het account",
              "Verenigde Staten",
            ],
          ],
        },
        {
          type: "p",
          text: "Elk van deze leveranciers is contractueel verplicht je gegevens minstens zo goed te beschermen als deze verklaring beschrijft en ze alleen te gebruiken voor het genoemde doel. Andere spelers zien je gebruikersnaam, je profiel in de game en wat je in de chat schrijft. Aan overheden geven we gegevens alleen wanneer de wet dat vereist.",
        },
      ],
    },
    {
      id: "storage",
      title: "Waar je gegevens worden opgeslagen",
      blocks: [
        {
          type: "p",
          text: "Onze servers, database en back-ups worden gehost in Frankfurt, Duitsland, en ons archief van verlopen records staat in een Google Cloud Storage-bucket in dezelfde stad. Je gegevens blijven in de Europese Unie, behalve waar een hierboven genoemde leverancier ze in de Verenigde Staten verwerkt of, voor de Gemini API, waar Google die ook draait. Voor die doorgiften steunen we op de standaardcontractbepalingen van de Europese Commissie en, waar de leverancier gecertificeerd is, op het EU-VS-kader voor gegevensbescherming (Data Privacy Framework).",
        },
      ],
    },
    {
      id: "retention",
      title: "Hoe lang we gegevens bewaren",
      blocks: [
        {
          type: "table",
          head: ["Gegevens", "Bewaard"],
          rows: [
            ["Account, voortgang, inventaris, vrienden, aankoopbevestigingen, webshopbestellingen", "Tot je je account verwijdert"],
            [
              "Programma voor contentmakers: gekoppelde socialemedia-accounts, video's en aantallen weergaven, beloningsaanvragen, berichten",
              "Tot je je account verwijdert",
            ],
            [
              "Geschiedenis van chatovertredingen en chatblokkeringen, geschiedenis van straffen voor samenspel",
              "Levensduur van het account (de blokkeringen zelf zijn tijdelijk)",
            ],
            ["Apparaatbans", "Tot we ze opheffen"],
            ["Analysegebeurtenissen", "400 dagen, daarna gearchiveerd"],
            ["Chat behalve gevechtschat, inclusief privéberichten", "90 dagen, daarna gearchiveerd"],
            [
              "Transactiegeschiedenis van munten en XP",
              "90 dagen (XP-geschiedenis: 90 dagen na je laatste activiteit), daarna gearchiveerd",
            ],
            ["Record van de eerste start met IP-adres en telefoonmodel", "90 dagen, daarna gearchiveerd"],
            ["Inlogrecords met IP-adres, apparaat-ID en telefoonmodel", "90 dagen, daarna verwijderd"],
            ["Records van het aanmaken van accounts met apparaat-ID", "Eén jaar, daarna verwijderd"],
            [
              "Een verzoek om je account te verwijderen, met de datum ervan",
              "Tot het account 14 dagen later wordt verwijderd, of tot je het account behoudt",
            ],
            [
              "Deelnemersrecords per gevecht met IP-adres en apparaat-ID",
              "30 dagen, daarna gearchiveerd",
            ],
            ["Bezorgde meldingen, dagelijkse voortgang", "30 dagen, daarna gearchiveerd"],
            ["Gevechtschat", "30 dagen, daarna verwijderd"],
            ["Herhalingen van gevechten", "7 dagen, daarna gearchiveerd"],
            ["Gebeurtenissen bij het bladeren in de shop", "3 dagen, daarna verwijderd"],
          ],
        },
        {
          type: "p",
          text: "Rijen met 'daarna gearchiveerd' worden gekopieerd naar een archief in Frankfurt voordat ze de live database verlaten. We gebruiken het archief voor statistieken en om misbruik uit het verleden te onderzoeken; de toegang is beperkt tot de twee ontwikkelaars, en niets erin is bereikbaar vanuit de game. We bewaren gearchiveerde records zolang ze voor die doelen nodig zijn en verwijderen ze wanneer dat niet meer zo is.",
        },
        {
          type: "p",
          text: "Wanneer je je account in de game verwijdert, wordt het 14 dagen na je verzoek verwijderd, tenzij je in die tijd inlogt en ervoor kiest het te behouden. Zodra je account verwijderd is, verwijderen we je persoonsgegevens binnen 30 dagen uit de live systemen. We behouden gegevens die we wettelijk moeten bewaren, zoals aankoopgegevens voor de boekhouding, en statistieken die jou niet meer identificeren.",
        },
      ],
    },
    {
      id: "legal-bases",
      title: "Onze rechtsgronden op een rij",
      blocks: [
        {
          type: "p",
          text: "Onder de AVG hebben we voor alles wat we met je gegevens doen een rechtsgrond nodig. De onze zijn:",
        },
        {
          type: "ul",
          items: [
            "**Overeenkomst**: het beheren van je account, de game, je aankopen en support. Zonder deze gegevens is er geen game om te spelen.",
            "**Gerechtvaardigd belang**: het voorkomen van valsspelen en misbruik, het modereren van chat, het beveiligen van de dienst, begrijpen hoe de game wordt gespeeld en je informeren over je account. Ons belang is een eerlijke, veilige, werkende game; we houden de gegevens minimaal en kortlevend, en je kunt op elk moment bezwaar maken.",
            "**Toestemming**: gepersonaliseerde advertenties in beloningsadvertenties, gegeven via de instellingen van je apparaat en daar in te trekken.",
            "**Wettelijke verplichting**: het bewaren van boekhoudkundige gegevens en het beantwoorden van rechtmatige verzoeken van overheden.",
          ],
        },
      ],
    },
    {
      id: "rights",
      title: "Je rechten",
      blocks: [
        { type: "p", text: "Je hebt het recht om:" },
        {
          type: "ul",
          items: [
            "**inzage** te krijgen in de persoonsgegevens die we over je hebben en er een kopie van te ontvangen;",
            "onjuiste gegevens te laten **corrigeren**;",
            "je account en gegevens te laten **verwijderen**;",
            "je gegevens te **ontvangen** in een overdraagbaar, machineleesbaar formaat;",
            "**bezwaar** te maken tegen verwerking op basis van onze gerechtvaardigde belangen en de verwerking te laten **beperken** terwijl we het onderzoeken;",
            "je **toestemming in te trekken** voor advertenties, op elk moment in de instellingen van je apparaat, en meldingen op dezelfde manier uit te schakelen.",
          ],
        },
        {
          type: "p",
          text: "Om een recht uit te oefenen, mail je naar [contact@geofastgames.com](mailto:contact@geofastgames.com) vanaf het adres dat aan je account is gekoppeld, of, als je account geen e-mailadres heeft, geef je ons je gebruikersnaam en bevestigen we via de game dat het om jou gaat. Verwijderverzoeken kun je ook starten via onze [pagina voor gegevensverwijdering](/datadeletion). We antwoorden binnen een maand.",
        },
        {
          type: "p",
          text: "Vind je dat we onrechtmatig met je gegevens omgaan, dan kun je een klacht indienen bij de Belgische Gegevensbeschermingsautoriteit (Autorité de protection des données), Drukpersstraat 35, 1000 Brussel, [gegevensbeschermingsautoriteit.be](https://www.gegevensbeschermingsautoriteit.be), of bij de autoriteit van het land waar je woont.",
        },
      ],
    },
    {
      id: "children",
      title: "Kinderen",
      blocks: [
        {
          type: "p",
          text: "*Geofast: Battle of Nations* is niet gericht op kinderen onder de 13, en we verzamelen niet bewust persoonsgegevens van hen. In België is 13 de leeftijd waarop je zelf toestemming kunt geven voor onlinediensten. De game draagt in elke store een leeftijdsclassificatie die de onlinechat en de optionele aankopen weerspiegelt; ouders kunnen via het ouderlijk toezicht van Google Play en de App Store aankopen beperken en bepalen welke apps een kind mag installeren. Dat toezicht geldt niet voor de Geofast-webshop, waar iedereen die een Spelerscode kent voor dat account kan kopen.",
        },
        {
          type: "p",
          text: "Denk je dat een kind onder de 13 een account heeft, mail ons dan en we verwijderen het.",
        },
      ],
    },
    {
      id: "security",
      title: "Beveiliging",
      blocks: [
        {
          type: "p",
          text: "Al het verkeer tussen de game, deze website en onze servers is versleuteld (TLS). Wachtwoorden worden gehasht. De database is niet bereikbaar vanaf het internet. Toegang tot servers en gegevens is beperkt tot de twee ontwikkelaars; moderators zien de chatgeschiedenis alleen via een tool die elke raadpleging logt. Geen enkel systeem is perfect veilig; als we ooit kennis krijgen van een inbreuk die je gegevens raakt, laten we het jou en de autoriteit weten zoals de wet vereist.",
        },
      ],
    },
    {
      id: "website",
      title: "Deze website",
      blocks: [
        {
          type: "p",
          text: "geofastgames.com plaatst geen cookies en gebruikt geen tracking- of analysescripts. Drie dingen verlaten je browser bij een bezoek: het lettertype van de pagina wordt geladen van Google Fonts, waardoor Google je IP-adres ziet; het ledenaantal van onze Discord wordt opgehaald via de openbare API van Discord; en de livestatistieken komen van onze eigen server. Links naar de app stores dragen een campagnetag zodat we zien dat een download van deze site kwam; die identificeert de site, niet jou. De webshop op shop.geofastgames.com wordt beheerd door Xsolla en valt niet onder deze alinea: daar gelden het privacy- en cookiebeleid van Xsolla.",
        },
        {
          type: "p",
          text: "Wanneer je ons via een formulier op deze site een suggestie, een bugmelding, een melding over een vertaling of een melding over een speler stuurt, slaan we op wat je hebt ingevuld, de screenshots die je hebt bijgevoegd, het tijdstip, de taal van je browser en een gehashte vorm van je IP-adres op onze eigen server in de EU. We gebruiken dit om je bericht te lezen en op te volgen en om misbruik van de formulieren te beperken. Je gebruikersnaam en e-mailadres zijn optioneel; geef ze alleen op als je wilt dat we kunnen antwoorden. Formulierinzendingen worden na twaalf maanden verwijderd.",
        },
      ],
    },
    {
      id: "changes",
      title: "Wijzigingen van deze verklaring",
      blocks: [
        {
          type: "p",
          text: "Wanneer we veranderen hoe we met gegevens omgaan, werken we deze pagina en de datum bij, en bij belangrijke wijzigingen laten we het je weten in de game.",
        },
      ],
    },
  ],
};
