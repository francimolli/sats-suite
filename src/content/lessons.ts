import type { Lang } from "../i18n/dict";

export type Step =
  | { kind: "mc"; q: string; options: string[]; correct: number; why: string }
  | { kind: "order"; intro: string; words: string[]; why: string };

export interface Lesson {
  id: string;
  icon: string;
  title: string;
  desc: string;
  steps: Step[];
}

const IT: Lesson[] = [
  {
    id: "basics",
    icon: "🌱",
    title: "Le basi del seed",
    desc: "Cos'è la seed phrase e come trattarla.",
    steps: [
      {
        kind: "mc",
        q: "Dove dovresti conservare la tua seed phrase?",
        options: [
          "In una nota sul telefono",
          "Scritta su carta o metallo, offline",
          "In una email a te stesso",
          "Su Google Drive",
        ],
        correct: 1,
        why: "La seed non deve mai stare online o su un dispositivo connesso. Carta o, meglio, metallo in un luogo sicuro.",
      },
      {
        kind: "mc",
        q: "Da quante parole è fatta tipicamente una seed?",
        options: ["4 o 8", "12 o 24", "Esattamente 100", "Dipende dal prezzo"],
        correct: 1,
        why: "Lo standard BIP39 usa 12 o 24 parole, scelte da una lista di 2048 parole precise.",
      },
      {
        kind: "mc",
        q: "Un sito ti chiede la seed per «verificare» il wallet. Cosa fai?",
        options: [
          "La inserisco, sembra ufficiale",
          "Chiudo tutto: nessun servizio onesto la chiede mai",
          "Inserisco solo metà parole",
          "La invio nella chat di supporto",
        ],
        correct: 1,
        why: "Chi ha la seed ha i fondi. Nessun wallet, exchange o supporto legittimo te la chiederà MAI.",
      },
      {
        kind: "mc",
        q: "Perdi il telefono con il wallet, ma hai la seed al sicuro. I tuoi bitcoin?",
        options: [
          "Persi per sempre",
          "Recuperabili su un nuovo dispositivo con la seed",
          "Bloccati finché non ritrovi il telefono",
          "Da richiedere alla banca",
        ],
        correct: 1,
        why: "Il dispositivo è solo una finestra. La seed È il wallet: la reinserisci altrove e ritrovi tutto.",
      },
    ],
  },
  {
    id: "scams",
    icon: "🎣",
    title: "Riconosci le truffe",
    desc: "Gli inganni più comuni e come evitarli.",
    steps: [
      {
        kind: "mc",
        q: "Messaggio: «Hai vinto 1 BTC! Invia 0,01 BTC per sbloccare il premio».",
        options: ["Invio subito", "È una truffa classica: ignoro", "Invio la metà", "Chiedo a loro garanzie"],
        correct: 1,
        why: "Se devi «pagare per ricevere», è sempre una truffa. I regali non esistono.",
      },
      {
        kind: "mc",
        q: "Un «supporto tecnico» ti scrive per primo su Telegram offrendo aiuto.",
        options: [
          "Mi fido, è gentile",
          "Diffido: il supporto vero non ti scrive mai per primo",
          "Gli do l'indirizzo e la seed",
          "Condivido lo schermo",
        ],
        correct: 1,
        why: "Chi ti contatta per primo offrendo aiuto è quasi sempre un truffatore. Cerca tu i canali ufficiali.",
      },
      {
        kind: "mc",
        q: "Un video promette di «raddoppiare i BTC» che invii a un indirizzo.",
        options: ["Provo con poco", "È una truffa: nessuno raddoppia i tuoi soldi", "Invio tutto", "Chiedo in commenti"],
        correct: 1,
        why: "I «doubler» sono truffe: qualsiasi cosa invii è persa. Rendimenti garantiti = bandiera rossa.",
      },
      {
        kind: "mc",
        q: "Email dal tuo «exchange» con un link per reinserire le credenziali.",
        options: [
          "Clicco e accedo",
          "Controllo il mittente e vado al sito digitando io l'indirizzo",
          "Rispondo con la password",
          "Inoltro agli amici",
        ],
        correct: 1,
        why: "È phishing. Non cliccare i link nelle email: apri il sito digitando tu l'indirizzo e usa la 2FA.",
      },
    ],
  },
  {
    id: "order",
    icon: "🧩",
    title: "Ricostruisci il backup",
    desc: "L'ordine delle parole conta. Allenati.",
    steps: [
      {
        kind: "order",
        intro:
          "Questa è una seed di PRATICA (non usarla mai davvero). Ricostruiscila tappando le parole nell'ordine corretto.",
        words: ["ancora", "foglia", "ritmo", "panino", "cielo", "verde"],
        why: "Una sola parola fuori posto genera un wallet completamente diverso. L'ordine è parte del segreto.",
      },
    ],
  },
  {
    id: "advanced",
    icon: "🛠️",
    title: "Custodia avanzata",
    desc: "Passphrase, multisig e buone abitudini.",
    steps: [
      {
        kind: "mc",
        q: "Cos'è la passphrase (la «25ª parola»)?",
        options: [
          "Il PIN del telefono",
          "Una parola extra che crea un wallet nascosto/aggiuntivo",
          "Il nome del wallet",
          "Una commissione di rete",
        ],
        correct: 1,
        why: "La passphrase si aggiunge alla seed e sblocca un wallet diverso. Potente, ma se la dimentichi i fondi sono irraggiungibili.",
      },
      {
        kind: "mc",
        q: "Cosa fa un multisig, es. «2-di-3»?",
        options: [
          "Basta 1 chiave per spendere",
          "Servono almeno 2 firme su 3 chiavi per spendere",
          "Raddoppia i fondi",
          "Rende pubblica la seed",
        ],
        correct: 1,
        why: "Il multisig richiede più firme: così una singola chiave rubata non basta a rubare i fondi.",
      },
      {
        kind: "mc",
        q: "Perché verificare l'indirizzo di ricezione sullo schermo dell'hardware wallet?",
        options: [
          "È più veloce",
          "Un malware sul PC potrebbe mostrarti un indirizzo falso",
          "Costa meno in commissioni",
          "Non serve a nulla",
        ],
        correct: 1,
        why: "Lo schermo dell'hardware wallet è fidato; quello del PC no. Verifica sempre lì l'indirizzo.",
      },
      {
        kind: "mc",
        q: "Backup ridondante della seed significa…",
        options: [
          "Una sola copia nascosta bene",
          "Più copie, in luoghi diversi e sicuri",
          "Una foto sul telefono",
          "Darla a un amico fidato",
        ],
        correct: 1,
        why: "Più copie in luoghi separati proteggono da incendio, furto e smarrimento. Mai in formato digitale.",
      },
    ],
  },
];

