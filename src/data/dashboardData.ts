/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Wednesday, December 23, 2026 morning briefing (ESPN).
 * Do not invent stats, scores, players, or dates.
 */

export type TabId =
  | 'all'
  | 'heat'
  | 'nba'
  | 'cfb'
  | 'nfl'
  | 'canes'

export type InjuryStatus = 'OUT' | 'QUESTIONABLE' | 'PROBABLE' | 'SCRATCHED'

export interface LinkRef {
  label: string
  href: string
}

export interface WatchItem {
  time: string
  sport: string
  title: string
  detail: string
  featured?: boolean
}

export interface SnapshotChip {
  label: string
  value: string
  hint: string
}

export interface HeatGame {
  date: string
  opponent: string
  result: 'W' | 'L'
  score: string
  note: string
}

export interface PlayerAverage {
  name: string
  gp: number
  ppg: number
  rpg: number
  apg: number
  fgPct: number
  featured?: boolean
}

export interface InjuryRow {
  player: string
  status: InjuryStatus
  detail: string
}

export interface UpcomingGame {
  date: string
  time: string
  opponent: string
  tv: string
  featured?: boolean
  note?: string
}

export interface NewsItem {
  text: string
  links?: LinkRef[]
}

export interface GiannisGame {
  date: string
  opp: string
  result: 'W' | 'L'
  pts: number
  reb: number
  ast: number
  fg: string
}

export interface StandingRow {
  rank: number
  team: string
  record: string
  gb: string
  streak: string
  last10: string
  heat?: boolean
  bucks?: boolean
}

export interface ScoreLine {
  matchup: string
  final: string
  star: string
  overtime?: boolean
}

export interface StarWatchRow {
  name: string
  team: string
  ppg: number
  rpg: number | null
  apg: number | null
  latest: string
  featured?: boolean
}

export interface ScorerRow {
  name: string
  team: string
  value: number
  unit: string
  note: string
}

export interface CfbGame {
  round: string
  final: string
  story: string
}

export interface NflGame {
  date: string
  matchup: string
  final: string
  note: string
}

