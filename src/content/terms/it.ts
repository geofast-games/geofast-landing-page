import type { TermsContent } from "./types";

// Italian. Informal "tu" throughout, as in the Italian privacy policy and the
// game's Italian translation. Guillemets for quotations. The document is
// called "Termini di servizio", the term the privacy policy links to; the
// privacy policy is "Informativa sulla privacy", as it names itself. Legal
// vocabulary follows the official Italian text of the Consumer Rights
// Directive and the Digital Content Directive: "diritto di recesso",
// "conformita", "norme imperative a tutela dei consumatori", "colpa grave",
// "responsabilita", "foro del luogo in cui risiedi". Game terms follow the
// game: "battaglia", "nazione", "chat", "monete", "diamanti", "stelle",
// "stagione", "classifiche", "armi", "skin", "codice di riferimento";
// "Battle Pass" stays untranslated, as in the game. As in the privacy policy,
// cheating is "imbrogli", a mute a "silenziamento", a ban a "blocco", a
// report a "segnalazione".
export const it: TermsContent = {
  lang: "it",
  label: "Italiano",
  pageTitle: "Termini di servizio | Geofast: Battle of Nations",
  metaDescription:
    "Le regole per giocare a Geofast: Battle of Nations: account, condotta, moderazione e reclami, acquisti, Battle Pass e negozio online, modifiche e i tuoi diritti.",
  gameName: "Geofast: Battle of Nations",
  docName: "Termini di servizio",
  lastUpdated: "Ultimo aggiornamento: 17 dicembre 2026",
  sectionsLabel: "Sezioni",
  languageLabel: "Lingua",
  contact: {
    line: "Domande? Chiedi su Discord. Richieste sui tuoi dati: scrivici un'e-mail.",
    discord: "Chiedi su Discord",
    back: "Torna a Geofast Games",
  },
  sections: [
    {
      id: "who-we-are",
      title: "1. Chi siamo e cosa disciplinano questi Termini",
      blocks: [
        {
          type: "p",
          text: "Questi Termini di servizio sono il contratto tra te e Geofast Games, uno studio di videogiochi indipendente con sede in Belgio, per *Geofast: Battle of Nations* (il gioco), il sito web geofastgames.com e il negozio online di Geofast. Puoi contattarci a [contact@geofastgames.com](mailto:contact@geofastgames.com).",
        },
        {
          type: "p",
          text: "Creando un account o giocando, accetti questi Termini. Se non sei d'accordo con essi, non giocare. La nostra [Informativa sulla privacy](/privacy) spiega cosa facciamo con i tuoi dati; è un documento separato e si applica insieme a questi Termini.",
        },
        {
          type: "p",
          text: "Su iOS l'app ti è concessa in licenza secondo il contratto di licenza standard per l'utente finale di Apple, che regola l'uso dell'app in sé. Questi Termini regolano il servizio di gioco, il tuo account e il modo in cui giochi con gli altri. Dove i due si sovrappongono, il contratto di Apple si applica alla licenza dell'app e questi Termini a tutto il resto.",
        },
        {
          type: "p",
          text: "Questi Termini sono redatti in inglese. Le traduzioni sono fornite per comodità; se una traduzione differisce dal testo inglese, prevale il testo inglese.",
        },
      ],
    },
    {
      id: "who-can-play",
      title: "2. Chi può giocare",
      blocks: [
        {
          type: "p",
          text: "Devi avere almeno 13 anni per giocare. Se hai meno di 18 anni, ti serve il permesso di un genitore o tutore per giocare e per fare qualsiasi acquisto, e giocando confermi di averlo. Genitori e tutori sono responsabili di ciò che i minori a loro affidati fanno nel gioco e degli acquisti effettuati tramite il loro account dello store. Il controllo parentale di Google Play e dell'App Store può limitare acquisti e download; non si applica al negozio online di Geofast (sezione 12).",
        },
        {
          type: "p",
          text: "Le classificazioni per età del gioco negli store riflettono il fatto che contiene una chat tra giocatori e acquisti facoltativi.",
        },
      ],
    },
    {
      id: "account",
      title: "3. Il tuo account",
      blocks: [
        {
          type: "p",
          text: "Quando giochi online per la prima volta, il gioco crea un account collegato al tuo dispositivo. Puoi collegare un indirizzo e-mail con password, oppure un accesso Google o Apple, per conservare i tuoi progressi su più dispositivi. Tieni per te le tue credenziali: tutto ciò che viene fatto tramite il tuo account è responsabilità tua, e devi avvisarci subito se pensi che qualcun altro lo stia usando.",
        },
        {
          type: "p",
          text: "Solo un dispositivo alla volta può essere connesso a un account. Connettersi da un nuovo dispositivo disconnette il precedente.",
        },
        {
          type: "p",
          text: "Se perdi o ripristini il tuo dispositivo senza aver collegato un indirizzo e-mail o un accesso Google o Apple, non abbiamo modo di confermare che l'account sia tuo, e non può essere ripristinato. Collega il tuo account se i tuoi progressi ti stanno a cuore.",
        },
        {
          type: "p",
          text: "Un account è per una sola persona. Lasciar giocare chiunque altro sul tuo account, o giocare sull'account di qualcun altro, non è consentito, chiunque sia (un amico, un familiare, un compagno di squadra o un servizio a pagamento) e qualunque dispositivo venga usato, perché dà un vantaggio sleale nelle classifiche. Avere più di un account è consentito, purché nessuno di essi sia usato per ottenere un vantaggio sleale, truccare le partite o aggirare una sanzione su un altro account. Gli account e ciò che contengono non possono essere venduti, comprati, scambiati o ceduti.",
        },
        {
          type: "p",
          text: "Le edizioni della Guerra Mondiale hanno una regola più severa sui dispositivi, affinché la classifica di un'edizione mostri ciò che ha fatto un solo giocatore. Non appena il tuo account vince la sua prima medaglia in un'edizione, il dispositivo su cui è stata vinta diventa il dispositivo dell'account per quell'edizione. Fino alla fine dell'edizione, l'account non può essere aperto da nessun altro dispositivo. Prima della tua prima medaglia di un'edizione, e di nuovo dall'inizio dell'edizione successiva, puoi usare qualsiasi dispositivo.",
        },
        {
          type: "p",
          text: "Se il tuo dispositivo viene smarrito, si rompe o viene sostituito durante un'edizione, o se hai un altro valido motivo per cambiare dispositivo, scrivici a [contact@geofastgames.com](mailto:contact@geofastgames.com) o su Discord e spiega cosa è successo. Un membro del nostro staff esamina i registri dell'account e, se la richiesta è genuina, sposta l'account sul tuo nuovo dispositivo. Decidiamo caso per caso; la regola serve a fermare gli account condivisi, non a escludere i giocatori corretti.",
        },
        {
          type: "p",
          text: "Il tuo nome utente è visibile a tutti. Non deve essere offensivo, ingannevole o impersonare qualcuno, incluso il nostro staff. Puoi cambiarlo una volta nel gioco, al costo indicato lì. Possiamo modificare un nome utente che viola queste regole.",
        },
        {
          type: "p",
          text: "Non eliminiamo gli account inattivi. Puoi eliminare il tuo account in qualsiasi momento nel gioco, dal tuo profilo, oppure tramite la nostra [pagina per la cancellazione dei dati](/datadeletion). Un account che elimini nel gioco viene eliminato 14 giorni dopo la tua richiesta; accedendo prima di allora puoi mantenerlo. L'eliminazione è definitiva e comprende i tuoi progressi, le valute virtuali e gli oggetti.",
        },
      ],
    },
    {
      id: "licence",
      title: "4. La tua licenza di gioco",
      blocks: [
        {
          type: "p",
          text: "Ti concediamo una licenza personale, non esclusiva e non trasferibile per installare e giocare al gioco su dispositivi che possiedi o controlli, per il tuo intrattenimento personale. Il gioco, la sua grafica, i suoni, i testi, il codice e il design appartengono a Geofast Games o ai nostri licenzianti e sono protetti dal diritto della proprietà intellettuale. Non puoi copiare, modificare, distribuire, vendere o noleggiare alcuna parte del gioco, né decompilarlo, salvo dove la legge lo consenta espressamente.",
        },
        {
          type: "p",
          text: "Il gioco funziona sulle versioni di Android e iOS indicate negli store. Giocare online richiede una versione ragionevolmente aggiornata del gioco: pubblichiamo aggiornamenti tramite gli store, e una versione obsoleta può perdere l'accesso alle funzioni online finché non viene aggiornata.",
        },
        {
          type: "p",
          text: "Puoi registrare, trasmettere in streaming e pubblicare video e screenshot delle tue partite, anche su piattaforme dove guadagni con pubblicità o abbonamenti. Non presentare i tuoi contenuti come creati o approvati da noi, non vendere merchandising con la nostra grafica e non mostrare cheat o exploit. Possiamo chiederti di rimuovere contenuti che violano queste regole o la legge.",
        },
      ],
    },
    {
      id: "conduct",
      title: "5. Regole di condotta",
      blocks: [
        { type: "p", text: "Gioca in modo corretto e tratta gli altri giocatori con rispetto. Non puoi:" },
        {
          type: "ul",
          items: [
            "usare cheat, exploit, bot, automazioni, client modificati o qualsiasi strumento che interferisca con il gioco o i suoi server;",
            "sfruttare bug per ottenere un vantaggio invece di segnalarli;",
            "colludere con altri giocatori, truccare le partite, scambiare vittorie o manipolare in altro modo classifiche o ricompense, anche con account aggiuntivi;",
            "condividere, vendere, comprare o trasferire account, giocare sull'account di qualcun altro o lasciare che qualcun altro giochi sul tuo, o scambiare oggetti virtuali al di fuori del gioco;",
            "molestare, minacciare, insultare o intimidire altri giocatori, o pubblicare contenuti di odio, sessuali, violenti o comunque abusivi;",
            "impersonare altri giocatori, il nostro staff o qualsiasi persona od organizzazione;",
            "fare spam, pubblicità o condividere link a contenuti dannosi;",
            "chiedere o raccogliere informazioni personali o dati di accesso di altri giocatori, o condividere i tuoi o quelli di chiunque altro in chat;",
            "fare consapevolmente segnalazioni false su altri giocatori, o abusare della procedura di ricorso;",
            "organizzare o partecipare a scommesse o giochi d'azzardo sulle partite o su qualsiasi altra cosa nel gioco;",
            "attaccare, sondare o sovraccaricare i nostri server, o interferire con le connessioni di altri giocatori;",
            "rovinare deliberatamente il gioco agli altri giocatori;",
            "usare il gioco per qualsiasi scopo illegale.",
          ],
        },
        {
          type: "p",
          text: "Rivalità, provocazioni e linguaggio di guerra tra nazioni fanno parte del gioco. Gli attacchi a persone reali, l'odio verso gruppi, le minacce e i contenuti sessuali no.",
        },
      ],
    },
    {
      id: "content",
      title: "6. Chat, nomi utente e contenuti che crei",
      blocks: [
        {
          type: "p",
          text: "Il gioco ha una chat tra giocatori. Ciò che scrivi viene recapitato agli altri giocatori di quella chat e conservato sui nostri server per i periodi indicati nell'Informativa sulla privacy, affinché i moderatori possano esaminare le segnalazioni. La chat non è privata: gli altri giocatori la vedono, e i moderatori possono leggerla quando gestiscono una segnalazione. Non condividere dati personali in chat.",
        },
        {
          type: "p",
          text: "Mantieni i diritti su ciò che scrivi. Ci dai il permesso di conservarlo, mostrarlo, moderarlo e, dove necessario, rimuoverlo per far funzionare il gioco. Sei responsabile di ciò che pubblichi. Rimuoviamo i contenuti che violano questi Termini o la legge.",
        },
        {
          type: "p",
          text: "Se ci invii suggerimenti o idee, tramite il gioco, il nostro sito web o Discord, possiamo usarli liberamente, senza compenso né alcun obbligo verso di te, e senza nominarti.",
        },
      ],
    },
    {
      id: "moderation",
      title: "7. Come moderiamo",
      blocks: [
        { type: "p", text: "La moderazione combina strumenti automatici e persone:" },
        {
          type: "ul",
          items: [
            "Prima che un messaggio venga recapitato, un filtro automatico sui nostri server lo controlla rispetto a limiti di frequenza, una lista di parole e schemi di incitamento all'odio. Un messaggio bloccato non viene mai inviato.",
            "Quando abbiamo attivato questa funzione, i messaggi recapitati vengono anche classificati da un servizio automatico (Gemini di Google), che riceve il messaggio e i tuoi messaggi recenti in quella chat come contesto. I nomi utente vengono controllati allo stesso modo quando li imposti o li modifichi. Un messaggio classificato come abusivo viene eliminato e una violazione viene registrata sul tuo account.",
            "Moderatori umani esaminano le segnalazioni dei giocatori e agiscono in base a ciò che trovano. Il loro accesso alla cronologia della chat viene registrato.",
          ],
        },
        {
          type: "p",
          text: "Le conseguenze delle violazioni in chat sono avvertimenti e silenziamenti temporanei. Le violazioni rilevate automaticamente portano prima a un avvertimento, e a un breve silenziamento se ripeti rapidamente. I silenziamenti applicati dai moderatori sono temporanei e si allungano con ogni silenziamento che hai già ricevuto, da ore a mesi. Il registro delle tue violazioni e dei tuoi silenziamenti resta sul tuo account affinché i comportamenti ripetuti possano essere riconosciuti.",
        },
        {
          type: "p",
          text: "Ogni volta che ti silenziamo, rimuoviamo i tuoi contenuti o sanzioniamo il tuo account, ti diciamo nel gioco cosa è stato fatto e perché, e puoi contestarlo come descritto nella sezione 9.",
        },
      ],
    },
    {
      id: "fair-play",
      title: "8. Applicazione del fair play",
      blocks: [
        {
          type: "p",
          text: "Le azioni di battaglia vengono convalidate sui nostri server mentre avvengono, quindi un client modificato non può cambiare l'esito di una partita. Un controllo automatico esamina regolarmente i registri delle partite recenti in cerca di giocatori che finiscono nelle stesse partite molto più spesso di quanto il caso consenta; è così che vengono individuati partite truccate e collusione.",
        },
        {
          type: "p",
          text: "Imbrogli e collusione vengono puniti per gradi. Un giocatore viene prima avvertito, una volta. Le sanzioni aumentano solo quando ci sono nuove prove dopo l'avvertimento e con del tempo tra un grado e l'altro: azzeramento di classifiche e valute, poi un azzeramento completo dei progressi e infine un blocco permanente del dispositivo, che impedisce anche la creazione di nuovi account da quel dispositivo. Gli account coinvolti in imbrogli gravi o ripetuti possono essere chiusi. Prima di applicare un azzeramento salviamo un'istantanea dell'account, così che una sanzione che si riveli sbagliata possa essere annullata. Il registro delle sanzioni resta sul tuo account.",
        },
        {
          type: "p",
          text: "La condivisione degli account viene verificata tramite i registri dei dispositivi da cui un account accede e gioca. La regola sui dispositivi delle edizioni della Guerra Mondiale (sezione 3) viene applicata automaticamente. Inoltre, prima della fine di un'edizione il nostro staff esamina gli account in testa alla classifica. Quando i registri mostrano che su un account ha giocato più di una persona, possiamo rimuovere le medaglie, la posizione in classifica, i titoli e i premi ottenuti in quel modo ed escludere l'account dai premi di quell'edizione. La condivisione ripetuta degli account viene punita secondo i gradi descritti sopra. Queste decisioni vengono prese da una persona, non da un controllo automatico.",
        },
        {
          type: "p",
          text: "Ogni sanzione è accompagnata da un avviso nel gioco che indica cosa è stato fatto e perché, e puoi contestarla come descritto nella sezione 9.",
        },
      ],
    },
    {
      id: "reporting",
      title: "9. Segnalazioni e ricorsi",
      blocks: [
        {
          type: "p",
          text: "Per segnalare un giocatore o un contenuto che viola questi Termini o la legge, usa il pulsante «Segnala» nel gioco, il [modulo di segnalazione sul nostro sito web](/report) oppure scrivi a [contact@geofastgames.com](mailto:contact@geofastgames.com). Dicci chi, cosa e dove. Confermiamo di aver ricevuto la tua segnalazione e ti facciamo sapere cosa abbiamo deciso, senza indebito ritardo. Le segnalazioni vengono gestite da persone, con l'aiuto degli strumenti descritti sopra, in buona fede e senza arbitrarietà.",
        },
        {
          type: "p",
          text: "Se ritieni che un silenziamento, una sanzione, un blocco o una rimozione di contenuti sia stato sbagliato, presenta ricorso via e-mail o su Discord entro un mese. Una persona che non è stata coinvolta nella decisione originale la riesamina, e rispondiamo entro 14 giorni. Se la decisione era sbagliata, la annulliamo e, dove possibile, ripristiniamo ciò che è stato perso. Nulla qui limita il tuo diritto di rivolgerti a un tribunale o a un organismo per i consumatori.",
        },
      ],
    },
    {
      id: "purchases",
      title: "10. Valute virtuali, oggetti e acquisti",
      blocks: [
        {
          type: "p",
          text: "Il gioco ha valute virtuali (diamanti, monete e stelle) e oggetti virtuali come armi, skin, potenziamenti e ricompense del Battle Pass. I diamanti possono essere acquistati con denaro reale tramite Google Play, l'App Store o il negozio online di Geofast (sezione 12); monete e stelle si guadagnano giocando o si scambiano all'interno del gioco. I prezzi sono mostrati nella tua valuta locale nello store, sul negozio online e nel gioco prima dell'acquisto. I diamanti non scadono.",
        },
        {
          type: "p",
          text: "Valute e oggetti virtuali ti sono concessi in licenza per l'uso nel gioco. Non sono di tua proprietà, non hanno valore al di fuori del gioco, non possono essere convertiti in denaro reale, beni o servizi, e non possono essere trasferiti a un altro account o a un'altra persona. Acquistare per un altro giocatore sul negozio online (sezione 12) è l'unica eccezione: l'acquisto va direttamente all'account di quel giocatore.",
        },
        {
          type: "p",
          text: "Gli acquisti vengono consegnati immediatamente. Acquistando, ci chiedi di consegnare subito e riconosci che, una volta iniziata la consegna, il diritto di recesso legale di 14 giorni non si applica più. Per il resto gli acquisti sono definitivi, salvo dove la legge ti dia diritto a un rimborso. Le richieste di rimborso vanno allo store dal quale hai acquistato o, per il negozio online, a Xsolla (sezione 12), che gestisce il pagamento; noi non vediamo mai i tuoi dati di pagamento.",
        },
        {
          type: "p",
          text: "Possiamo modificare, ribilanciare, aggiungere o ritirare valute e oggetti virtuali per motivi validi: mantenere il gioco bilanciato e divertente, correggere bug, per sicurezza o per obblighi di legge. Dove una modifica inciderebbe in modo significativo su qualcosa per cui hai pagato di recente, ti avvisiamo in anticipo, e dove la legge ti dà il diritto di porre fine al contratto e di essere rimborsato a causa di tale modifica, lo rispettiamo. I tuoi diritti di legge come consumatore, incluso il diritto a un gioco che funzioni come descritto, non sono pregiudicati.",
        },
        {
          type: "p",
          text: "Il gioco non ha pubblicità forzata. Dove il gioco offre annunci con ricompensa facoltativi, guardarne uno è una tua scelta, e possiamo modificare o rimuovere quell'offerta.",
        },
      ],
    },
    {
      id: "battle-pass",
      title: "11. Il Battle Pass",
      blocks: [
        {
          type: "p",
          text: "Se acquistato tramite Google Play o l'App Store, il Battle Pass è un abbonamento. Si rinnova automaticamente ogni mese al prezzo indicato nello store finché non lo annulli. Puoi annullarlo in qualsiasi momento nelle impostazioni degli abbonamenti del tuo store; il pass resta allora attivo fino alla fine del periodo che hai pagato, e conservi le ricompense che hai riscattato. Le variazioni di prezzo si applicano dal rinnovo successivo, e lo store ti avvisa prima che entrino in vigore.",
        },
        {
          type: "p",
          text: "Le ricompense del Battle Pass si sbloccano giocando durante la stagione; un pass da solo non concede ogni ricompensa. I rimborsi degli abbonamenti sono gestiti dallo store secondo le sue regole e la legge. Sul negozio online, invece, il Battle Pass è un pass una tantum di 30 giorni (sezione 12).",
        },
      ],
    },
    {
      id: "webshop",
      title: "12. Il negozio online di Geofast",
      blocks: [
        {
          type: "p",
          text: "I diamanti e un Battle Pass di 30 giorni possono essere acquistati anche fuori dal gioco, sul negozio online di Geofast. Il negozio online è gestito da Xsolla, che ti vende questi acquisti in qualità di venditore (merchant of record) secondo il proprio [Contratto di licenza con l'utente finale](https://xsolla.com/eula) e la propria [Politica di rimborso](https://xsolla.com/refund-policy): incassa il pagamento, applica le imposte e gestisce i rimborsi. La società Xsolla che ti vende è indicata sulla tua ricevuta. Noi consegniamo ciò che hai acquistato sull'account di gioco e restiamo responsabili del gioco e di ciò che l'acquisto ti dà al suo interno. Questi Termini si applicano a questi acquisti come a qualsiasi altro acquisto.",
        },
        {
          type: "p",
          text: "Sul negozio online non accedi: inserisci un Codice Giocatore. Ogni account ne ha uno, mostrato nel profilo del giocatore nel gioco. Il negozio online mostra il nome utente dell'account a cui appartiene il codice; controllalo prima di pagare. Ciò che acquisti viene consegnato su quell'account, di norma entro pochi minuti: il Battle Pass parte subito e i diamanti attendono nella sezione «Ricompense» del gioco finché non li riscatti. Non possiamo spostare un acquisto su un altro account dopo che è stato consegnato, quindi un acquisto fatto per il Codice Giocatore sbagliato resta su quell'account.",
        },
        {
          type: "p",
          text: "Puoi acquistare per un altro giocatore inserendo il suo Codice Giocatore. L'acquisto appartiene allora all'account di quel giocatore come qualsiasi altro acquisto, l'acquirente non può riprenderlo, e l'acquisto non dà all'acquirente alcun diritto su quell'account. Solo chi ha pagato può chiedere un rimborso a Xsolla. Gli acquisti per altri non devono essere usati per vendere o scambiare oggetti tra giocatori in cambio di denaro.",
        },
        {
          type: "p",
          text: "Sul negozio online il Battle Pass è un pass una tantum di 30 giorni. Non si rinnova e non ti viene mai addebitato di nuovo. Ogni acquisto aggiunge 30 giorni alla fine del pass che hai già. Se al momento dell'acquisto è attivo un abbonamento al Battle Pass di Google Play o dell'App Store, i tuoi 30 giorni restano in attesa e iniziano quando quell'abbonamento termina; fino ad allora l'abbonamento ti dà gli stessi vantaggi.",
        },
        {
          type: "p",
          text: "Gli acquisti vengono consegnati immediatamente. Al momento del pagamento Xsolla ti chiede di accettare la consegna immediata e di riconoscere che, una volta iniziata la consegna, il diritto di recesso legale di 14 giorni non si applica più. Rimborsi e domande sui pagamenti vanno all'assistenza di Xsolla, a cui rimanda la tua ricevuta, secondo la sua Politica di rimborso e la legge. Se qualcosa che hai acquistato non è arrivato, contattaci con il numero dell'ordine o della transazione indicato sulla tua ricevuta e te lo consegneremo. Contatta noi o Xsolla prima di chiedere alla tua banca di stornare un pagamento. Se un pagamento viene rimborsato o stornato, possiamo rimuovere dall'account ciò che è stato acquistato con esso, nella misura in cui non è stato utilizzato.",
        },
        {
          type: "p",
          text: "Il negozio online, Google Play e l'App Store sono gli unici posti in cui acquistare diamanti e il Battle Pass. Diamanti o pass ottenuti tramite chiunque altro, come rivenditori o servizi di account, possono essere rimossi, e gli account coinvolti possono essere sanzionati.",
        },
        {
          type: "p",
          text: "Se hai meno di 18 anni, ti serve il permesso di un genitore o tutore per acquistare sul negozio online, come per qualsiasi acquisto. Il controllo parentale di Google Play e dell'App Store non si applica al negozio online.",
        },
      ],
    },
    {
      id: "programs",
      title: "13. Ricompense per inviti e programma per creatori",
      blocks: [
        {
          type: "p",
          text: "Il gioco ti ricompensa quando un nuovo giocatore si unisce con il tuo codice di riferimento, e ricompensa anche lui. Le ricompense per inviti sono per veri nuovi giocatori. Invitare te stesso, i tuoi altri account o account creati solo per incassare la ricompensa non è consentito, e le ricompense ottenute in questo modo vengono rimosse.",
        },
        {
          type: "p",
          text: "Il negozio online di Geofast ha un proprio programma di inviti. Dopo aver inserito lì il tuo Codice Giocatore, ottieni un link da condividere. Quando un giocatore che lo segue effettua il suo primo acquisto sul negozio online, ricevete entrambi una ricompensa nel gioco, attualmente 30 diamanti ciascuno. La ricompensa del nuovo giocatore arriva una sola volta, con quel primo acquisto. La tua la raccogli sul negozio online per ciascuno di questi giocatori, poi la riscatti nel gioco. Le ricompense sono gratuite e non hanno valore monetario: non vengono rimborsate né scambiate, e se l'acquisto che le ha fatte ottenere viene rimborsato o stornato, possono essere rimosse. La regola precedente che vieta di invitare te stesso, i tuoi altri account o account creati per incassare la ricompensa si applica anche qui, e il numero di ricompense per giocatore può essere limitato. Possiamo modificare o terminare il programma in qualsiasi momento; le ricompense già ricevute vengono mantenute.",
        },
        {
          type: "p",
          text: "Il nostro programma per creatori ricompensa i giocatori che pubblicano video sul gioco: una volta per il primo video e poi ogni volta che le visualizzazioni dei loro video raggiungono una soglia. Si svolge nel gioco, nel Creator Hub, dove sono mostrati le soglie, le ricompense e le regole; possono cambiare. Per partecipare, colleghi lì i tuoi account social e dimostri che ciascuno è tuo inserendo un testo con il tuo Codice Giocatore nella sua bio pubblica. Un account social può essere collegato a un solo account di gioco. I video contano quando sono pubblici, riguardano il gioco e riportano #geofast nella descrizione; il gioco legge da sé i loro conteggi pubblici di visualizzazioni.",
        },
        {
          type: "p",
          text: "Richiedi ogni ricompensa nel Creator Hub. Un membro del nostro staff esamina ogni richiesta, e in caso di dubbio decidiamo noi. Ogni ricompensa viene concessa una sola volta; una richiesta che rifiutiamo può essere ripresentata in seguito. Rispetta le regole di ogni piattaforma su cui pubblichi. Le ricompense richieste con visualizzazioni falsificate, o con contenuti che violano questi Termini, vengono rifiutate o rimosse.",
        },
      ],
    },
    {
      id: "third-parties",
      title: "14. Servizi di terzi",
      blocks: [
        {
          type: "p",
          text: "Il gioco usa Google Play e l'App Store per download, pagamenti e abbonamenti, e Xsolla per il negozio online di Geofast; Google e Apple per l'accesso facoltativo; Google AdMob per gli annunci con ricompensa facoltativi; e Discord per il nostro server della community. L'uso che fai di quei servizi è regolato dai loro termini e dalle loro informative sulla privacy, che non controlliamo.",
        },
      ],
    },
    {
      id: "availability",
      title: "15. Disponibilità e modifiche al gioco",
      blocks: [
        {
          type: "p",
          text: "Lavoriamo per mantenere il gioco disponibile, ma non possiamo promettere che non verrà mai interrotto. Le funzioni online possono non essere disponibili durante la manutenzione, per problemi tecnici o per cause al di fuori del nostro controllo. Le modalità offline continuano a funzionare senza connessione.",
        },
        {
          type: "p",
          text: "Il gioco è un servizio live e cambia nel tempo: aggiungiamo, modifichiamo e rimuoviamo funzioni, armi, nazioni, stagioni ed eventi per mantenerlo bilanciato e fresco, correggere problemi, per sicurezza e per rispettare gli obblighi di legge. Le modifiche che incidono in modo significativo sul modo in cui puoi giocare vengono annunciate nel gioco in anticipo. I tuoi diritti di legge non sono pregiudicati.",
        },
      ],
    },
    {
      id: "ending",
      title: "16. Cessazione del contratto",
      blocks: [
        {
          type: "p",
          text: "Puoi smettere di giocare in qualsiasi momento disinstallando il gioco, e puoi eliminare il tuo account nel gioco, dal tuo profilo, oppure tramite la nostra [pagina per la cancellazione dei dati](/datadeletion). Eliminare il tuo account rimuove definitivamente i tuoi progressi, le valute virtuali e gli oggetti; per essi non viene rimborsato nulla.",
        },
        {
          type: "p",
          text: "Possiamo sospendere o chiudere il tuo account se violi questi Termini in modo grave o ripetuto, o se la legge lo richiede. Salvo nei casi gravi, come imbrogli, abusi o un obbligo di legge, ti avvertiamo prima e ti diamo la possibilità di rispondere. Ti comunichiamo il motivo e come presentare ricorso (sezione 9). La chiusura di un account pone fine alla tua licenza e al tuo accesso alle sue valute e ai suoi oggetti virtuali.",
        },
        {
          type: "p",
          text: "Se un giorno dovessimo chiudere il gioco, lo annunceremo con almeno 30 giorni di preavviso nel gioco e sul nostro sito web. Valute e oggetti virtuali terminano con il gioco. I tuoi diritti di legge sugli acquisti recenti non sono pregiudicati.",
        },
      ],
    },
    {
      id: "liability",
      title: "17. La nostra responsabilità",
      blocks: [
        {
          type: "p",
          text: "Siamo responsabili verso di te nei termini previsti dalla legge. Non escludiamo né limitiamo la nostra responsabilità per morte o lesioni personali causate dalla nostra negligenza, per dolo, per condotta intenzionale o colpa grave, né per qualsiasi altra cosa che non possa essere esclusa in base alle norme che ti proteggono come consumatore, incluso il tuo diritto a un gioco conforme a quanto promesso.",
        },
        {
          type: "p",
          text: "Oltre a ciò, siamo responsabili solo dei danni che erano prevedibili quando hai accettato questi Termini e che derivano dalla nostra violazione degli stessi. Il gioco è gratuito e fornito come servizio live; non siamo responsabili delle perdite causate da interruzioni, dal comportamento di altri giocatori o da eventi al di fuori del nostro ragionevole controllo, salvo dove la legge disponga diversamente.",
        },
        {
          type: "p",
          text: "Sei responsabile dei danni che ci causi violando questi Termini, nella misura consentita dalla legge.",
        },
      ],
    },
    {
      id: "privacy",
      title: "18. Privacy",
      blocks: [
        {
          type: "p",
          text: "Come raccogliamo e usiamo i tuoi dati è descritto nella nostra [Informativa sulla privacy](/privacy). Non fa parte di questi Termini e non dipende dalla tua accettazione degli stessi: ti dice cosa facciamo e quali sono i tuoi diritti.",
        },
      ],
    },
    {
      id: "changes",
      title: "19. Modifiche a questi Termini",
      blocks: [
        {
          type: "p",
          text: "Modifichiamo questi Termini quando cambiano il gioco, la legge o i nostri servizi, o per renderli più chiari. Per le modifiche che incidono sui tuoi diritti o sul modo in cui giochi, diamo un preavviso di almeno 30 giorni nel gioco prima che entrino in vigore, e puoi smettere di giocare ed eliminare il tuo account prima di allora se non sei d'accordo. Chiarimenti e correzioni che non ti riguardano entrano in vigore al momento della pubblicazione. La data in alto ti dice quando è entrata in vigore la versione attuale.",
        },
      ],
    },
    {
      id: "law",
      title: "20. Legge applicabile, controversie e reclami",
      blocks: [
        {
          type: "p",
          text: "Questi Termini sono regolati dalla legge belga. Se vivi in un altro paese, mantieni la protezione delle norme imperative a tutela dei consumatori di quel paese, e puoi agire in giudizio davanti ai tribunali del luogo in cui risiedi. Noi possiamo agire contro di te solo lì.",
        },
        {
          type: "p",
          text: "Se hai un reclamo, contattaci prima a [contact@geofastgames.com](mailto:contact@geofastgames.com) o su Discord; la maggior parte delle cose si può risolvere direttamente. Puoi anche rivolgerti a un organismo di risoluzione delle controversie dei consumatori nel tuo paese; in Belgio è il Servizio di mediazione per i consumatori (Consumentenombudsdienst / Service de Médiation pour le Consommateur). Questi Termini non contengono alcuna clausola arbitrale né alcuna rinuncia alle azioni collettive.",
        },
      ],
    },
    {
      id: "final",
      title: "21. Disposizioni finali",
      blocks: [
        {
          type: "p",
          text: "Ti contattiamo tramite avvisi nel gioco, sul nostro sito web e, se hai collegato un indirizzo e-mail, via e-mail. Tu ci contatti a [contact@geofastgames.com](mailto:contact@geofastgames.com); è anche il nostro indirizzo per le comunicazioni legali e il nostro punto di contatto per le autorità.",
        },
        {
          type: "p",
          text: "Se una parte di questi Termini risulta invalida, il resto rimane in vigore. Se in un dato momento non facciamo rispettare una regola, possiamo comunque farla rispettare in seguito. Possiamo trasferire questo contratto a una società che subentri nel gioco, a condizione che i tuoi diritti non vengano ridotti; tu non puoi trasferire il tuo account né questo contratto. Questi Termini e l'Informativa sulla privacy costituiscono l'intero accordo tra te e noi riguardo al gioco.",
        },
      ],
    },
  ],
};