const EN: Lesson[] = [
  {
    id: "basics",
    icon: "🌱",
    title: "Seed basics",
    desc: "What the seed phrase is and how to treat it.",
    steps: [
      {
        kind: "mc",
        q: "Where should you store your seed phrase?",
        options: [
          "In a note on your phone",
          "Written on paper or metal, offline",
          "In an email to yourself",
          "On Google Drive",
        ],
        correct: 1,
        why: "The seed must never be online or on a connected device. Paper or, better, metal in a safe place.",
      },
      {
        kind: "mc",
        q: "How many words does a seed typically have?",
        options: ["4 or 8", "12 or 24", "Exactly 100", "It depends on the price"],
        correct: 1,
        why: "The BIP39 standard uses 12 or 24 words, chosen from a precise list of 2048 words.",
      },
      {
        kind: "mc",
        q: "A site asks for your seed to \"verify\" the wallet. What do you do?",
        options: [
          "Enter it, it looks official",
          "Close everything: no honest service ever asks for it",
          "Enter only half the words",
          "Send it in the support chat",
        ],
        correct: 1,
        why: "Whoever has the seed has the funds. No wallet, exchange or legitimate support will EVER ask for it.",
      },
      {
        kind: "mc",
        q: "You lose the phone with your wallet, but the seed is safe. Your bitcoin?",
        options: [
          "Lost forever",
          "Recoverable on a new device with the seed",
          "Locked until you find the phone",
          "To be requested from the bank",
        ],
        correct: 1,
        why: "The device is just a window. The seed IS the wallet: re-enter it elsewhere and you get everything back.",
      },
    ],
  },
  {
    id: "scams",
    icon: "🎣",
    title: "Spot the scams",
    desc: "The most common tricks and how to avoid them.",
    steps: [
      {
        kind: "mc",
        q: "Message: \"You won 1 BTC! Send 0.01 BTC to unlock the prize.\"",
        options: ["Send right away", "It's a classic scam: ignore", "Send half", "Ask them for guarantees"],
        correct: 1,
        why: "If you must \"pay to receive\", it's always a scam. Free gifts don't exist.",
      },
      {
        kind: "mc",
        q: "\"Tech support\" messages you first on Telegram offering help.",
        options: [
          "I trust them, they're polite",
          "I'm wary: real support never messages you first",
          "I give them the address and seed",
          "I share my screen",
        ],
        correct: 1,
        why: "Anyone who contacts you first offering help is almost always a scammer. Seek official channels yourself.",
      },
      {
        kind: "mc",
        q: "A video promises to \"double the BTC\" you send to an address.",
        options: ["I try with a little", "It's a scam: no one doubles your money", "I send everything", "I ask in the comments"],
        correct: 1,
        why: "\"Doublers\" are scams: whatever you send is lost. Guaranteed returns = red flag.",
      },
      {
        kind: "mc",
        q: "Email from your \"exchange\" with a link to re-enter your credentials.",
        options: [
          "I click and log in",
          "I check the sender and go to the site by typing the address myself",
          "I reply with my password",
          "I forward it to friends",
        ],
        correct: 1,
        why: "It's phishing. Don't click links in emails: open the site by typing the address yourself and use 2FA.",
      },
    ],
  },
  {
    id: "order",
    icon: "🧩",
    title: "Rebuild the backup",
    desc: "Word order matters. Practice it.",
    steps: [
      {
        kind: "order",
        intro:
          "This is a PRACTICE seed (never use it for real). Rebuild it by tapping the words in the correct order.",
        words: ["anchor", "leaf", "rhythm", "sandwich", "sky", "green"],
        why: "A single word out of place generates a completely different wallet. Order is part of the secret.",
      },
    ],
  },
  {
    id: "advanced",
    icon: "🛠️",
    title: "Advanced custody",
    desc: "Passphrase, multisig and good habits.",
    steps: [
      {
        kind: "mc",
        q: "What is the passphrase (the \"25th word\")?",
        options: [
          "Your phone PIN",
          "An extra word that creates a hidden/additional wallet",
          "The wallet's name",
          "A network fee",
        ],
        correct: 1,
        why: "The passphrase is added to the seed and unlocks a different wallet. Powerful, but if you forget it the funds are unreachable.",
      },
      {
        kind: "mc",
        q: "What does a multisig do, e.g. \"2-of-3\"?",
        options: [
          "1 key is enough to spend",
          "At least 2 of 3 keys must sign to spend",
          "It doubles the funds",
          "It makes the seed public",
        ],
        correct: 1,
        why: "Multisig requires multiple signatures: so a single stolen key isn't enough to steal the funds.",
      },
      {
        kind: "mc",
        q: "Why verify the receiving address on the hardware wallet's screen?",
        options: [
          "It's faster",
          "Malware on the PC could show you a fake address",
          "It costs less in fees",
          "It's pointless",
        ],
        correct: 1,
        why: "The hardware wallet's screen is trusted; the PC's isn't. Always verify the address there.",
      },
      {
        kind: "mc",
        q: "Redundant seed backup means…",
        options: [
          "A single well-hidden copy",
          "Multiple copies, in different safe places",
          "A photo on your phone",
          "Giving it to a trusted friend",
        ],
        correct: 1,
        why: "Multiple copies in separate places protect against fire, theft and loss. Never in digital form.",
      },
    ],
  },
];

export function lessonsFor(lang: Lang): Lesson[] {
  return lang === "en" ? EN : IT;
}
