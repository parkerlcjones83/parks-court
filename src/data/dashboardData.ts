/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Sunday, December 20, 2026 morning briefing (ESPN / NHL.com).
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
    dateLabel: 'Sunday, December 20, 2026',
    dateShort: 'Sun, Dec 20, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — Heat cooked the Clippers behind Giannis' 30-piece, and they host the Kings tonight at 6:00 PM ET. Lock in.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN and NHL.com, pulled Sunday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Sun, Dec 20',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '18-9',
      hint: "Tonight 6:00 PM ET vs Kings",
    },
    {
      label: 'Giannis',
      value: '30 PTS / 14 REB',
      hint: 'Friday vs Clippers',
    },
    {
      label: 'Canes',
      value: '27-5-3',
      hint: '1st in the NHL',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '1:00 PM',
      sport: 'NFL',
      title: 'Eight early games kick off',
      detail: 'Week 15 Sunday slate',
    },
    {
      time: '6:00 PM',
      sport: 'HEAT',
      title: 'Heat vs Kings, with Giannis',
      detail: 'League Pass · go for 12 straight at home',
      featured: true,
    },
    {
      time: '8:00 PM',
      sport: 'NBA',
      title: 'Warriors at Bucks',
      detail: 'Curry questionable (elbow)',
    },
    {
      time: '8:20 PM',
      sport: 'NFL',
      title: 'Sunday Night: Lions at Vikings',
      detail: 'NBC',
    },
    {
      time: 'Mon 10:00 PM',
      sport: 'NHL',
      title: 'Hurricanes at Golden Knights',
      detail: 'Canes next game',
    },
  ] satisfies WatchItem[],

  heat: {
    record: '18-9',
    eastRank: '3rd in the East',
    gb: '1.5 GB of Boston',
    last10: '8-2',
    streak: 'W1',
    home: '11-3',
    road: '7-6',
    homeWinStreak: 11,
    ppg: 118.4,
    ppgRank: '2nd in NBA',
    oppPpg: 116.0,
    vsEast: '12-4',
    lastGame: {
      headline: 'Heat 117, Clippers 106',
      when: 'Friday, Dec 18',
      recap:
        'Miami trailed by as many as 10 early, then took over and led by as many as 23. Giannis had 30 points and 14 rebounds, Bam Adebayo added 18 points and 10 rebounds, and Pelle Larsson scored 18.',
      voice:
        "Heat were down 10 early, then flipped the switch and led by 23. Giannis cooked for 30 and 14, Bam went 18 and 10, Pelle dropped 18. That's a W.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nba/recap?gameId=401910134',
        },
        {
          label: 'Watch highlights',
          href: 'https://www.espn.com/video/clip/_/id/50824280/game-highlights',
        },
      ] satisfies LinkRef[],
    },
    recentGames: [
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
      {
        date: 'Sat, Dec 12',
        opponent: 'vs Knicks',
        result: 'W',
        score: '104-98',
        note: 'Giannis 23 PTS, 17 REB',
      },
      {
        date: 'Thu, Dec 10',
        opponent: 'vs Cavaliers',
        result: 'W',
        score: '139-89',
        note: '50-point win',
      },
    ] satisfies HeatGame[],
    players: [
      {
        name: 'Giannis Antetokounmpo',
        gp: 25,
        ppg: 27.3,
        rpg: 13.0,
        apg: 5.4,
        fgPct: 60.8,
        featured: true,
      },
      { name: 'Bam Adebayo', gp: 27, ppg: 19.6, rpg: 8.5, apg: 3.5, fgPct: 52.0 },
      { name: 'Davion Mitchell', gp: 26, ppg: 15.7, rpg: 2.5, apg: 8.9, fgPct: 49.7 },
      { name: 'Klay Thompson', gp: 26, ppg: 14.2, rpg: 2.0, apg: 2.2, fgPct: 41.5 },
      { name: 'Pelle Larsson', gp: 23, ppg: 10.9, rpg: 3.0, apg: 3.2, fgPct: 49.1 },
      { name: 'Ryan Conwell', gp: 25, ppg: 8.7, rpg: 1.9, apg: 1.5, fgPct: 41.1 },
      { name: 'Andrew Wiggins', gp: 26, ppg: 8.5, rpg: 2.7, apg: 1.4, fgPct: 40.2 },
      { name: 'Bobby Portis', gp: 27, ppg: 7.3, rpg: 5.4, apg: 1.1, fgPct: 37.9 },
    ] satisfies PlayerAverage[],
    injuries: [
      {
        player: 'Davion Mitchell',
        status: 'PROBABLE',
        detail: 'Hamstring soreness; missed Friday',
      },
      {
        player: 'Andrew Wiggins',
        status: 'QUESTIONABLE',
        detail: 'Personal; missed Friday',
      },
    ] satisfies InjuryRow[],
    injuryNote: "Every Heat player on ESPN's injury report as of Sunday morning.",
    upcoming: [
      {
        date: 'Sun, Dec 20',
        time: '6:00 PM',
        opponent: 'vs Sacramento Kings (4-22)',
        tv: 'League Pass',
        featured: true,
      },
      {
        date: 'Mon, Dec 21',
        time: '7:30 PM',
        opponent: 'vs Chicago Bulls (12-16)',
        tv: 'League Pass',
      },
      {
        date: 'Wed, Dec 23',
        time: '7:30 PM',
        opponent: 'vs Chicago Bulls (12-16)',
        tv: 'League Pass',
      },
      {
        date: 'Fri, Dec 25',
        time: '2:30 PM',
        opponent: 'at Boston Celtics (20-8)',
        tv: 'ABC',
        note: 'Christmas Day',
      },
      {
        date: 'Sun, Dec 27',
        time: '6:00 PM',
        opponent: 'vs Charlotte Hornets (9-18)',
        tv: 'League Pass',
      },
      {
        date: 'Tue, Dec 29',
        time: '8:00 PM',
        opponent: 'at Dallas Mavericks (16-11)',
        tv: 'NBC',
      },
    ] satisfies UpcomingGame[],
    news: [
      {
        text: 'Heat have won 11 straight home games and go for 12 tonight vs the Kings.',
        links: [
          {
            label: 'Game preview',
            href: 'https://www.espn.com/nba/preview?gameId=401910153',
          },
        ],
      },
      {
        text: 'Big test: Christmas Day at Boston, 2:30 PM ET on ABC.',
      },
      {
        text: 'Tim Hardaway Jr. returned Friday for the first time since Nov. 29 and scored 14 off the bench.',
      },
      {
        text: 'Klay Thompson hit four 3s Friday and is 7 away from 3,000 career 3-pointers.',
      },
      {
        text: "Bam Adebayo and A'ja Wilson announced Saturday they are engaged and expecting their first child.",
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 3rd in the East at 18-9, 1.5 games behind the 20-8 Celtics and a game behind the 19-9 76ers. Last 10: 8-2. Boston is on an 8-game heater.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Tonight vs Sacramento, 6:00 PM ET',
    averages: {
      ppg: 27.3,
      ppgRank: '6th in NBA',
      rpg: 13.0,
      rpgRank: '2nd in NBA',
      apg: 5.4,
      fgPct: 60.8,
      tpPct: 25.5,
      ftPct: 59.0,
      spg: 1.0,
      bpg: 1.2,
      doubleDoubles: 19,
      tripleDoubles: 3,
      games: 25,
    },
    lastFive: [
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
      {
        date: 'Sat, Dec 12',
        opp: 'vs NY',
        result: 'W',
        pts: 23,
        reb: 17,
        ast: 7,
        fg: '10-19',
      },
      {
        date: 'Thu, Dec 10',
        opp: 'vs CLE',
        result: 'W',
        pts: 21,
        reb: 4,
        ast: 7,
        fg: '8-13',
      },
    ] satisfies GiannisGame[],
    notes: [
      {
        text: 'Friday was his 10th 30-point game this season.',
      },
      {
        text: 'At Memphis: 12 PTS, 20 REB — ended a streak of 20 straight games with 20+ points.',
      },
      {
        text: 'Sports Illustrated lists him among the top 3 in the MVP race with Luka Doncic and Victor Wembanyama.',
        links: [
          {
            label: 'MVP race check',
            href: 'https://www.si.com/nba/heat/onsi/where-giannis-antetokounmpo-stands-in-the-mvp-race-01m9tprnanc1',
          },
        ],
      },
      {
        text: 'His former team, the Bucks, are 5-24, last in the East, and have lost 6 straight. They host Golden State tonight, 8:00 PM ET.',
      },
    ] satisfies NewsItem[],
  },

  nba: {
    east: [
      { rank: 1, team: 'Celtics', record: '20-8', gb: '-', streak: 'W8', last10: '8-2' },
      { rank: 2, team: '76ers', record: '19-9', gb: '1', streak: 'W1', last10: '5-5' },
      {
        rank: 3,
        team: 'Heat',
        record: '18-9',
        gb: '1.5',
        streak: 'W1',
        last10: '8-2',
        heat: true,
      },
      { rank: 4, team: 'Hawks', record: '17-10', gb: '2.5', streak: 'W2', last10: '6-4' },
      { rank: 5, team: 'Pistons', record: '16-11', gb: '3.5', streak: 'W1', last10: '5-5' },
      { rank: 6, team: 'Knicks', record: '15-13', gb: '5', streak: 'L1', last10: '3-7' },
      { rank: 7, team: 'Magic', record: '14-13', gb: '5.5', streak: 'L1', last10: '7-3' },
      { rank: 8, team: 'Bulls', record: '12-16', gb: '8', streak: 'L1', last10: '6-4' },
      { rank: 9, team: 'Raptors', record: '11-16', gb: '8.5', streak: 'W1', last10: '5-5' },
      { rank: 10, team: 'Pacers', record: '11-16', gb: '8.5', streak: 'L1', last10: '6-4' },
      { rank: 11, team: 'Cavaliers', record: '11-17', gb: '9', streak: 'L1', last10: '2-8' },
      { rank: 12, team: 'Wizards', record: '10-18', gb: '10', streak: 'W1', last10: '3-7' },
      { rank: 13, team: 'Nets', record: '9-18', gb: '10.5', streak: 'L2', last10: '5-5' },
      { rank: 14, team: 'Hornets', record: '9-18', gb: '10.5', streak: 'L1', last10: '5-5' },
      {
        rank: 15,
        team: 'Bucks',
        record: '5-24',
        gb: '15.5',
        streak: 'L6',
        last10: '3-7',
        bucks: true,
      },
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: 'Spurs', record: '23-6', gb: '-', streak: 'L1', last10: '8-2' },
      { rank: 2, team: 'Lakers', record: '22-6', gb: '0.5', streak: 'W4', last10: '7-3' },
      { rank: 3, team: 'Rockets', record: '21-7', gb: '1.5', streak: 'W2', last10: '8-2' },
      { rank: 4, team: 'Timberwolves', record: '20-9', gb: '3', streak: 'L2', last10: '6-4' },
      { rank: 5, team: 'Grizzlies', record: '19-10', gb: '4', streak: 'L1', last10: '5-5' },
      { rank: 6, team: 'Trail Blazers', record: '17-11', gb: '5.5', streak: 'W2', last10: '5-5' },
      { rank: 7, team: 'Mavericks', record: '16-11', gb: '6', streak: 'W1', last10: '6-4' },
      { rank: 8, team: 'Nuggets', record: '14-12', gb: '7.5', streak: 'L2', last10: '4-6' },
      { rank: 9, team: 'Thunder', record: '14-13', gb: '8', streak: 'L1', last10: '4-6' },
      { rank: 10, team: 'Warriors', record: '14-13', gb: '8', streak: 'L3', last10: '5-5' },
      { rank: 11, team: 'Suns', record: '13-14', gb: '9', streak: 'W3', last10: '4-6' },
      { rank: 12, team: 'Pelicans', record: '8-21', gb: '15', streak: 'L3', last10: '3-7' },
      { rank: 13, team: 'Jazz', record: '7-22', gb: '16', streak: 'L4', last10: '4-6' },
      { rank: 14, team: 'Clippers', record: '5-21', gb: '16.5', streak: 'L6', last10: '1-9' },
      { rank: 15, team: 'Kings', record: '4-22', gb: '17.5', streak: 'W1', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      {
        matchup: 'Trail Blazers at Hornets',
        final: 'POR 119, CHA 108',
        star: 'Ja Morant 31 PTS',
        overtime: true,
      },
      {
        matchup: 'Magic at Hawks',
        final: 'ATL 99, ORL 91',
        star: 'Nickeil Alexander-Walker 24 PTS',
      },
      {
        matchup: 'Bulls at Mavericks',
        final: 'DAL 128, CHI 107',
        star: 'Cooper Flagg 48 PTS',
      },
      {
        matchup: 'Lakers at Nuggets',
        final: 'LAL 114, DEN 106',
        star: 'Austin Reaves 27 PTS',
      },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Cooper Flagg scored a season-high 48 in his last game as a teenager.',
        links: [
          {
            label: 'Flagg recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910147',
          },
        ],
      },
      {
        text: 'Portland came back from 12 down to beat Charlotte in overtime.',
        links: [
          {
            label: 'POR-CHA highlights',
            href: 'https://www.espn.com/video/clip/_/id/50833284/game-highlights',
          },
        ],
      },
      {
        text: 'The Lakers won their fourth straight, without Luka Doncic.',
        links: [
          {
            label: 'LAL-DEN highlights',
            href: 'https://www.espn.com/video/clip/_/id/50835099/game-highlights',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      {
        name: 'Cooper Flagg',
        team: 'DAL',
        value: 48,
        unit: 'PTS',
        note: 'Season-high vs Bulls',
      },
      {
        name: 'Ja Morant',
        team: 'POR',
        value: 31,
        unit: 'PTS',
        note: 'OT win at Charlotte',
      },
      {
        name: 'Austin Reaves',
        team: 'LAL',
        value: 27,
        unit: 'PTS',
        note: 'Win at Denver',
      },
      {
        name: 'Nickeil Alexander-Walker',
        team: 'ATL',
        value: 24,
        unit: 'PTS',
        note: 'Beat Orlando',
      },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      {
        name: 'Luka Doncic',
        team: 'LAL',
        value: 36.4,
        unit: 'PPG',
        note: 'Sat out Saturday (calf)',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        value: 32.0,
        unit: 'PPG',
        note: 'At NO tonight, 7 PM',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        value: 30.7,
        unit: 'PPG',
        note: 'At ATL tonight, 7 PM',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        value: 28.7,
        unit: 'PPG',
        note: 'Questionable (elbow)',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        value: 27.4,
        unit: 'PPG',
        note: 'Vs DET tonight, 8 PM',
      },
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        value: 27.3,
        unit: 'PPG',
        note: 'Vs SAC tonight, 6 PM',
      },
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.4,
        rpg: 6.7,
        apg: 7.8,
        latest: 'Sat: sat out (calf)',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.7,
        rpg: 3.7,
        apg: 4.0,
        latest: 'Questionable (elbow) at MIL tonight',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 32.0,
        rpg: 12.6,
        apg: 3.1,
        latest: 'At NO tonight, 7 PM',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.7,
        rpg: 4.2,
        apg: 5.2,
        latest: 'At ATL tonight, 7 PM',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.4,
        rpg: 7.1,
        apg: 7.0,
        latest: 'Vs DET tonight, 8 PM',
      },
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.3,
        rpg: 13.0,
        apg: 5.4,
        latest: 'Vs SAC tonight, 6 PM',
        featured: true,
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 17.7,
        rpg: 6.5,
        apg: 6.4,
        latest: 'PHI has no game today',
      },
    ] satisfies StarWatchRow[],
    injuries: [
      { player: 'Luka Doncic (LAL)', status: 'OUT', detail: 'Calf contusion' },
      { player: 'Stephen Curry (GS)', status: 'QUESTIONABLE', detail: 'Elbow' },
      { player: 'Anthony Davis (WSH)', status: 'QUESTIONABLE', detail: 'Back' },
      { player: 'Scottie Barnes (TOR)', status: 'OUT', detail: 'Knee' },
      { player: 'Cade Cunningham (DET)', status: 'OUT', detail: 'Knee' },
      { player: 'Kyrie Irving (DAL)', status: 'OUT', detail: 'Knee' },
      { player: 'Paolo Banchero (ORL)', status: 'OUT', detail: 'Ankle' },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '3:00 PM', matchup: 'Wizards at Nets' },
      { time: '3:30 PM', matchup: 'Rockets at Raptors' },
      { time: '4:00 PM', matchup: 'Suns at Grizzlies' },
      { time: '6:00 PM', matchup: 'Jazz at Cavaliers' },
      { time: '6:00 PM', matchup: 'Kings at Heat', featured: true },
      { time: '7:00 PM', matchup: 'Thunder at Hawks' },
      { time: '7:00 PM', matchup: 'Spurs at Pelicans' },
      { time: '8:00 PM', matchup: 'Pistons at Celtics' },
      { time: '8:00 PM', matchup: 'Warriors at Bucks' },
      { time: '10:00 PM', matchup: 'Pacers at Clippers' },
    ],
  },

  cfb: {
    games: [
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
        story: 'Miami came back three times',
      },
      {
        round: 'Gasparilla Bowl',
        final: 'No. 13 Alabama 37, Cincinnati 27',
        story: 'Keelon Russell threw 4 TDs',
      },
      {
        round: 'Boca Raton Bowl',
        final: 'UConn 42, Florida Atlantic 17',
        story: 'Kalieb Osborne had 5 TDs',
      },
    ] satisfies CfbGame[],
    quarterfinals: [
      'Miami vs Utah (Dec 30)',
      'Iowa vs Notre Dame (Jan 1)',
      'BYU vs Georgia (Jan 1)',
      'Texas vs Wake Forest (Jan 1)',
    ],
    byes: 'Seeds 1-4 (Georgia, Utah, Notre Dame, Wake Forest) had first-round byes.',
    links: [
      {
        label: 'Texas Tech vs Miami highlights',
        href: 'https://www.espn.com/video/clip/_/id/50835084/game-highlights',
      },
      {
        label: 'Iowa-Tennessee recap',
        href: 'https://www.espn.com/ncf/recap?gameId=401874296',
      },
    ] satisfies LinkRef[],
  },

  nfl: {
    weekLabel: 'Week 15',
    games: [
      {
        date: 'Thu, Dec 17',
        matchup: '49ers at Chargers',
        final: 'SF 31, LAC 21',
        note: 'Brock Purdy 3 TD passes',
      },
      {
        date: 'Sat, Dec 19',
        matchup: 'Seahawks at Eagles',
        final: 'SEA 25, PHI 17',
        note: 'Sam Darnold 2 TD passes',
      },
      {
        date: 'Sat, Dec 19',
        matchup: 'Bears at Bills',
        final: 'BUF 34, CHI 28',
        note: 'Josh Allen 4 TD passes',
      },
    ] satisfies NflGame[],
    notes: [
      {
        text: 'Buffalo rallied from 14-0 down and clinched the AFC East.',
        links: [
          {
            label: 'Bills-Bears highlights',
            href: 'https://www.espn.com/video/clip/_/id/50834795/game-highlights',
          },
        ],
      },
      {
        text: 'Seattle rallied past Philadelphia to help its playoff chances.',
        links: [
          {
            label: 'Seahawks-Eagles highlights',
            href: 'https://www.espn.com/video/clip/_/id/50832522/game-highlights',
          },
        ],
      },
      {
        text: 'San Francisco is 13-1, the best record in the NFL.',
      },
    ] satisfies NewsItem[],
    today: [
      { time: '1:00 PM', detail: 'Eight games' },
      { time: '4:05 PM', detail: 'Jets at Cardinals' },
      { time: '4:25 PM', detail: 'Broncos at Raiders, Cowboys at Rams' },
      { time: '8:20 PM', detail: 'Lions at Vikings' },
      { time: 'Mon 8:15 PM', detail: 'Patriots at Chiefs' },
    ],
    topSeeds: {
      afc: [
        { team: 'Bills', record: '12-2' },
        { team: 'Broncos', record: '10-3' },
        { team: 'Jaguars', record: '9-4' },
      ],
      nfc: [
        { team: '49ers', record: '13-1' },
        { team: 'Bears', record: '11-3' },
        { team: 'Giants', record: '7-5-1' },
      ],
    },
  },

  canes: {
    lastGame: {
      headline: 'Hurricanes 4, Avalanche 3 (OT)',
      when: 'Friday, Dec 18',
      recap: 'Shayne Gostisbehere scored with 12.9 seconds left in overtime.',
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.reuters.com/sports/nhl/shayne-gostisbehere-scores-late-ot-lift-hurricanes-past-avalanche--flm-2026-12-19/',
        },
      ] satisfies LinkRef[],
    },
    record: '27-5-3',
    points: 57,
    standing: '1st in Metro and NHL',
    last10: '8-2',
    recent: [
      'L 0-1 at Utah (Dec 17)',
      'W 8-2 at Columbus (Dec 15)',
      'W 4-1 vs Boston (Dec 13)',
    ],
    leader: {
      name: 'Sebastian Aho',
      line: '47 PTS (19 G, 28 A)',
    },
    injuries: [
      'Gleb Trikozov OUT (undisclosed)',
      'Jesperi Kotkaniemi scratched four straight games',
    ],
    nextGame: 'Monday, Dec 21 at Vegas, 10:00 PM ET',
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
