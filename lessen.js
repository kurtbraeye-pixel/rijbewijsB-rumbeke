/*
  Materiaal per les.
  Voeg per onderdeel items toe, bijvoorbeeld:
    { titel: "Woordenlijst les 1", link: "materiaal/les1-woorden.pdf" }
    { titel: "Filmpje: de rotonde", link: "https://www.youtube.com/watch?v=..." }
  Een lege lijst [] toont "Nog geen materiaal".
*/
const LESSEN = [
  { nr: 1,
    woorden: [
      { titel: "Moeilijke woorden les 1", link: "https://www.bookwidgets.com/play/MJX-x_o3-iQAErJRgyQAAA/2H9PJ2W/rbw-woorden-les?teacher_id=5224745826516992" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 1", link: "https://www.bookwidgets.com/play/vCu8zac8-iQAFiklwcQAAA/3H6HP3Y/rbw-huiswerk-le?teacher_id=5224745826516992" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/EhGR2QE0-iQAEvfXayQAAA/QH98UQP/rbw-huiswerk-le?teacher_id=5224745826516992" },
      { titel: "Extra oefening 2", link: "https://www.bookwidgets.com/play/T1hV9aYN-iQAF0NNWyQAAA/RH9QXR2/rbw-extra-oefen?teacher_id=5224745826516992" },
      { titel: "Extra oefening 3", link: "https://www.bookwidgets.com/play/LJiqaLAN-iQAEQnbccQAAA/DH7S9DG/rbw-huiswerk-le?teacher_id=5224745826516992" },
    ],
    filmpjes: [
      { titel: "Filmpje les 1", link: "https://www.youtube.com/watch?v=NGAYzmEZaGA" },
    ],
  },
  { nr: 2,
    woorden: [
      { titel: "Moeilijke woorden les 2", link: "https://www.bookwidgets.com/play/OkTwi03z-iQAFFh75SQAAA/DH9V7DD/rbw-woorden-les?teacher_id=5224745826516992" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 2", link: "https://www.bookwidgets.com/play/89AG6N4b-iQAEohWrsQAAA/5H7P458/rbw-huiswerk-le?teacher_id=5224745826516992" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/GNKFUP" },
      { titel: "Extra oefening 2", link: "https://www.bookwidgets.com/play/PFFWXPU" },
    ],
    filmpjes: [],
  },
  { nr: 3,
    woorden: [
      { titel: "Moeilijke woorden les 3", link: "https://www.bookwidgets.com/play/2C8K2g7D-iQAE8cLJSQAAA/SJAB5S5/rbw-woorden-les?teacher_id=5224745826516992" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 3", link: "https://www.bookwidgets.com/play/EnPt-T3_-iQAF_McTKQAAA/BJETNBW/rbw-huiswerk-le?teacher_id=5224745826516992" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/yBvKj9h--iQAEQykGGQAAA/JJPDGJT/rbw-extra-oefen?teacher_id=5224745826516992" },
    ],
    filmpjes: [
      { titel: "Filmpje les 3", link: "https://www.youtube.com/watch?v=UWQPHT3gTt8" },
    ],
  },
  { nr: 4,
    woorden: [
      { titel: "Moeilijke woorden les 4", link: "https://www.bookwidgets.com/play/SJAB6S4" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 4", link: "https://www.bookwidgets.com/play/FH94AFX" },
    ],
    oefenen: [],
    filmpjes: [
      { titel: "Filmpje les 4", link: "https://www.youtube.com/watch?v=E7_rRe5IBew" },
    ],
  },
  { nr: 5,
    woorden: [
      { titel: "Moeilijke woorden les 5", link: "https://www.bookwidgets.com/play/2H9UY2B" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 5", link: "https://www.bookwidgets.com/play/TH7PCTL" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/JHA2RJB" },
    ],
    filmpjes: [
      { titel: "Filmpje les 5", link: "https://www.youtube.com/watch?v=gz8CeS_zccE" },
    ],
  },
  { nr: 6,
    woorden: [
      { titel: "Moeilijke woorden les 6", link: "https://www.bookwidgets.com/play/EJA88EV" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 6", link: "https://www.bookwidgets.com/play/6JA6J65" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/THAW6TG" },
    ],
    filmpjes: [
      { titel: "Filmpje les 6", link: "https://www.youtube.com/watch?v=DQdDp_KkDHk" },
    ],
  },
  { nr: 7,
    woorden: [
      { titel: "Moeilijke woorden les 7", link: "https://www.bookwidgets.com/play/3JBNJ3S" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 7", link: "https://www.bookwidgets.com/play/PH8XEPH" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/AGY5YAU" },
      { titel: "Extra oefening 2", link: "https://www.bookwidgets.com/play/LFQD7L2" },
      { titel: "Extra oefening 3", link: "https://www.bookwidgets.com/play/WFQUGWN" },
    ],
    filmpjes: [],
  },
  { nr: 8,
    woorden: [
      { titel: "Moeilijke woorden les 8", link: "https://www.bookwidgets.com/play/DJBRKD2" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 8", link: "https://www.bookwidgets.com/play/7H8K873" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/QJMANQE" },
    ],
    filmpjes: [],
  },
  { nr: 9,
    woorden: [
      { titel: "Moeilijke woorden les 9", link: "https://www.bookwidgets.com/play/UJB3DUY" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 9", link: "https://www.bookwidgets.com/play/QEG83QC" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/PFFWXPU" },
      { titel: "Extra oefening 2", link: "https://www.bookwidgets.com/play/HH6SRHR" },
    ],
    filmpjes: [],
  },
  { nr: 10,
    woorden: [
      { titel: "Moeilijke woorden les 10", link: "https://www.bookwidgets.com/play/3JCNV3E" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 10", link: "https://www.bookwidgets.com/play/JJCPEJW" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/9ENPK95" },
      { titel: "Extra oefening 2", link: "https://www.bookwidgets.com/play/CS2MCJ" },
      { titel: "Extra oefening 3", link: "https://www.bookwidgets.com/play/VGQX8VU" },
    ],
    filmpjes: [],
  },
  { nr: 11,
    woorden: [
      { titel: "Moeilijke woorden les 11", link: "https://www.bookwidgets.com/play/6T7cFzYa-iQAExm6bKQAAA/EJCE9EL/rbw-woorden-les?teacher_id=5224745826516992" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 11", link: "https://www.bookwidgets.com/play/5PsXuu1A-iQAF1vS98QAAA/9JC3Y9J/rbw-huiswerk-le?teacher_id=5224745826516992" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/3W8J3V" },
      { titel: "Extra oefening 2", link: "https://www.bookwidgets.com/play/EFED5ES" },
      { titel: "Extra oefening 3", link: "https://www.bookwidgets.com/play/2EHNK2R" },
    ],
    filmpjes: [],
  },
  { nr: 12,
    woorden: [
      { titel: "Moeilijke woorden les 12", link: "https://www.bookwidgets.com/play/yG-LaXp2-iQAFy6uGKQAAA/MJC7JM4/rbw-woorden-les?teacher_id=5224745826516992" },
    ],
    huiswerk: [
      { titel: "Huiswerk les 12", link: "https://www.bookwidgets.com/play/om8BekH3-iQAEe-0OKQAAA/FJCSMFS/rbw-huiswerk-le?teacher_id=5224745826516992" },
    ],
    oefenen: [
      { titel: "Extra oefening 1", link: "https://www.bookwidgets.com/play/HEY7YWEU-iQAFY2vd6QAAA/5JQKN58/rbw-extra-oefen?teacher_id=5224745826516992" },
    ],
    filmpjes: [],
  },
];
