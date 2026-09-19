export type Lang = 'en' | 'de'

const STRINGS = {
  en: {
    // ── Header menus ──────────────────────────────────────────────────────────
    menuMatch: 'Match',
    menuSettings: 'Settings',
    menuHelp: 'Help',
    menuDetailedScore: 'Detailed Score',
    menuChangeName: "Change Player's name",
    menuNewSession: 'New Session',
    menuRules: 'Rules',
    menuAbout: 'About',
    settingsNpcDifficulty: 'NPC Difficulty',
    settingsLanguage: 'Language',
    settingsBonusTiles: 'Bonus Tiles',

    // ── Difficulty options ────────────────────────────────────────────────────
    diffRandom: 'Random',
    diffDefensive: 'Defensive',
    diffOffensive: 'Offensive',
    diffExpert: 'Expert',

    // ── Round / deal position ─────────────────────────────────────────────────
    roundEast: 'East Round',
    roundSouth: 'South Round',
    roundWest: 'West Round',
    roundNorth: 'North Round',
    deal1st: '1st',
    deal2nd: '2nd',
    deal3rd: '3rd',
    deal4th: '4th',
    dealer: 'Dealer',

    // ── Wind display names ────────────────────────────────────────────────────
    windEast: 'East',
    windSouth: 'South',
    windWest: 'West',
    windNorth: 'North',

    // ── Default player name ───────────────────────────────────────────────────
    you: 'You',

    // ── Banners ───────────────────────────────────────────────────────────────
    humanWinBanner: 'Mahjong! {name} wins!',
    npcWinBanner: '{name} wins!',
    drawBanner: 'Draw — wall exhausted',
    pts: 'pts',

    // ── Action buttons ────────────────────────────────────────────────────────
    btnScoreBreakdown: 'Score Breakdown',
    btnNextGame: 'Next Game',
    btnMahjong: 'Mahjong!',
    btnConcealedKong: 'Concealed Kong',
    btnPromoteKong: 'Promote to Kong',
    btnKong: 'Kong',
    btnPung: 'Pung',
    btnChow: 'Chow',
    btnSkip: 'Skip',
    btnDiscard: 'Discard',
    btnDraw: 'Draw',
    btnNewSession: 'New Session',
    btnCancel: 'Cancel',

    // ── Wall ──────────────────────────────────────────────────────────────────
    wallTilesRemaining: '{count} tiles remaining on the wall',

    // ── Score dialog ──────────────────────────────────────────────────────────
    scoreBreakdownTitle: 'Score Breakdown',
    scoreTotal: 'Total',
    paymentHumanWins: 'Each player pays {name} {pts} pts',
    paymentHumanLoses: 'Each player pays {winner} {pts} pts',

    // ── Score line labels ─────────────────────────────────────────────────────
    scoreLabelBase: 'Base',
    scoreLabelPungOf: 'Pung of {name}',
    scoreLabelKongOf: 'Kong of {name}',
    scoreLabelConcealedPungOf: 'Concealed Pung of {name}',
    scoreLabelConcealedKongOf: 'Concealed Kong of {name}',
    scoreLabelSevenPairs: 'Seven Pairs',
    scoreLabelAllConcealed: 'All Concealed',
    scoreLabelAllPungs: 'All Pungs',
    scoreLabelAllTerminalsHonours: 'All Terminals & Honours',
    scoreLabelAllHonours: 'All Honours',
    scoreLabelFullFlush: 'Full Flush',
    scoreLabelHalfFlush: 'Half Flush',
    scoreLabelThreeDragons: 'Three Dragons',
    scoreLabelFourWinds: 'Four Winds',
    scoreLabelSeatWind: 'Seat Wind',
    scoreLabelPrevailingWind: 'Prevailing Wind',
    scoreLabelDragonPair: 'Dragon Pair',
    scoreLabelSeatWindPair: 'Seat Wind Pair',
    scoreLabelPrevailingWindPair: 'Prevailing Wind Pair',
    scoreLabelFlower: 'Flower: {name}',
    scoreLabelOwnFlower: 'Own Flower: {name}',
    scoreLabelSeason: 'Season: {name}',
    scoreLabelOwnSeason: 'Own Season: {name}',

    // ── Bonus tile names (used in score labels) ───────────────────────────────
    bonusTilePlum: 'Plum',
    bonusTileOrchid: 'Orchid',
    bonusTileChrysanthemum: 'Chrysanthemum',
    bonusTileBamboo: 'Bamboo',
    bonusTileSpring: 'Spring',
    bonusTileSummer: 'Summer',
    bonusTileAutumn: 'Autumn',
    bonusTileWinter: 'Winter',

    // ── Tile names (used in score labels) ─────────────────────────────────────
    tileBamboo: 'Bamboo',
    tileCircle: 'Circle',
    tileCharacter: 'Character',
    tileEastWind: 'East Wind',
    tileSouthWind: 'South Wind',
    tileWestWind: 'West Wind',
    tileNorthWind: 'North Wind',
    tileRedDragon: 'Red Dragon',
    tileGreenDragon: 'Green Dragon',
    tileWhiteDragon: 'White Dragon',

    // ── Detailed score dialog ─────────────────────────────────────────────────
    detailedScoreTitle: 'Detailed Score',
    detailedScoreGame: 'Game',
    detailedScoreTotal: 'Total',
    detailedScoreDealerTooltip: 'Dealer in this game',

    // ── Session over ──────────────────────────────────────────────────────────
    sessionOver: 'Session Over',
    sessionWins: '{name} wins!',

    // ── New session confirm ───────────────────────────────────────────────────
    confirmNewSessionMsg: 'Start a new session? All current session scores will be lost.',

    // ── Action log ────────────────────────────────────────────────────────────
    actionLogHeader: 'Action log',
    actionDrew: '{name} drew a tile',
    actionBonusTileDraw: '{name} set aside {tile} (bonus tile) and drew a replacement',
    actionDiscarded: '{name} discarded {tile}',
    actionPung: '{name} claimed a Pung',
    actionChow: '{name} claimed a Chow',
    actionKong: '{name} claimed a Kong',
    actionMahjong: '{name} declared Mahjong!',
    actionDealtTiles: '{name} dealt tiles from the wall',

    // ── Dealer position tooltip ───────────────────────────────────────────────
    dealPositionTooltip: '{pos} of 4 dealers in this round',

    // ── About dialog ──────────────────────────────────────────────────────────
    aboutTitle: 'About Mahjong',
    aboutVersion: 'Version',
    aboutAuthor: 'Author',
    aboutFeedback:
      'If you have any feedback or suggestions, let me know via mahjong@claaswilke.de or',
    aboutGithub: 'report issues on GitHub',

    // ── Discard history overlay ───────────────────────────────────────────────
    discardHistoryTitle: 'Discard History',

    // ── Rules page ────────────────────────────────────────────────────────────
    rulesTitle: 'Mahjong Rules',

    rulesTileTypesHeading: 'Tile Types',
    rulesTileTypesBody:
      'The standard set has 136 tiles across three suit families and two honour families. Four tiles of each kind exist.',
    rulesFamilyBamboo: 'Bamboo',
    rulesFamilyCircles: 'Circles',
    rulesFamilyCharacters: 'Characters',
    rulesFamilyWinds: 'Winds',
    rulesFamilyDragons: 'Dragons',

    rulesTurnFlowHeading: 'Turn Flow',
    rulesTurnFlowBody:
      'On your turn: draw one tile from the wall, then discard one tile from your hand. The other players may then claim your discard.',

    rulesTargetHeading: 'Target',
    rulesTargetBody:
      'Collect four sets (Pungs, Kongs, or Chows) plus one pair — 14 tiles in total. Declaring a Kong grants a replacement tile from the wall, so your hand may briefly hold more than 14 tiles.',

    rulesClaimingHeading: 'Claiming Discards',
    rulesClaimPung: "claim any player's discard to complete a triplet (three identical tiles).",
    rulesClaimChow:
      "claim the left-hand neighbor's discard to complete a sequence of three consecutive suit tiles.",
    rulesClaimKong:
      "claim any player's discard to complete a quad (four identical tiles). Draw a replacement tile from the wall end.",
    rulesClaimPriority: 'Mahjong > Pung / Kong > Chow.',
    rulesClaimPriorityLabel: 'Priority',
    rulesClaimOpenLocked:
      'A claimed set is placed face-up next to your hand (open). Its tiles are locked — they cannot be discarded.',

    rulesWinningHeading: 'Winning',
    rulesWinningBody:
      "Declare Mahjong when your hand forms four sets (Pungs, Kongs, or Chows) plus one pair. You can win on a self-drawn tile or by claiming an opponent's discard.",
    rulesPair: 'Pair',
    rulesPung: 'Pung',
    rulesChow: 'Chow',

    rulesScoringHeading: 'Scoring',
    rulesScoringIntro: 'The winner scores points; each loser pays the winner the full score.',

    rulesKeyTermsHeading: 'Key Terms',
    rulesTermSimples: 'Simples',
    rulesTermSimplesDesc:
      'suit tiles numbered 2–8. They score fewer points but are easier to form sets with.',
    rulesTermTerminals: 'Terminals',
    rulesTermTerminalsDesc:
      'suit tiles numbered 1 or 9. They score more points and cannot be part of a Chow that extends beyond the suit boundaries.',
    rulesTermHonours: 'Honours',
    rulesTermHonoursDesc:
      'wind tiles (East, South, West, North) and dragon tiles (Red, Green, White). Honours cannot form Chows — only Pungs or Kongs.',
    rulesTermConcealed: 'Concealed',
    rulesTermConcealedDesc:
      'a set built entirely from drawn tiles, never claimed from a discard. Concealed Pungs and Kongs score double the melded value because the opponent had no warning.',
    rulesTermMelded: 'Melded (Declared)',
    rulesTermMeldedDesc:
      "a set claimed from another player's discard and placed face-up on the table. Melded sets score the base value without doubling.",

    rulesBaseScoreHeading: 'Base Score',
    rulesBaseScoreBody: 'Every winning hand starts at 8 points.',

    rulesSetScoresHeading: 'Set Scores',
    rulesPungSimples: 'Pung of simples',
    rulesPungSimplesDesc: '(2–8): +2 pts melded, +4 pts concealed.',
    rulesPungSimplesLabel: 'melded',
    rulesPungHonours: 'Pung of terminals or honours',
    rulesPungHonoursDesc: '(1, 9, wind, dragon): +4 pts melded, +8 pts concealed.',
    rulesLabelTerminal: 'terminal',
    rulesLabelWind: 'wind',
    rulesLabelDragon: 'dragon',
    rulesKong: 'Kong',
    rulesKongDesc:
      'four identical tiles. Scores double the equivalent Pung value: +4 pts (simples melded), +8 pts (terminals/honours melded). A concealed Kong doubles again: +8 pts / +16 pts.',
    rulesLabelKong: 'Kong',

    rulesHandBonusesHeading: 'Hand Bonuses',
    rulesSevenPairs: 'Seven Pairs',
    rulesSevenPairsDesc:
      'an alternative winning hand: exactly seven different pairs (all 14 tiles in hand, no declared sets): +4 pts.',
    rulesAllConcealed: 'All Concealed',
    rulesAllConcealedDesc: 'all four sets formed from drawn tiles (no melded sets): +10 pts.',
    rulesAllPungs: 'All Pungs',
    rulesAllPungsDesc: 'four Pungs or Kongs, no Chows in the hand: +6 pts.',
    rulesFullFlush: 'Full Flush',
    rulesFullFlushDesc:
      'every tile (including the pair) belongs to one suit, no honour tiles: +12 pts.',
    rulesHalfFlush: 'Half Flush',
    rulesHalfFlushDesc: 'all suit tiles from one suit, mixed with honour tiles: +4 pts.',
    rulesAllTerminalsHonours: 'All Terminals & Honours',
    rulesAllTerminalsHonoursDesc:
      'every tile (including declared sets) is a 1, a 9, a wind, or a dragon — no simples: +4 pts.',
    rulesAllHonours: 'All Honours',
    rulesAllHonoursDesc:
      'every tile is a wind or dragon tile — no suit tiles at all: +8 pts. A hand that qualifies for All Honours does not also score All Terminals & Honours.',
    rulesThreeDragons: 'Three Dragons',
    rulesThreeDragonsDesc:
      'Pungs (or Kongs) of all three dragon types (Red, Green, White): +16 pts.',
    rulesFourWinds: 'Four Winds',
    rulesFourWindsDesc:
      'Pungs (or Kongs) of all four wind types (East, South, West, North): +16 pts.',

    rulesWindBonusesHeading: 'Wind Bonuses',
    rulesSeatWindPung: 'Seat Wind Pung',
    rulesSeatWindPungDesc:
      'a Pung or Kong of your own current wind (e.g. East Wind Pung when you are East): +2 pts.',
    rulesPrevailingWindPung: 'Prevailing Wind Pung',
    rulesPrevailingWindPungDesc:
      'a Pung or Kong of the round’s wind (e.g. East Wind Pung during the East Round): +2 pts. Stacks with the seat wind bonus if both apply.',
    rulesSpecialPair: 'Special pair',
    rulesSpecialPairDesc: 'a pair of a dragon, your seat wind, or the prevailing wind: +2 pts.',

    rulesBonusTilesHeading: 'Bonus Tiles',
    rulesBonusTilesIntro:
      'Flowers and seasons are optional bonus tiles (enable in Settings → Bonus Tiles). The set contains four flowers (Plum, Orchid, Chrysanthemum, Bamboo) and four seasons (Spring, Summer, Autumn, Winter), one of each.',
    rulesBonusTilesMechanic:
      'When a bonus tile is drawn, it is automatically set aside face-up and a replacement tile is drawn from the wall.',
    rulesBonusTilesScoring:
      'Each bonus tile scores +1 pt. If the tile number (1–4) matches your seat position (East = 1, South = 2, West = 3, North = 4), it scores +2 pts instead.',
    rulesBonusTilesFlowersLabel: 'Flowers',
    rulesBonusTilesSeasonsLabel: 'Seasons',

    rulesSessionHeading: 'Session Structure',
    rulesSessionBody: 'A full session consists of four rounds — East, South, West, and North.',
    rulesSessionRounds:
      'Each round has four games, one per player as dealer. The dealer sits East for that game.',
    rulesSessionDealer:
      'Dealer’s privilege: if the dealer wins, they deal again (an extra game in that round position).',
    rulesSessionScores:
      'Session scores accumulate across all games. The player with the highest total after all four rounds wins the session.',
    rulesDealerPrivilege: "Dealer's privilege",
  },

  de: {
    // ── Header menus ──────────────────────────────────────────────────────────
    menuMatch: 'Partie',
    menuSettings: 'Einstellungen',
    menuHelp: 'Hilfe',
    menuDetailedScore: 'Detaillierte Punkteaufstellung',
    menuChangeName: 'Namen ändern',
    menuNewSession: 'Neue Partie',
    menuRules: 'Regeln',
    menuAbout: 'Über Mahjong',
    settingsNpcDifficulty: 'KI-Schwierigkeit',
    settingsLanguage: 'Sprache',
    settingsBonusTiles: 'Bonussteine',

    // ── Difficulty options ────────────────────────────────────────────────────
    diffRandom: 'Zufällig',
    diffDefensive: 'Defensiv',
    diffOffensive: 'Offensiv',
    diffExpert: 'Experte',

    // ── Round / deal position ─────────────────────────────────────────────────
    roundEast: 'Ostrunde',
    roundSouth: 'Südrunde',
    roundWest: 'Westrunde',
    roundNorth: 'Nordrunde',
    deal1st: '1.',
    deal2nd: '2.',
    deal3rd: '3.',
    deal4th: '4.',
    dealer: 'Geber',

    // ── Wind display names ────────────────────────────────────────────────────
    windEast: 'Ost',
    windSouth: 'Süd',
    windWest: 'West',
    windNorth: 'Nord',

    // ── Default player name ───────────────────────────────────────────────────
    you: 'Du',

    // ── Banners ───────────────────────────────────────────────────────────────
    humanWinBanner: 'Mahjong! {name} gewinnt!',
    npcWinBanner: '{name} gewinnt!',
    drawBanner: 'Unentschieden — Mauer erschöpft',
    pts: 'Pkt.',

    // ── Action buttons ────────────────────────────────────────────────────────
    btnScoreBreakdown: 'Punkteaufschlüsselung',
    btnNextGame: 'Nächstes Spiel',
    btnMahjong: 'Mahjong!',
    btnConcealedKong: 'Verdeckter Kong',
    btnPromoteKong: 'Zu Kong aufwerten',
    btnKong: 'Kong',
    btnPung: 'Pung',
    btnChow: 'Chow',
    btnSkip: 'Überspringen',
    btnDiscard: 'Ablegen',
    btnDraw: 'Ziehen',
    btnNewSession: 'Neue Partie',
    btnCancel: 'Abbrechen',

    // ── Wall ──────────────────────────────────────────────────────────────────
    wallTilesRemaining: '{count} Steine verbleiben auf der Mauer',

    // ── Score dialog ──────────────────────────────────────────────────────────
    scoreBreakdownTitle: 'Punkteaufschlüsselung',
    scoreTotal: 'Gesamt',
    paymentHumanWins: 'Jeder Spieler zahlt {name} {pts} Pkt.',
    paymentHumanLoses: 'Jeder Spieler zahlt {winner} {pts} Pkt.',

    // ── Score line labels ─────────────────────────────────────────────────────
    scoreLabelBase: 'Basis',
    scoreLabelPungOf: 'Pung von {name}',
    scoreLabelKongOf: 'Kong von {name}',
    scoreLabelConcealedPungOf: 'Verdeckter Pung von {name}',
    scoreLabelConcealedKongOf: 'Verdeckter Kong von {name}',
    scoreLabelSevenPairs: 'Sieben Paare',
    scoreLabelAllConcealed: 'Alle verdeckt',
    scoreLabelAllPungs: 'Alle Pungs',
    scoreLabelAllTerminalsHonours: 'Alle Terminal- und Ehrensteine',
    scoreLabelAllHonours: 'Nur Ehrensteine',
    scoreLabelFullFlush: 'Full Flush',
    scoreLabelHalfFlush: 'Half Flush',
    scoreLabelThreeDragons: 'Drei Drachen',
    scoreLabelFourWinds: 'Vier Winde',
    scoreLabelSeatWind: 'Sitzwind',
    scoreLabelPrevailingWind: 'Rundwind',
    scoreLabelDragonPair: 'Drachen-Paar',
    scoreLabelSeatWindPair: 'Sitzwind-Paar',
    scoreLabelPrevailingWindPair: 'Rundwind-Paar',
    scoreLabelFlower: 'Blume: {name}',
    scoreLabelOwnFlower: 'Eigene Blume: {name}',
    scoreLabelSeason: 'Jahreszeit: {name}',
    scoreLabelOwnSeason: 'Eigene Jahreszeit: {name}',

    // ── Bonus tile names (used in score labels) ───────────────────────────────
    bonusTilePlum: 'Pflaume',
    bonusTileOrchid: 'Orchidee',
    bonusTileChrysanthemum: 'Chrysantheme',
    bonusTileBamboo: 'Bambus',
    bonusTileSpring: 'Frühling',
    bonusTileSummer: 'Sommer',
    bonusTileAutumn: 'Herbst',
    bonusTileWinter: 'Winter',

    // ── Tile names (used in score labels) ─────────────────────────────────────
    tileBamboo: 'Bambus',
    tileCircle: 'Kreis',
    tileCharacter: 'Zeichen',
    tileEastWind: 'Ostwind',
    tileSouthWind: 'Südwind',
    tileWestWind: 'Westwind',
    tileNorthWind: 'Nordwind',
    tileRedDragon: 'Roter Drache',
    tileGreenDragon: 'Grüner Drache',
    tileWhiteDragon: 'Weißer Drache',

    // ── Detailed score dialog ─────────────────────────────────────────────────
    detailedScoreTitle: 'Gesamtübersicht',
    detailedScoreGame: 'Spiel',
    detailedScoreTotal: 'Gesamt',
    detailedScoreDealerTooltip: 'Geber in dieser Partie',

    // ── Session over ──────────────────────────────────────────────────────────
    sessionOver: 'Spielende',
    sessionWins: '{name} gewinnt!',

    // ── New session confirm ───────────────────────────────────────────────────
    confirmNewSessionMsg: 'Neue Partie starten? Alle aktuellen Punkte gehen verloren.',

    // ── Action log ────────────────────────────────────────────────────────────
    actionLogHeader: 'Aktionsprotokoll',
    actionDrew: '{name} zog einen Stein',
    actionBonusTileDraw: '{name} legte {tile} (Bonusstein) beiseite und zog einen Ersatz',
    actionDiscarded: '{name} legte {tile} ab',
    actionPung: '{name} beanspruchte ein Pung',
    actionChow: '{name} beanspruchte ein Chow',
    actionKong: '{name} beanspruchte ein Kong',
    actionMahjong: '{name} erklärte Mahjong!',
    actionDealtTiles: '{name} teilte Steine von der Mauer aus',

    // ── Dealer position tooltip ───────────────────────────────────────────────
    dealPositionTooltip: '{pos} von 4 Gebern in dieser Runde',

    // ── About dialog ──────────────────────────────────────────────────────────
    aboutTitle: 'Über Mahjong',
    aboutVersion: 'Version',
    aboutAuthor: 'Autor',
    aboutFeedback:
      'Wenn Sie Feedback oder Anregungen haben, schreiben Sie mir gerne an mahjong@claaswilke.de oder',
    aboutGithub: 'melden Sie Probleme auf GitHub',

    // ── Discard history overlay ───────────────────────────────────────────────
    discardHistoryTitle: 'Abwurfverlauf',

    // ── Rules page ────────────────────────────────────────────────────────────
    rulesTitle: 'Mahjong-Regeln',

    rulesTileTypesHeading: 'Steinarten',
    rulesTileTypesBody:
      'Das Standardset enthält 136 Steine bestehend aus drei Farben und zwei "Ehrenfamilien".',
    rulesFamilyBamboo: 'Bambus',
    rulesFamilyCircles: 'Kreise',
    rulesFamilyCharacters: 'Zeichen',
    rulesFamilyWinds: 'Winde',
    rulesFamilyDragons: 'Drachen',

    rulesTurnFlowHeading: 'Spielablauf',
    rulesTurnFlowBody:
      'Ihr Zug: Ziehen Sie einen Stein von der Mauer, dann legen Sie einen Stein aus Ihrer Hand ab. Die anderen Spieler können Ihren abgelegten Stein beanspruchen.',

    rulesTargetHeading: 'Spielziel',
    rulesTargetBody:
      'Sammeln Sie vier Sätze (Pungs, Kongs oder Chows) und ein Paar – insgesamt 14 Steine. Beim Erklären eines Kongs erhalten Sie einen Ersatzstein von der Mauer, sodass Ihre Hand dann mehr als 14 Steine umfassen kann.',

    rulesClaimingHeading: 'Steine beanspruchen',
    rulesClaimPung:
      'Beanspruchen Sie den Abwurf eines beliebigen Spielers, um einen Pung (drei identische Steine) zu vervollständigen.',
    rulesClaimChow:
      'Beanspruchen Sie den Abwurf Ihres linken Nachbarn, um eine Sequenz aus drei aufeinanderfolgenden Steinen zu vervollständigen.',
    rulesClaimKong:
      'Beanspruchen Sie den Abwurf eines beliebigen Spielers, um einen Kong (vier identische Steine) zu vervollständigen. Ziehen Sie einen Ersatzstein vom Mauerende.',
    rulesClaimPriority: 'Mahjong > Pung / Kong > Chow.',
    rulesClaimPriorityLabel: 'Priorität',
    rulesClaimOpenLocked:
      'Ein beanspruchter Satz wird offen neben der Hand ausgelegt. Seine Steine sind gesperrt – sie können nicht mehr abgeworfen werden.',

    rulesWinningHeading: 'Gewinnen',
    rulesWinningBody:
      'Erklären Sie Mahjong, wenn Ihre Hand vier Sätze (Pungs, Kongs oder Chows) plus ein Paar bildet. Sie können auf einen selbst gezogenen Stein oder durch Beanspruchen des Abwurfs eines Gegners gewinnen.',
    rulesPair: 'Paar',
    rulesPung: 'Pung',
    rulesChow: 'Chow',

    rulesScoringHeading: 'Punktwertung',
    rulesScoringIntro:
      'Der Gewinner erhält Punkte; jeder Verlierer zahlt dem Gewinner den vollen Betrag.',

    rulesKeyTermsHeading: 'Schlüsselbegriffe',
    rulesTermSimples: 'Einfache Steine',
    rulesTermSimplesDesc:
      'Farbsteine mit den Zahlen 2–8. Sie erzielen weniger Punkte, lassen sich aber leichter zu Sätzen kombinieren.',
    rulesTermTerminals: 'Terminalsteine',
    rulesTermTerminalsDesc:
      'Farbsteine mit der Zahl 1 oder 9. Sie erzielen mehr Punkte und können nicht Teil eines Chows sein, das über die Suitgrenzen hinausgeht.',
    rulesTermHonours: 'Ehrensteine',
    rulesTermHonoursDesc:
      'Windsteine (Ost, Süd, West, Nord) und Drachensteine (Rot, Grün, Weiß). Ehrensteine können keine Chows bilden — nur Pungs oder Kongs.',
    rulesTermConcealed: 'Verdeckt',
    rulesTermConcealedDesc:
      'Ein Satz, der ausschließlich aus gezogenen Steinen besteht und nie aus einem Abwurf beansprucht wurde. Verdeckte Pungs und Kongs erzielen den doppelten Wert, da der Gegner keine Warnung hatte.',
    rulesTermMelded: 'Offen (Deklariert)',
    rulesTermMeldedDesc:
      'Ein Satz, der aus dem Abwurf eines anderen Spielers beansprucht und offen auf den Tisch gelegt wurde. Offene Sätze erhalten den Grundwert ohne Verdoppelung.',

    rulesBaseScoreHeading: 'Grundpunkte',
    rulesBaseScoreBody: 'Jede gewinnende Hand beginnt mit 8 Punkten.',

    rulesSetScoresHeading: 'Satzpunkte',
    rulesPungSimples: 'Pung aus einfachen Steinen',
    rulesPungSimplesDesc: '(2–8): +2 Pkt. offen, +4 Pkt. verdeckt.',
    rulesPungSimplesLabel: 'offen',
    rulesPungHonours: 'Pung aus Terminal- oder Ehrensteinen',
    rulesPungHonoursDesc: '(1, 9, Wind, Drache): +4 Pkt. offen, +8 Pkt. verdeckt.',
    rulesLabelTerminal: 'Terminal',
    rulesLabelWind: 'Wind',
    rulesLabelDragon: 'Drache',
    rulesKong: 'Kong',
    rulesKongDesc:
      'Vier identische Steine. Erzielt den doppelten Pung-Wert: +4 Pkt. (einfache offen), +8 Pkt. (Terminals/Ehrensteine offen). Ein verdeckter Kong verdoppelt erneut: +8 Pkt. / +16 Pkt.',
    rulesLabelKong: 'Kong',

    rulesHandBonusesHeading: 'Handboni',
    rulesSevenPairs: 'Sieben Paare',
    rulesSevenPairsDesc:
      'eine alternative Gewinnhand: genau sieben verschiedene Paare (alle 14 Steine in der Hand, keine offenen Sätze): +4 Pkt.',
    rulesAllConcealed: 'Vollständig verdeckt',
    rulesAllConcealedDesc: 'Alle vier Sätze aus gezogenen Steinen (keine offenen Sätze): +10 Pkt.',
    rulesAllPungs: 'Nur Pungs',
    rulesAllPungsDesc: 'Vier Pungs oder Kongs, keine Chows in der Hand: +6 Pkt.',
    rulesFullFlush: 'Volle Farbe',
    rulesFullFlushDesc:
      'Alle Steine (einschließlich Paar) einer einzigen Farbe, keine Ehrensteine: +12 Pkt.',
    rulesHalfFlush: 'Halbe Farbe',
    rulesHalfFlushDesc: 'Alle Farbsteine einer Farbe, gemischt mit Ehrensteinen: +4 Pkt.',
    rulesAllTerminalsHonours: 'Alle Terminals & Ehrensteine',
    rulesAllTerminalsHonoursDesc:
      'Jeder Stein (inkl. offener Sätze) ist eine 1, eine 9, ein Wind- oder Drachenstein — keine einfachen Steine: +4 Pkt.',
    rulesAllHonours: 'Nur Ehrensteine',
    rulesAllHonoursDesc:
      'Jeder Stein ist ein Wind- oder Drachenstein — keine Farbsteine: +8 Pkt. Eine Hand, die für „Nur Ehrensteine" qualifiziert, erzielt keinen zusätzlichen „Alle Terminals & Ehrensteine"-Bonus.',
    rulesThreeDragons: 'Drei Drachen',
    rulesThreeDragonsDesc: 'Pungs (oder Kongs) aller drei Drachenarten (Rot, Grün, Weiß): +16 Pkt.',
    rulesFourWinds: 'Vier Winde',
    rulesFourWindsDesc: 'Pungs (oder Kongs) aller vier Windarten (Ost, Süd, West, Nord): +16 Pkt.',

    rulesWindBonusesHeading: 'Windboni',
    rulesSeatWindPung: 'Eigener Wind (Pung)',
    rulesSeatWindPungDesc:
      'Ein Pung oder Kong Ihres eigenen aktuellen Winds (z. B. Ostwind-Pung, wenn Sie Ost sind): +2 Pkt.',
    rulesPrevailingWindPung: 'Rundenwind (Pung)',
    rulesPrevailingWindPungDesc:
      'Ein Pung oder Kong des Rundenwinds (z. B. Ostwind-Pung in der Ostrunde): +2 Pkt. Addiert sich zu dem eigenen Wind-Bonus, wenn beides zutrifft.',
    rulesSpecialPair: 'Sonderpaar',
    rulesSpecialPairDesc:
      'Ein Paar aus einem Drachen, Ihrem eigenen Wind oder dem Rundenwind: +2 Pkt.',

    rulesBonusTilesHeading: 'Bonussteine',
    rulesBonusTilesIntro:
      'Blumen und Jahreszeiten sind optionale Bonussteine (aktivierbar unter Einstellungen → Bonussteine). Das Set enthält vier Blumen (Pflaume, Orchidee, Chrysantheme, Bambus) und vier Jahreszeiten (Frühling, Sommer, Herbst, Winter), jeweils einmal.',
    rulesBonusTilesMechanic:
      'Wird ein Bonusstein gezogen, wird er automatisch offen beiseitegelegt und ein Ersatzstein von der Mauer gezogen.',
    rulesBonusTilesScoring:
      'Jeder Bonusstein zählt +1 Pkt. Entspricht die Zahl des Steins (1–4) Ihrer Sitzposition (Ost = 1, Süd = 2, West = 3, Nord = 4), zählt er +2 Pkt.',
    rulesBonusTilesFlowersLabel: 'Blumen',
    rulesBonusTilesSeasonsLabel: 'Jahreszeiten',

    rulesSessionHeading: 'Partiestruktur',
    rulesSessionBody: 'Eine vollständige Partie besteht aus vier Runden — Ost, Süd, West und Nord.',
    rulesSessionRounds:
      'Jede Runde hat vier Spiele, eines pro Spieler als Geber. Der Geber sitzt in dieser Runde im Osten.',
    rulesSessionDealer:
      'Geberprivileg: Wenn der Geber gewinnt, gibt er erneut (ein zusätzliches Spiel in dieser Rundenposition).',
    rulesSessionScores:
      'Die Gesamtpunkte werden über alle Spiele hinweg aufaddiert. Der Spieler mit der höchsten Gesamtpunktzahl nach allen vier Runden gewinnt die Partie.',
    rulesDealerPrivilege: 'Geberprivileg',
  },
} satisfies Record<string, Record<string, string>>

