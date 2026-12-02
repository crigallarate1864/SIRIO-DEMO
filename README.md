# SIRIO — Laboratorio online (versione DEMO)

**Croce Rossa Italiana — Comitato di Gallarate**

Questa directory contiene **esclusivamente la demo didattica**, pronta per GitHub Pages: HTML, CSS, JavaScript e due loghi utilizzati nella versione originale. Non contiene backend, archivi Access/SQLite, esportazioni Excel, anagrafiche vere, chiavi o documenti riservati. Contiene tre credenziali ESCLUSIVAMENTE DIDATTICHE, pubbliche nel codice client.

## Accessi della DEMO (non validi per il gestionale reale)

| Username | Password DEMO | Ruolo dimostrativo |
| --- | --- | --- |
| `owner` | `owmer01` | Super Owner, tutte le funzioni |
| `responsabile` | `resp01` | Responsabile, pratiche, incassi e generazione etichette |
| `utente` | `ute01` | Utilizzatore, pratiche e incassi; magazzino solo consultazione |

La password `owmer01` rispetta esattamente il testo richiesto (non è `owner01`). Poiché GitHub Pages è statico, **questi accessi non rappresentano sicurezza**: chiunque può leggere i codici di accesso nei file pubblici. Non impiegarli in alcun sistema reale. Il login scade dopo cinque minuti di inattività e non memorizza la password immessa. Ogni account usa una cache separata nel browser, per 24 ore; utenti e dispositivi diversi non si sincronizzano.

## Funzioni disponibili

- 12 pratiche iniziali con **nominativi interamente fittizi** e tre sedi.
- Ricerca delle pratiche, apertura di nuove pratiche con più presìdi e scadenze autonome.
- Restituzioni parziali, note, campanella dei passaggi di consegne e riepilogo stampabile.
- Registro incassi **dimostrativo**, con checklist POS/cassa, facsimili grafici delle ricevute, incassi e oblazioni separati.
- Stampa di etichette **57 × 32 mm** con scelta della tipologia tramite menu a tendina, identificativo e dicitura "CRI Gallarate", in QR Code oppure barcode Code 39.
- Memorizzazione temporanea, **solo nel browser dell'operatore**, con `localStorage` e scadenza fissa dopo 24 ore. Pulsante per cancellare immediatamente tutte le prove.

## Importante: cosa NON fa

Questa demo non è il gestionale operativo. Non comunica con il server OVHcloud, non invia email, non acquisisce documenti, non comanda POS o registratori di cassa, non emette documenti fiscali, non sincronizza più dispositivi e non gestisce i dati degli assistiti reali.

La cache è **locale a un solo browser/dispositivo e separata per account demo**. Se più persone provano la demo sullo stesso browser e sullo stesso profilo, possono vedere le prove precedenti fino a ripristino/scadenza. Su postazioni condivise è consigliato usare un profilo privato/incognito o premere **Ripristina casi iniziali** prima di lasciare la postazione.

**Non inserire nominativi, codici fiscali, email, telefoni, fotografie o informazioni sanitarie reali.**

## Pubblicazione su GitHub Pages