export const dashboard = {
  meta: {
    appName: "Parks' Court",
    subtitle: "Parks Jones' Morning Sports HQ",
    dateLabel: 'Wednesday, December 23, 2026',
    dateShort: 'Wed, Dec 23, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — game day! The Heat had Tuesday off, so the last game is still Monday's 128-122 win over the Bulls. Miami is 20-9 and 2nd in the East, and Chicago comes back tonight at 7:30 PM ET for the rematch. Giannis is cooking at 27.4 points and 12.7 boards a game. Let's go.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Wednesday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Wed, Dec 23',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '20-9',
      hint: '2nd in East · Tonight 7:30 PM ET vs Bulls',
    },
    {
      label: 'Giannis',
      value: '24 PTS / 9 REB / 4 AST',
      hint: 'Monday vs Bulls',
    },
    {
      label: 'Canes',
      value: '27-6-3',
      hint: 'Sat 7:00 PM ET vs Penguins',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '2:00 PM',
      sport: 'CFB',
      title: 'New Orleans Bowl',
      detail: 'Louisiana at Jacksonville State',
    },
    {
      time: '5:30 PM',
      sport: 'CFB',
      title: 'Armed Forces Bowl',
      detail: 'UTSA at Air Force',
    },
    {
      time: '7:30 PM',
      sport: 'NBA',
      title: 'Bulls at Heat',
      detail: 'Rematch after Monday\'s 128-122 Heat win',
      featured: true,
    },
    {
      time: '7:30 PM',
      sport: 'CFB',
      title: 'Poinsettia Bowl',
      detail: 'Stanford at Oregon State',
    },
    {
      time: '9:00 PM',
      sport: 'CFB',
      title: 'Frisco Bowl',
      detail: 'Liberty at New Mexico',
    },
    {
      time: '10:00 PM',
      sport: 'NBA',
      title: 'Nuggets at Lakers',
      detail: 'Luka and the Lakers host Denver',
    },
  ] satisfies WatchItem[],

  heat: {
    record: '20-9',
    eastRank: '2nd in the East',
    gb: '1 GB of Boston',
    last10: '8-2',
    streak: 'W3',
    home: '13-3',
    road: '7-6',
    homeWinStreak: 13,
    ppg: 118.8,
    ppgRank: '1st in NBA',
    oppPpg: 115.9,
    vsEast: '13-4',
    lastGame: {
      headline: 'Heat 128, Bulls 122',
      when: 'Monday, Dec 21 (Heat did not play Tuesday)',
      recap:
        'Bam Adebayo and Giannis Antetokounmpo each scored 24 points, Klay Thompson made the 3,000th 3-pointer of his career late in the game, and Miami held off Chicago 128-122 for a 13th straight home win. Pelle Larsson had 20 points and 10 rebounds. Norman Powell scored 40 for the Bulls.',
      voice:
        "The Heat had Tuesday off, so the last game is still Monday's 128-122 W over the Bulls. Giannis and Bam each had 24, Pelle went for 20 and 10, and Klay's milestone 3 tied it late. That's 13 straight at home and 2nd in the East. They run it back tonight.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nba/recap?gameId=401910163',
        },
        {
          label: 'Watch highlights',
          href: 'https://www.espn.com/video/clip/_/id/50854233/game-highlights',
        },
      ] satisfies LinkRef[],
    },
    recentGames: [
      {
        date: 'Mon, Dec 21',
        opponent: 'vs Bulls',
        result: 'W',
        score: '128-122',
        note: 'Giannis 24 PTS, 9 REB; Adebayo 24 & 8; Larsson 20 & 10; Thompson 18',
      },
      {
        date: 'Sun, Dec 20',
        opponent: 'vs Kings',
        result: 'W',
        score: '119-107',
        note: 'Giannis 33 PTS, 10 REB, 6 AST, 6 BLK; Adebayo 30 & 15',
      },
      {
        date: 'Fri, Dec 18',
        opponent: 'vs Clippers',
        result: 'W',
        score: '117-106',
        note: 'Giannis 30 PTS, 14 REB; Adebayo 18 & 10',
      },
      {
        date: 'Wed, Dec 16',
        opponent: 'at Grizzlies',
        result: 'L',
        score: '106-113',
        note: 'Adebayo 30 PTS; Giannis 12 PTS, 20 REB',
      },
      {
        date: 'Mon, Dec 14',
        opponent: 'at Bulls',
        result: 'W',
        score: '125-120',
        note: 'Giannis 28 PTS, 13 REB, 10 AST',
      },
    ] satisfies HeatGame[],
    players: [
      {
        name: 'Giannis Antetokounmpo',
        gp: 27,
        ppg: 27.4,
        rpg: 12.7,
        apg: 5.3,
        fgPct: 59.9,
        featured: true,
      },
      { name: 'Bam Adebayo', gp: 29, ppg: 20.1, rpg: 8.7, apg: 3.3, fgPct: 52.3 },
      { name: 'Davion Mitchell', gp: 28, ppg: 15.4, rpg: 2.6, apg: 8.9, fgPct: 49.8 },
      { name: 'Klay Thompson', gp: 28, ppg: 14.3, rpg: 2.0, apg: 2.2, fgPct: 42.0 },
      { name: 'Pelle Larsson', gp: 25, ppg: 11.2, rpg: 3.4, apg: 3.0, fgPct: 50.0 },
      { name: 'Ryan Conwell', gp: 27, ppg: 8.3, rpg: 1.8, apg: 1.5, fgPct: 39.2 },
      { name: 'Andrew Wiggins', gp: 27, ppg: 8.3, rpg: 2.7, apg: 1.5, fgPct: 40.2 },
      { name: 'Bobby Portis', gp: 29, ppg: 7.3, rpg: 5.5, apg: 1.1, fgPct: 37.8 },
    ] satisfies PlayerAverage[],
    injuries: [],
    injuryNote: "ESPN's NBA injury report and Wednesday's Heat-Bulls preview list no Miami Heat players. Andrew Wiggins played 18 minutes Monday.",
    upcoming: [
      {
        date: 'Wed, Dec 23',
        time: '7:30 PM',
        opponent: 'vs Chicago Bulls (12-17)',
        tv: 'League Pass',
        featured: true,
        note: 'Tonight',
      },
      {
        date: 'Fri, Dec 25',
        time: '2:30 PM',
        opponent: 'at Boston Celtics (21-8)',
        tv: 'ABC / ESPN',
        note: 'Christmas Day',
      },
      {
        date: 'Sun, Dec 27',
        time: '6:00 PM',
        opponent: 'vs Charlotte Hornets (10-18)',
        tv: 'League Pass',
      },
      {
        date: 'Tue, Dec 29',
        time: '8:00 PM',
        opponent: 'at Dallas Mavericks (17-11)',
        tv: 'NBC',
      },
      {
        date: 'Thu, Dec 31',
        time: '8:00 PM',
        opponent: 'at Oklahoma City Thunder (15-14)',
        tv: 'League Pass',
      },
      {
        date: 'Sat, Jan 2',
        time: '7:00 PM',
        opponent: 'at New Orleans Pelicans (8-23)',
        tv: 'GCSEN',
      },
    ] satisfies UpcomingGame[],
    news: [
      {
        text: 'Game day: the Bulls are back in Miami tonight at 7:30 PM ET. It is the third meeting this season, and Miami won the last one 128-122 on Monday.',
        links: [
          {
            label: 'Wednesday preview',
            href: 'https://www.espn.com/nba/preview?gameId=401910177',
          },
        ],
      },
      {
        text: 'Chicago is banged up: Jalen Smith (calf) is out tonight, and Caleb Wilson (hand) is listed out.',
      },
      {
        text: 'Miami held off Chicago 128-122 on Monday and stretched the home winning streak to 13 games.',
        links: [
          {
            label: 'Heat-Bulls recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910163',
          },
        ],
      },
      {
        text: 'Klay Thompson made the 3,000th 3-pointer of his career Monday, becoming the third player to reach that number after Stephen Curry and James Harden.',
        links: [
          {
            label: 'Klay reaches 3,000 threes',
            href: 'https://www.espn.com/nba/story/_/id/50854132/heat-klay-thompson-reaches-3000-career-3-pointers',
          },
        ],
      },
      {
        text: 'The Heat are 2nd in the East, a game clear of Philadelphia, and lead the NBA in scoring at 118.8 points per game.',
      },
      {
        text: 'Next up after tonight: Christmas Day at Boston, 2:30 PM ET on ABC / ESPN.',
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 2nd in the East at 20-9, 1 game behind the 21-8 Celtics and a game ahead of the 19-10 76ers. Last 10: 8-2. Streak: W3. Boston has won 9 straight. Detroit moved up to 5th at 17-12 after beating Oklahoma City on Tuesday.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Tonight vs Chicago, 7:30 PM ET',
    averages: {
      ppg: 27.4,
      ppgRank: 'through 27 games',
      rpg: 12.7,
      rpgRank: 'through 27 games',
      apg: 5.3,
      fgPct: 59.9,
      tpPct: 26.4,
      ftPct: 61.2,
      spg: 1.0,
      bpg: 1.4,
      doubleDoubles: 20,
      tripleDoubles: 3,
      games: 27,
    },
    lastFive: [
      {
        date: 'Mon, Dec 21',
        opp: 'vs CHI',
        result: 'W',
        pts: 24,
        reb: 9,
        ast: 4,
        fg: '7-17',
      },
      {
        date: 'Sun, Dec 20',
        opp: 'vs SAC',
        result: 'W',
        pts: 33,
        reb: 10,
        ast: 6,
        fg: '10-18',
      },
      {
        date: 'Fri, Dec 18',
        opp: 'vs LAC',
        result: 'W',
        pts: 30,
        reb: 14,
        ast: 6,
        fg: '13-18',
      },
      {
        date: 'Wed, Dec 16',
        opp: 'at MEM',
        result: 'L',
        pts: 12,
        reb: 20,
        ast: 3,
        fg: '6-11',
      },
      {
        date: 'Mon, Dec 14',
        opp: 'at CHI',
        result: 'W',
        pts: 28,
        reb: 13,
        ast: 10,
        fg: '11-16',
      },
    ] satisfies GiannisGame[],
    notes: [
      {
        text: 'Last game, Monday vs Chicago: 24 points, 9 rebounds, 4 assists, 7-of-17 shooting, and 9-of-12 from the line. He also hit two free throws with 23.4 seconds left for a 124-120 lead.',
        links: [
          {
            label: 'Giannis slam vs Bulls',
            href: 'https://www.espn.com/video/clip/_/id/50853633/giannis-antetokounmpo-rocks-rim-slam',
          },
        ],
      },
      {
        text: 'Over his last five games he is averaging 25.4 points, 13.2 rebounds and 5.8 assists, and the Heat went 4-1.',
      },
      {
        text: 'He has 11 games with 30 or more points this season, plus 20 double-doubles and 3 triple-doubles.',
      },
      {
        text: 'Season line through 27 games: 27.4 PPG, 12.7 RPG, 5.3 APG, 59.9% from the field.',
      },
      {
        text: 'Giannis joked about the math he would need to catch Klay Thompson\'s 3-point total.',
        links: [
          {
            label: 'Giannis on Klay\'s 3s',
            href: 'https://www.espn.com/video/clip/_/id/50855237/giannis-hilariously-breaks-math-need-catch-klay-3-point-record',
          },
        ],
      },
      {
        text: 'His former team, the Bucks, are 5-26 and last in the East. Milwaukee fired general manager Jon Horst on Tuesday.',
        links: [
          {
            label: 'Bucks fire GM Horst',
            href: 'https://www.espn.com/nba/story/_/id/50862295/bucks-fire-gm-horst-wake-suspension-trent-deal',
          },
        ],
      },
    ] satisfies NewsItem[],
  },

  nba: {
    east: [
      { rank: 1, team: 'Celtics', record: '21-8', gb: '-', streak: 'W9', last10: '9-1' },
      {
        rank: 2,
        team: 'Heat',
        record: '20-9',
        gb: '1',
        streak: 'W3',
        last10: '8-2',
        heat: true,
      },
      { rank: 3, team: '76ers', record: '19-10', gb: '2', streak: 'L1', last10: '4-6' },
      { rank: 4, team: 'Hawks', record: '17-11', gb: '3.5', streak: 'L1', last10: '5-5' },
      { rank: 5, team: 'Pistons', record: '17-12', gb: '4', streak: 'W1', last10: '5-5' },
      { rank: 6, team: 'Magic', record: '15-13', gb: '5.5', streak: 'W1', last10: '7-3' },
      { rank: 7, team: 'Knicks', record: '15-14', gb: '6', streak: 'L2', last10: '3-7' },
      { rank: 8, team: 'Cavaliers', record: '13-17', gb: '8.5', streak: 'W2', last10: '4-6' },
      { rank: 9, team: 'Raptors', record: '12-17', gb: '9', streak: 'L1', last10: '4-6' },
      { rank: 10, team: 'Bulls', record: '12-17', gb: '9', streak: 'L2', last10: '5-5' },
      { rank: 11, team: 'Pacers', record: '12-17', gb: '9', streak: 'L1', last10: '6-4' },
      { rank: 12, team: 'Nets', record: '11-18', gb: '10', streak: 'W2', last10: '6-4' },
      { rank: 13, team: 'Wizards', record: '11-19', gb: '10.5', streak: 'W1', last10: '4-6' },
      { rank: 14, team: 'Hornets', record: '10-18', gb: '10.5', streak: 'W1', last10: '6-4' },
      {
        rank: 15,
        team: 'Bucks',
        record: '5-26',
        gb: '17',
        streak: 'L8',
        last10: '2-8',
        bucks: true,
      },
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: 'Spurs', record: '25-6', gb: '-', streak: 'W2', last10: '8-2' },
      { rank: 2, team: 'Lakers', record: '23-6', gb: '1', streak: 'W5', last10: '8-2' },
      { rank: 3, team: 'Rockets', record: '21-8', gb: '3', streak: 'L1', last10: '7-3' },
      { rank: 4, team: 'Timberwolves', record: '20-10', gb: '4.5', streak: 'L3', last10: '6-4' },
      { rank: 5, team: 'Grizzlies', record: '20-11', gb: '5', streak: 'W1', last10: '5-5' },
      { rank: 6, team: 'Mavericks', record: '17-11', gb: '6.5', streak: 'W2', last10: '6-4' },
      { rank: 7, team: 'Trail Blazers', record: '17-12', gb: '7', streak: 'L1', last10: '4-6' },
      { rank: 8, team: 'Nuggets', record: '15-12', gb: '8', streak: 'W1', last10: '4-6' },
      { rank: 9, team: 'Thunder', record: '15-14', gb: '9', streak: 'L1', last10: '5-5' },
      { rank: 10, team: 'Warriors', record: '15-14', gb: '9', streak: 'L1', last10: '5-5' },
      { rank: 11, team: 'Suns', record: '15-14', gb: '9', streak: 'W5', last10: '6-4' },
      { rank: 12, team: 'Pelicans', record: '8-23', gb: '17', streak: 'L5', last10: '2-8' },
      { rank: 13, team: 'Jazz', record: '7-23', gb: '17.5', streak: 'L5', last10: '4-6' },
      { rank: 14, team: 'Clippers', record: '5-23', gb: '18.5', streak: 'L8', last10: '1-9' },
      { rank: 15, team: 'Kings', record: '4-24', gb: '19.5', streak: 'L2', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      {
        matchup: 'Raptors at Wizards',
        final: 'WSH 109, TOR 102',
        star: 'Immanuel Quickley 40 PTS; AJ Dybantsa and Kyshawn George 23 each',
      },
      {
        matchup: 'Pistons at Thunder',
        final: 'DET 127, OKC 117',
        star: 'Shai Gilgeous-Alexander 31 PTS; Duncan Robinson 22 PTS',
      },
      {
        matchup: 'Mavericks at Warriors',
        final: 'DAL 128, GS 118',
        star: 'Cooper Flagg 29 PTS, 8 REB, 7 AST; Brandin Podziemski 29 PTS, 11 AST',
      },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Tuesday night, Dec 22: only three NBA games. Cooper Flagg scored 29 as Dallas beat a Warriors team without Stephen Curry, Draymond Green and Al Horford, 128-118.',
        links: [
          {
            label: 'Mavericks-Warriors highlights',
            href: 'https://www.espn.com/video/clip/_/id/50865072/game-highlights',
          },
          {
            label: 'Mavericks-Warriors recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910171',
          },
        ],
      },
      {
        text: 'Duncan Robinson scored 22 and the short-handed Pistons beat the short-handed Thunder 127-117. SGA scored 31 for Oklahoma City.',
        links: [
          {
            label: 'Pistons-Thunder highlights',
            href: 'https://www.espn.com/video/clip/_/id/50864388/game-highlights',
          },
        ],
      },
      {
        text: 'Immanuel Quickley tied his career high with 40 points, but AJ Dybantsa and Kyshawn George scored 23 apiece as Washington beat Toronto 109-102. Anthony Davis had 15 points and 16 rebounds.',
        links: [
          {
            label: 'Raptors-Wizards highlights',
            href: 'https://www.espn.com/video/clip/_/id/50864032/game-highlights',
          },
        ],
      },
      {
        text: 'The Bucks fired general manager Jon Horst on Tuesday after his NBA suspension over a Gary Trent Jr. deal.',
        links: [
          {
            label: 'Bucks fire GM Horst',
            href: 'https://www.espn.com/nba/story/_/id/50862295/bucks-fire-gm-horst-wake-suspension-trent-deal',
          },
        ],
      },
      {
        text: 'NBA owners unanimously approved a Las Vegas expansion team on Tuesday.',
        links: [
          {
            label: 'Las Vegas expansion approved',
            href: 'https://www.espn.com/nba/story/_/id/50862104/nba-owners-unanimously-approve-las-vegas-expansion-team',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: 'Immanuel Quickley', team: 'TOR', value: 40, unit: 'PTS', note: 'Loss at Washington' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 31, unit: 'PTS', note: 'Loss vs Detroit' },
      { name: 'Cooper Flagg', team: 'DAL', value: 29, unit: 'PTS', note: 'Plus 8 REB, 7 AST at Golden State' },
      { name: 'Brandin Podziemski', team: 'GS', value: 29, unit: 'PTS', note: 'Plus 11 AST in loss vs Dallas' },
      { name: 'AJ Dybantsa', team: 'WSH', value: 23, unit: 'PTS', note: 'Win vs Toronto' },
      { name: 'Kyshawn George', team: 'WSH', value: 23, unit: 'PTS', note: 'Win vs Toronto' },
      { name: 'Duncan Robinson', team: 'DET', value: 22, unit: 'PTS', note: 'Win at Oklahoma City' },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: 'Luka Doncic', team: 'LAL', value: 36.5, unit: 'PPG', note: '39 PTS Monday vs Indiana' },
      { name: 'Victor Wembanyama', team: 'SA', value: 31.9, unit: 'PPG', note: '27 PTS, 12 REB Sunday at New Orleans' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 30.9, unit: 'PPG', note: '31 PTS Tuesday vs Detroit' },
      { name: 'Stephen Curry', team: 'GS', value: 28.9, unit: 'PPG', note: 'Sat out Tuesday vs Dallas' },
      { name: 'Scottie Barnes', team: 'TOR', value: 28.1, unit: 'PPG', note: 'Out, knee' },
      { name: 'Giannis Antetokounmpo', team: 'MIA', value: 27.4, unit: 'PPG', note: '24 PTS Monday vs Bulls' },
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.5,
        rpg: 6.7,
        apg: 7.8,
        latest: 'Mon: 39 PTS, 6 REB, 7 AST in a 109-108 win vs Indiana; Lakers host Denver tonight, 10:00 PM ET',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.9,
        rpg: 3.6,
        apg: 4.1,
        latest: 'Sat out Tuesday vs Dallas (elbow); last played Sun: 31 PTS, 6 AST at Milwaukee. Warriors at Clippers tonight, 10:30 PM ET',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.9,
        rpg: 12.5,
        apg: 3.1,
        latest: 'Sun: 27 PTS, 12 REB at New Orleans; Spurs at Brooklyn tonight, 7:30 PM ET',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.9,
        rpg: 4.1,
        apg: 5.1,
        latest: 'Tue: 31 PTS, 2 REB, 4 AST in a 127-117 loss vs Detroit; Thunder at New Orleans tonight, 8:00 PM ET',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.7,
        rpg: 7.2,
        apg: 6.9,
        latest: 'Sun: 35 PTS, 9 REB vs Detroit; Celtics host Portland tonight, 7:30 PM ET',
      },
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.4,
        rpg: 12.7,
        apg: 5.3,
        latest: 'Mon: 24 PTS, 9 REB, 4 AST vs Chicago; Heat host Bulls tonight, 7:30 PM ET',
        featured: true,
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 17.8,
        rpg: 6.4,
        apg: 6.5,
        latest: 'Mon: 21 PTS, 5 REB, 9 AST in a 107-96 loss at Charlotte; ruled out tonight vs Houston (back)',
      },
    ] satisfies StarWatchRow[],
    injuries: [
      { player: 'LeBron James (PHI)', status: 'OUT', detail: 'Back; ruled out Wednesday vs Houston' },
      { player: 'Stephen Curry (GS)', status: 'OUT', detail: 'Elbow; sat Tuesday vs Dallas, listed out on ESPN\'s report' },
      { player: 'Kyrie Irving (DAL)', status: 'OUT', detail: 'Knee; sitting out Tuesday and Wednesday' },
      { player: 'Anthony Edwards (MIN)', status: 'OUT', detail: 'Knee; week-to-week after arthroscopic surgery' },
      { player: 'Scottie Barnes (TOR)', status: 'OUT', detail: 'Knee; out until at least Dec. 28' },
      { player: 'Cade Cunningham (DET)', status: 'OUT', detail: 'Knee; at least two more weeks' },
      { player: 'Paolo Banchero (ORL)', status: 'OUT', detail: 'Ankle; week-to-week' },
      { player: 'Joel Embiid (PHI)', status: 'OUT', detail: 'Ankle sprain / bone bruise; re-evaluation in one week' },
      { player: 'Jalen Brunson (NY)', status: 'QUESTIONABLE', detail: 'Wrist; day-to-day after a cortisone shot' },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '7:00 PM', matchup: 'Pistons at Hawks' },
      { time: '7:00 PM', matchup: 'Hornets at Magic' },
      { time: '7:00 PM', matchup: 'Cavaliers at Wizards' },
      { time: '7:30 PM', matchup: 'Trail Blazers at Celtics' },
      { time: '7:30 PM', matchup: 'Spurs at Nets' },
      { time: '7:30 PM', matchup: 'Bulls at Heat', featured: true },
      { time: '7:30 PM', matchup: 'Jazz at Knicks' },
      { time: '7:30 PM', matchup: 'Rockets at 76ers' },
      { time: '8:00 PM', matchup: 'Raptors at Grizzlies' },
      { time: '8:00 PM', matchup: 'Timberwolves at Bucks' },
      { time: '8:00 PM', matchup: 'Thunder at Pelicans' },
      { time: '9:00 PM', matchup: 'Pacers at Suns' },
      { time: '10:00 PM', matchup: 'Nuggets at Lakers' },
      { time: '10:00 PM', matchup: 'Mavericks at Kings' },
      { time: '10:30 PM', matchup: 'Warriors at Clippers' },
    ],
  },

  cfb: {
    games: [
      {
        round: 'Puerto Rico Bowl (Tue)',
        final: 'Miami (OH) 28, Delaware 9',
        story: 'Rodney Nelson ran for 124 yards and Drew Bellisari ran for 104 as Miami finished with 317 rushing yards',
      },
      {
        round: 'Cure Bowl (Tue)',
        final: 'Georgia Southern 21, Toledo 13',
        story: 'Georgia Southern won its 8th straight, reached 10 wins for the first time since 2018, and had six sacks',
      },
      {
        round: 'Independence Bowl (Tue)',
        final: 'No. 19 Washington 41, Arizona State 23',
        story: 'Demond Williams Jr. threw for 275 yards and a TD and ran for another score',
      },
      {
        round: 'CFP First Round',
        final: 'No. 8 BYU 31, No. 9 Indiana 21',
        story: 'BYU knocked out the defending champs',
      },
      {
        round: 'CFP First Round',
        final: 'No. 11 Iowa 25, No. 6 Tennessee 24',
        story: 'Iowa scored late on a fumble recovery in the end zone',
      },
      {
        round: 'CFP First Round',
        final: 'No. 5 Texas 44, No. 12 Boise State 18',
        story: 'Arch Manning threw 3 TDs',
      },
      {
        round: 'CFP First Round',
        final: 'No. 7 Miami 35, No. 10 Texas Tech 33 (2OT)',
        story: 'Miami rallied and won in double overtime',
      },
    ] satisfies CfbGame[],
    quarterfinals: [
      'Miami vs Utah (Dec 30)',
      'Iowa vs Notre Dame (Jan 1)',
      'BYU vs Georgia (Jan 1)',
      'Texas vs Wake Forest (Jan 1)',
    ],
    byes: 'Tuesday bowls: Miami (OH) beat Delaware 28-9, Georgia Southern beat Toledo 21-13, and No. 19 Washington beat Arizona State 41-23. Today: New Orleans Bowl, Louisiana at Jacksonville State, 2:00 PM ET; Armed Forces Bowl, UTSA at Air Force, 5:30 PM ET; Poinsettia Bowl, Stanford at Oregon State, 7:30 PM ET; Frisco Bowl, Liberty at New Mexico, 9:00 PM ET.',
    links: [
      {
        label: 'Independence Bowl highlights',
        href: 'https://www.espn.com/video/clip/_/id/50864953/full-highlights',
      },
      {
        label: 'Cure Bowl highlights',
        href: 'https://www.espn.com/video/clip/_/id/50863389/full-highlights',
      },
      {
        label: 'Puerto Rico Bowl highlights',
        href: 'https://www.espn.com/video/clip/_/id/50861977/full-highlights',
      },
    ] satisfies LinkRef[],
  },

  nfl: {
    weekLabel: 'Week 15',
    games: [
      {
        date: 'Mon, Dec 21',
        matchup: 'Patriots at Chiefs',
        final: 'NE 23, KC 20',
        note: 'Tommy DeVito to Hunter Henry TD with 8 seconds left',
      },
      {
        date: 'Sun, Dec 20',
        matchup: 'Dolphins at Packers',
        final: 'GB 28, MIA 7',
        note: 'Dolphins fall to 1-13',
      },
      {
        date: 'Sun, Dec 20',
        matchup: 'Bengals at Panthers',
        final: 'CAR 45, CIN 20',
        note: 'Panthers clinched the NFC South',
      },
      {
        date: 'Sun, Dec 20',
        matchup: 'Ravens at Steelers',
        final: 'PIT 13, BAL 13 (OT)',
        note: 'Tie',
      },
      {
        date: 'Sun, Dec 20',
        matchup: 'Lions at Vikings',
        final: 'DET 27, MIN 24',
        note: 'Lions improve to 11-3',
      },
      {
        date: 'Sun, Dec 20',
        matchup: 'Broncos at Raiders',
        final: 'DEN 31, LV 30',
        note: 'Broncos improve to 11-3',
      },
    ] satisfies NflGame[],
    notes: [
      {
        text: 'No NFL games Tuesday or today. The last game was Monday: Patriots rallied past the Chiefs 23-20 on Tommy DeVito\'s TD pass to Hunter Henry with 8 seconds left.',
        links: [
          {
            label: 'Patriots-Chiefs highlights',
            href: 'https://www.espn.com/video/clip/_/id/50854866/devito-pats-storm-back-stun-chiefs-stay-afc-playoff-race',
          },
        ],
      },
      {
        text: 'Four teams have clinched playoff spots and division titles: 49ers, Bills, Jaguars and Panthers. Fourteen teams are eliminated.',
        links: [
          {
            label: 'Week 16 playoff picture',
            href: 'https://www.espn.com/nfl/story/_/id/50850102/nfl-playoff-picture-2026-clinching-scenarios-week-16',
          },
        ],
      },
      {
        text: 'San Francisco is 13-1, the best record in the NFL. Buffalo is 12-2 and first in the AFC.',
      },
      {
        text: 'Injury watch: Patriots QB Drake Maye is listed out (lower leg). Bengals QB Joe Burrow (ribs), Jaguars QB Trevor Lawrence (concussion), Lions WR Amon-Ra St. Brown (ribs) and Falcons RB Bijan Robinson (knee) are questionable.',
      },
      {
        text: 'Week 16 starts Thursday on Christmas Eve: Texans at Eagles, 8:15 PM ET. Christmas Day has Packers at Bears, Bills at Broncos, and Rams at Seahawks.',
      },
    ] satisfies NewsItem[],
    today: [
      { time: 'Thu 8:15 PM', detail: 'Texans at Eagles · Week 16 opener' },
      { time: 'Fri 1:00 PM', detail: 'Packers at Bears · Christmas Day' },
      { time: 'Fri 4:30 PM', detail: 'Bills at Broncos · Christmas Day' },
      { time: 'Fri 8:15 PM', detail: 'Rams at Seahawks · Christmas Day' },
    ],
    topSeeds: {
      afc: [
        { team: 'Bills', record: '12-2' },
        { team: 'Broncos', record: '11-3' },
        { team: 'Jaguars', record: '10-4' },
      ],
      nfc: [
        { team: '49ers', record: '13-1' },
        { team: 'Bears', record: '11-3' },
        { team: 'Giants', record: '8-5-1' },
      ],
    },
  },

  canes: {
    lastGame: {
      headline: 'Golden Knights 4, Hurricanes 1',
      when: 'Monday, Dec 21 (Canes did not play Tuesday)',
      recap: 'Mitch Marner scored twice as Vegas beat Carolina 4-1 in the Stanley Cup Final rematch. Vegas scored three goals in the first 10 minutes. Seth Jarvis scored Carolina\'s only goal, on the power play in the third period. Adin Hill made 34 saves.',
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nhl/recap?gameId=401892982',
        },
        {
          label: 'Watch highlights',
          href: 'https://www.espn.com/video/clip/_/id/50855393/game-highlights',
        },
      ] satisfies LinkRef[],
    },
    record: '27-6-3',
    points: 57,
    standing: '1st in the East, 2nd in the NHL with 57 points, one behind Edmonton (58)',
    last10: '7-3-0',
    recent: [
      'L 1-4 at Vegas (Dec 21)',
      'W 4-3 at Colorado, OT (Dec 18)',
      'L 0-1 at Utah (Dec 17)',
    ],
    leader: {
      name: 'Sebastian Aho',
      line: '19 goals this season; 1 assist Monday at Vegas',
    },
    injuries: [
      'ESPN lists no Carolina Hurricanes injuries Wednesday morning',
    ],
    nextGame: 'Saturday, Dec 26 vs Pittsburgh, 7:00 PM ET',
  },
} as const

export const tabs: { id: TabId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'heat', label: 'Heat & Giannis' },
  { id: 'nba', label: 'NBA' },
  { id: 'cfb', label: 'College Football' },
  { id: 'nfl', label: 'NFL' },
  { id: 'canes', label: 'Hurricanes' },
]