export type StringKey = keyof (typeof STRINGS)['en']

function interpolate(template: string, params?: Record<string, string | number>): string {
  if (!params) return template
  return Object.entries(params).reduce(
    (s, [k, v]) => s.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v)),
    template
  )
}

export function translate(
  lang: Lang,
  key: StringKey,
  params?: Record<string, string | number>
): string {
  const dict = STRINGS[lang] as Record<string, string>
  const template = dict[key] ?? (STRINGS['en'] as Record<string, string>)[key] ?? key
  return interpolate(template, params)
}

export function makeT(lang: Lang) {
  return (key: StringKey, params?: Record<string, string | number>) => translate(lang, key, params)
}

export function localiseScoreLabel(label: string, t: ReturnType<typeof makeT>): string {
  const translateTileName = (name: string): string => {
    const suit = name.match(/^(Bamboo|Circle|Character) (\d+)$/)
    if (suit) {
      const key = { Bamboo: 'tileBamboo', Circle: 'tileCircle', Character: 'tileCharacter' }[
        suit[1]
      ] as StringKey
      return `${t(key)} ${suit[2]}`
    }
    const wind = name.match(/^(East|South|West|North) Wind$/)
    if (wind) {
      const key = {
        East: 'tileEastWind',
        South: 'tileSouthWind',
        West: 'tileWestWind',
        North: 'tileNorthWind',
      }[wind[1]] as StringKey
      return t(key)
    }
    const dragon = name.match(/^(Red|Green|White) Dragon$/)
    if (dragon) {
      const key = {
        Red: 'tileRedDragon',
        Green: 'tileGreenDragon',
        White: 'tileWhiteDragon',
      }[dragon[1]] as StringKey
      return t(key)
    }
    return name
  }

  const BONUS_TILE_NAMES: Record<string, StringKey> = {
    Plum: 'bonusTilePlum',
    Orchid: 'bonusTileOrchid',
    Chrysanthemum: 'bonusTileChrysanthemum',
    Bamboo: 'bonusTileBamboo',
    Spring: 'bonusTileSpring',
    Summer: 'bonusTileSummer',
    Autumn: 'bonusTileAutumn',
    Winter: 'bonusTileWinter',
  }
  const translateBonusTileName = (name: string): string => {
    const key = BONUS_TILE_NAMES[name]
    return key ? t(key) : name
  }

  const static_: Record<string, StringKey> = {
    Base: 'scoreLabelBase',
    'Seven Pairs': 'scoreLabelSevenPairs',
    'All Concealed': 'scoreLabelAllConcealed',
    'All Pungs': 'scoreLabelAllPungs',
    'All Terminals & Honours': 'scoreLabelAllTerminalsHonours',
    'All Honours': 'scoreLabelAllHonours',
    'Full Flush': 'scoreLabelFullFlush',
    'Half Flush': 'scoreLabelHalfFlush',
    'Three Dragons': 'scoreLabelThreeDragons',
    'Four Winds': 'scoreLabelFourWinds',
    'Seat Wind': 'scoreLabelSeatWind',
    'Prevailing Wind': 'scoreLabelPrevailingWind',
    'Dragon Pair': 'scoreLabelDragonPair',
    'Seat Wind Pair': 'scoreLabelSeatWindPair',
    'Prevailing Wind Pair': 'scoreLabelPrevailingWindPair',
  }
  if (static_[label]) return t(static_[label])

  const patterns: [RegExp, StringKey, boolean][] = [
    [/^Concealed Kong of (.+)$/, 'scoreLabelConcealedKongOf', false],
    [/^Concealed Pung of (.+)$/, 'scoreLabelConcealedPungOf', false],
    [/^Kong of (.+)$/, 'scoreLabelKongOf', false],
    [/^Pung of (.+)$/, 'scoreLabelPungOf', false],
    [/^Own Flower: (.+)$/, 'scoreLabelOwnFlower', true],
    [/^Own Season: (.+)$/, 'scoreLabelOwnSeason', true],
    [/^Flower: (.+)$/, 'scoreLabelFlower', true],
    [/^Season: (.+)$/, 'scoreLabelSeason', true],
  ]
  for (const [re, key, isBonus] of patterns) {
    const m = label.match(re)
    if (m) return t(key, { name: isBonus ? translateBonusTileName(m[1]) : translateTileName(m[1]) })
  }
  return label
}