1. Il repository pubblico [`crigallarate1864/SIRIO-DEMO`](https://github.com/crigallarate1864/SIRIO-DEMO) è già stato creato. Per consentire all'app GitHub collegata a ChatGPT di caricare i file, aprire [l'installazione dell'app](https://github.com/settings/installations/155954533), configurare **Repository access** includendo `SIRIO-DEMO` e salvare. Non caricare mai lo ZIP riservato del gestionale.
2. Carica **solo i file di questa cartella** alla radice del nuovo repository, mantenendo le sottocartelle `assets/` e `.github/workflows/`.
3. In `Settings → Pages`, seleziona come fonte **GitHub Actions**. La pipeline `.github/workflows/pages.yml` pubblicherà la demo quando viene eseguita sul ramo `main`.
4. Apri l'URL GitHub Pages confermato da GitHub (in genere `https://NOME-ACCOUNT.github.io/SIRIO-DEMO/`).

Se la pubblicazione via Actions non è disponibile, usa `Settings → Pages → Deploy from a branch`, scegli `main` e `/ (root)`. È un'alternativa, non un'ulteriore configurazione da eseguire contemporaneamente.

Il sito funziona anche aprendo `index.html` localmente, se il browser consente `localStorage` in quella modalità. Per una verifica più affidabile, usa GitHub Pages oppure un piccolo server HTTP locale.

## Codici e stampa

L'etichetta segue lo schema **TRE LETTERE TIPOLOGIA — NUMERO — TRE LETTERE SEDE**: es. `CAR-021-GAL`. I codici devono essere univoci nel sistema operativo: la demo mostra solo un controllo locale e non può riservare numeri nel gestionale vero.

Il QR generato senza dipendenze esterne è QR versione 1, correzione L e supporta fino a 25 caratteri alfanumerici; il barcode è Code 39. In stampa seleziona **dimensione effettiva 100%**, nessun adattamento, e collauda con la stampante e lo scanner utilizzati dal Comitato.

## Privacy e loghi

I loghi appartengono ai rispettivi titolari e non sono inclusi in alcuna licenza generica per il riutilizzo. Le immagini vengono utilizzate qui per la demo specifica del Comitato e **non sono state modificate**.

## Statistiche e registro attività (aggiornamento 02/12/2026)

- **Responsabile e Owner**: nuova voce **Statistiche**. Noleggi per singolo presidio e categoria, media effettiva dei giorni di detenzione dei presìdi riconsegnati, presìdi più e meno richiesti (inclusi mai noleggiati), prestiti gratuiti separati, rientri, ritardi, incassi e oblazioni dimostrative. Filtro per periodo e per sede attiva.
- **Solo Owner**: voce **Registro attività**. Riepilogo degli accessi e delle pagine consultate, operazioni e verifiche non superate, con elenco eventi per profilo.
- **Limite imprescindibile di GitHub Pages**: i dati e l'audit non sono centralizzati. Il registro vede solamente gli eventi prodotti **sullo stesso browser**, non le attività dei volontari su altri dispositivi. Gli eventi sono nel localStorage locale con scadenza massima di 24 ore; non vengono inviati in rete.
- La DEMO usa **esclusivamente nomi, pratiche e importi inventati**. Non inserire dati personali reali o documenti.
- Gli errori e le visite delle pagine sono informazioni per supporto/formazione, non graduatorie di produttività.

Per avere una visione autentica multiutente su più computer serve la versione SIRIO con backend autenticato e database centralizzato. In un ambiente operativo occorrono informativa, accessi limitati, politica di conservazione dei log e verifica di conformità privacy/lavoro prima di attivare forme di monitoraggio nominativo.


## Aggiornamento 02/12/2026 — Etichette e testo privacy

- Etichette DYMO 57 × 32 mm, QR o barcode Code 39, codice univoco e CRI Gallarate. Impostare il formato e la scala al 100% nel driver e verificare una stampa di prova.
- Il profilo **owner** dispone del menu **Testo privacy stampe**. Può modificare la dicitura inserita in fondo al facsimile cliente, con firma. La dicitura è salvata solo nella memoria locale dello stesso browser (24 ore), non è sincronizzata.
- Nessun dato reale e nessuna firma raccolta digitalmente nella DEMO. La formula deve essere validata prima di una versione operativa.

## Aggiornamento anagrafiche (02/12/2026)

La DEMO ora chiede e permette di modificare: nominativo, tipo documento (Carta d’identità, Passaporto, Patente civile), numero documento, codice fiscale, email, telefono e indirizzo. I dati facoltativi mancanti mostrano un avviso da confermare; tipo/numero del documento sono richiesti. La pagina **Anagrafiche** consente la gestione autonoma dei nominativi fittizi.

**Non inserire dati reali:** lo spazio demo non è un archivio clinico né un ambiente sicuro per i dati personali. I dati sono locali nel browser.

## Permessi individuali — aggiornamento del 2 dicembre 2026

La schermata **Permessi utenti** è accessibile con i profili `owner` e `responsabile`.
Permette di attivare/disattivare per **singolo utente e sede** i poteri operativi
relativi ad anagrafiche, pratiche, restituzioni, proroghe, incassi, note,
magazzino/etichette e solleciti. Owner può gestire Responsabile e Utilizzatore;
Responsabile solo Utilizzatore e senza concedere poteri che egli stesso non possiede.
Gestione account, tariffari, dismissioni, privacy e audit non sono delegabili.
Nella demo le autorizzazioni sono **solo un esercizio locale**: restano nella memoria
browser per 24 ore e non hanno efficacia su altri dispositivi o su SIRIO operativo.

### Restituzione con guasto

Nella pratica due pulsanti differenti distinguono **Restituzione regolare**
da **Restituzione con guasto**. Nel secondo percorso la descrizione del difetto
è obbligatoria e vengono mostrati due documenti diversi:
* ricevuta da consegnare al cliente;
* cartello di manutenzione (interno) con difetto, codice presidio,
  ultima pratica e ultimo utilizzatore, da apporre sul presidio.
La segnalazione alimenta anche la campanella del passaggio consegne.
Tutti i nominativi contenuti nella demo sono inventati.

## Aggiornamento 2 dicembre 2026 — Credenziali personali e colori pastello

- **Gestione volontari** (visibile a Owner e Responsabile): creazione di un account didattico individuale `cognome.nome` da nome, cognome, ruolo e sede. L'Owner può creare anche Responsabili; il Responsabile può creare solo Utilizzatori nella propria sede.
- Password provvisoria casuale generata dal browser, visualizzata alla creazione e da sostituire obbligatoriamente al primo accesso. Possibilità di rigenerare una password provvisoria, disabilitare/riabilitare l'account e configurare le autorizzazioni per il singolo account.
- Ogni utente può cambiare la propria password dalla voce **Cambia password**.
- Ripristinati i pulsanti pastello della home: verde per nuova pratica, azzurro per restituzione, arancione per incassi, lilla per QR.
- **Importante:** GitHub Pages è una DEMO statica. I nuovi account e le loro password di prova rimangono nel *localStorage del singolo browser* per 24 ore; non vengono condivisi tra postazioni e non costituiscono accessi sicuri. Non creare account con nomi o credenziali reali. Per la versione operativa serve il software sul server, con password memorizzate solo in forma hash.


### Aggiornamento indirizzi e volontari (2 dicembre 2026)
Nelle nuove pratiche e nelle anagrafiche: campi distinti per Città/Comune, Toponimo (elenco), Indirizzo e N. civico. Gli indirizzi già memorizzati in forma libera non sono suddivisi automaticamente. La voce **Anagrafiche volontari** è disponibile a Owner e Responsabile; il Responsabile può gestire solo account di Utente per le proprie sedi nella DEMO.