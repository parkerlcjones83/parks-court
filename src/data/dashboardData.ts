/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Saturday, December 26, 2026 morning briefing (ESPN).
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
    dateLabel: 'Saturday, December 26, 2026',
    dateShort: 'Sat, Dec 26, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — rough Christmas for the Heat. Boston blew out Miami 131-85, and the Celtics stretched their win streak to 11. Giannis still led the Heat with 21 points and 7 rebounds. Miami is 20-11 and 3rd in the East, tied with Philly at 20-11. Next up: Hornets at home Sunday, 6:00 PM ET. The Canes host the Penguins tonight at 7:00 PM ET. Let's bounce back.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Saturday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Sat, Dec 26',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '20-11',
      hint: '3rd in East · Sun 6:00 PM ET vs Hornets',
    },
    {
      label: 'Giannis',
      value: '21 PTS / 7 REB / 1 AST',
      hint: 'Friday at Celtics',
    },
    {
      label: 'Canes',
      value: '27-6-3',
      hint: 'Tonight 7:00 PM ET vs Penguins',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '12:00 PM',
      sport: 'CFB',
      title: 'Pinstripe Bowl: Virginia vs Northwestern',
      detail: 'ABC',
    },
    {
      time: '1:00 PM',
      sport: 'NBA',
      title: 'Trail Blazers at Wizards',
      detail: 'League Pass',
    },
    {
      time: '2:00 PM',
      sport: 'CFB',
      title: 'Fenway Bowl: James Madison vs Pittsburgh',
      detail: 'ESPN',
    },
    {
      time: '3:30 PM',
      sport: 'CFB',
      title: "Duke's Mayo Bowl: Illinois vs North Carolina",
      detail: 'ABC',
    },
    {
      time: '3:30 PM',
      sport: 'NBA',
      title: 'Hornets at Hawks',
      detail: 'League Pass',
    },
    {
      time: '4:30 PM',
      sport: 'NFL',
      title: 'Bengals at Colts',
      detail: 'NFL Network',
    },
    {
      time: '5:30 PM',
      sport: 'CFB',
      title: '68 Ventures Bowl: Marshall vs Central Michigan',
      detail: 'ESPN',
    },
    {
      time: '7:00 PM',
      sport: 'NHL',
      title: 'Penguins at Hurricanes',
      detail: 'ESPN+ / CARNHL',
      featured: true,
    },
    {
      time: '7:30 PM',
      sport: 'CFB',
      title: 'Cactus Bowl: Minnesota vs UCF',
      detail: 'ABC',
    },
    {
      time: '8:00 PM',
      sport: 'NFL',
      title: 'Commanders at Vikings',
      detail: 'NFL Network',
    },
    {
      time: '8:00 PM',
      sport: 'NBA',
      title: 'Suns at Mavericks',
      detail: 'NBA TV',
    },
  ] satisfies WatchItem[],

  heat: {
    record: '20-11',
    eastRank: '3rd in the East',
    gb: '3 GB of Boston',
    last10: '6-4',
    streak: 'L2',
    home: '13-4',
    road: '7-7',
    homeWinStreak: 0,
    ppg: 117.4,
    ppgRank: '2nd in NBA',
    oppPpg: 117.2,
    vsEast: '13-6',
    lastGame: {
      headline: 'Celtics 131, Heat 85',
      when: 'Friday, Dec 25 at Boston (Christmas Day)',
      recap:
        "Jayson Tatum scored 30 points with 9 assists as Boston beat Miami 131-85 on Christmas Day and stretched its regular-season winning streak to 11. Derrick White added 20 and Payton Pritchard had 19. Giannis Antetokounmpo led Miami with 21 points and 7 rebounds, and Bam Adebayo scored 10. Boston led 60-41 at halftime after hitting 7 of 13 from three in the first quarter, with Tatum scoring 20 in the first half. The Heat were outscored 22-2 to start the third, going 0-for-9 with seven turnovers before their first basket of the quarter. Miami shot 28-of-82 from the field and 13-of-44 from three. Boston shot 49-of-94 and 21-of-47 from three. It was Erik Spoelstra's first Christmas Day loss after winning his first nine.",
      voice:
        "Oof. Celtics dropped 131 on the Heat on Christmas and won by 46. Giannis still led Miami with 21 and 7, but Boston was rolling, 11 straight. Heat are 20-11 and 3rd in the East, tied with Philly. Bounce-back spot is Sunday vs Charlotte, 6:00 PM ET.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nba/recap?gameId=401909098',
        },
        {
          label: 'Game highlights',
          href: 'https://www.espn.com/video/clip/_/id/50880029/game-highlights',
        },
        {
          label: 'Giannis circus and-1',
          href: 'https://www.espn.com/video/clip/_/id/50879855/giannis-makes-circus-shot-1-bucket',
        },
        {
          label: 'Box score',
          href: 'https://www.espn.com/nba/boxscore/_/gameId/401909098',
        },
      ] satisfies LinkRef[],
    },
    recentGames: [
      {
        date: 'Fri, Dec 25',
        opponent: 'at Celtics',
        result: 'L',
        score: '85-131',
        note: 'Giannis 21 PTS, 7 REB; Adebayo 10; Wiggins 9; Tatum 30 & 9 AST for Boston',
      },
      {
        date: 'Wed, Dec 23',
        opponent: 'vs Bulls',
        result: 'L',
        score: '110-143',
        note: 'Giannis 28 PTS, 9 REB; Thompson 14; Hardaway Jr. 13; Mitchell 12 & 9 AST; Hield 25 for Chicago',
      },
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
    ] satisfies HeatGame[],
    players: [
      {
        name: 'Giannis Antetokounmpo',
        gp: 29,
        ppg: 27.2,
        rpg: 12.4,
        apg: 5.1,
        fgPct: 59.7,
        featured: true,
      },
      { name: 'Bam Adebayo', gp: 31, ppg: 19.2, rpg: 8.5, apg: 3.4, fgPct: 51.1 },
      { name: 'Davion Mitchell', gp: 30, ppg: 14.9, rpg: 2.6, apg: 8.7, fgPct: 49.1 },
      { name: 'Klay Thompson', gp: 30, ppg: 13.8, rpg: 2.0, apg: 2.1, fgPct: 41.1 },
      { name: 'Pelle Larsson', gp: 27, ppg: 10.9, rpg: 3.1, apg: 3.0, fgPct: 50.8 },
      { name: 'Andrew Wiggins', gp: 29, ppg: 8.3, rpg: 2.6, apg: 1.4, fgPct: 40.9 },
      { name: 'Ryan Conwell', gp: 29, ppg: 8.1, rpg: 1.8, apg: 1.6, fgPct: 38.4 },
      { name: 'Bobby Portis', gp: 31, ppg: 7.2, rpg: 5.3, apg: 1.1, fgPct: 37.1 },
    ] satisfies PlayerAverage[],
    injuries: [],
    injuryNote:
      "ESPN's NBA injury report Saturday morning does not list any Miami Heat players. Miami is not among the teams on that report.",
    upcoming: [
      {
        date: 'Sun, Dec 27',
        time: '6:00 PM',
        opponent: 'vs Charlotte Hornets (11-18)',
        tv: 'League Pass',
        featured: true,
      },
      {
        date: 'Tue, Dec 29',
        time: '8:00 PM',
        opponent: 'at Dallas Mavericks (18-11)',
        tv: 'NBC',
      },
      {
        date: 'Thu, Dec 31',
        time: '8:00 PM',
        opponent: 'at Oklahoma City Thunder (17-14)',
        tv: 'League Pass',
      },
      {
        date: 'Sat, Jan 2',
        time: '7:00 PM',
        opponent: 'at New Orleans Pelicans (8-24)',
        tv: 'GCSEN',
      },
      {
        date: 'Tue, Jan 5',
        time: '7:30 PM',
        opponent: 'vs Memphis Grizzlies (21-11)',
        tv: 'DAZN MEM',
      },
      {
        date: 'Thu, Jan 7',
        time: '7:30 PM',
        opponent: 'at Brooklyn Nets (11-19)',
        tv: 'DAZN (YES)',
      },
    ] satisfies UpcomingGame[],
    news: [
      {
        text: 'Boston beat Miami 131-85 on Christmas Day. Jayson Tatum had 30 points and 9 assists, and the Celtics won their 11th straight regular-season game.',
        links: [
          {
            label: 'Heat-Celtics recap',
            href: 'https://www.espn.com/nba/recap?gameId=401909098',
          },
          {
            label: 'Game highlights',
            href: 'https://www.espn.com/video/clip/_/id/50880029/game-highlights',
          },
        ],
      },
      {
        text: 'Giannis led Miami with 21 points and 7 rebounds on 7-of-15 shooting. Bam Adebayo scored 10.',
        links: [
          {
            label: 'Giannis circus and-1',
            href: 'https://www.espn.com/video/clip/_/id/50879855/giannis-makes-circus-shot-1-bucket',
          },
        ],
      },
      {
        text: "The Heat were outscored 22-2 to start the third quarter. Miami shot 34% from the field. Boston's largest lead was 50.",
      },
      {
        text: "It was Erik Spoelstra's first Christmas Day loss after he had won his first nine.",
      },
      {
        text: 'Miami is 20-11 and 3rd in the East, 3 games behind Boston (23-8). Philadelphia is also 20-11 and holds 2nd.',
      },
      {
        text: 'The Heat are scoring 117.4 points per game, 2nd in the NBA behind Houston (118.2).',
      },
      {
        text: 'Next up: Charlotte at Miami on Sunday, 6:00 PM ET.',
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 3rd in the East at 20-11, 3 games behind the 23-8 Celtics. Philadelphia is also 20-11 and holds 2nd. Last 10: 6-4. Streak: L2. Boston has won 11 straight regular-season games. Miami hosts Charlotte on Sunday at 6:00 PM ET.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Sunday vs Charlotte, 6:00 PM ET',
    averages: {
      ppg: 27.2,
      ppgRank: 'through 29 games',
      rpg: 12.4,
      rpgRank: 'through 29 games',
      apg: 5.1,
      fgPct: 59.7,
      tpPct: 30.0,
      ftPct: 62.0,
      spg: 1.0,
      bpg: 1.3,
      doubleDoubles: 20,
      tripleDoubles: 3,
      games: 29,
    },
    lastFive: [
      {
        date: 'Fri, Dec 25',
        opp: 'at BOS',
        result: 'L',
        pts: 21,
        reb: 7,
        ast: 1,
        fg: '7-15',
      },
      {
        date: 'Wed, Dec 23',
        opp: 'vs CHI',
        result: 'L',
        pts: 28,
        reb: 9,
        ast: 3,
        fg: '12-18',
      },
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
    ] satisfies GiannisGame[],
    notes: [
      {
        text: 'Last game, Friday at Boston: 21 points, 7 rebounds, 1 assist, 7-of-15 shooting, 2-of-3 from three, 5-of-6 from the line, 28 minutes.',
        links: [
          {
            label: 'Giannis circus and-1',
            href: 'https://www.espn.com/video/clip/_/id/50879855/giannis-makes-circus-shot-1-bucket',
          },
          {
            label: 'Heat-Celtics highlights',
            href: 'https://www.espn.com/video/clip/_/id/50880029/game-highlights',
          },
        ],
      },
      {
        text: 'Over his last five games he is averaging 27.2 points, 9.8 rebounds and 4.0 assists. The Heat went 3-2 in that stretch.',
      },
      {
        text: 'He has 11 games with 30 or more points this season, plus 20 double-doubles and 3 triple-doubles.',
      },
      {
        text: 'Season line through 29 games: 27.2 PPG, 12.4 RPG, 5.1 APG, 59.7% from the field.',
      },
      {
        text: 'Next game: Sunday vs Charlotte, 6:00 PM ET.',
      },
    ] satisfies NewsItem[],
  },

  nba: {
    east: [
      { rank: 1, team: 'Celtics', record: '23-8', gb: '-', streak: 'W11', last10: '10-0' },
      { rank: 2, team: '76ers', record: '20-11', gb: '3', streak: 'W1', last10: '4-6' },
      {
        rank: 3,
        team: 'Heat',
        record: '20-11',
        gb: '3',
        streak: 'L2',
        last10: '6-4',
        heat: true,
      },
      { rank: 4, team: 'Hawks', record: '18-11', gb: '4', streak: 'W1', last10: '5-5' },
      { rank: 5, team: 'Pistons', record: '17-13', gb: '5.5', streak: 'L1', last10: '4-6' },
      { rank: 6, team: 'Magic', record: '15-14', gb: '7', streak: 'L1', last10: '6-4' },
      { rank: 7, team: 'Knicks', record: '15-16', gb: '8', streak: 'L4', last10: '3-7' },
      { rank: 8, team: 'Cavaliers', record: '14-17', gb: '9', streak: 'W3', last10: '5-5' },
      { rank: 9, team: 'Bulls', record: '13-17', gb: '9.5', streak: 'W1', last10: '5-5' },
      { rank: 10, team: 'Pacers', record: '13-17', gb: '9.5', streak: 'W1', last10: '7-3' },
      { rank: 11, team: 'Raptors', record: '12-18', gb: '10.5', streak: 'L2', last10: '4-6' },
      { rank: 12, team: 'Hornets', record: '11-18', gb: '11', streak: 'W2', last10: '6-4' },
      { rank: 13, team: 'Nets', record: '11-19', gb: '11.5', streak: 'L1', last10: '6-4' },
      { rank: 14, team: 'Wizards', record: '11-20', gb: '12', streak: 'L1', last10: '4-6' },
      {
        rank: 15,
        team: 'Bucks',
        record: '5-27',
        gb: '18.5',
        streak: 'L9',
        last10: '1-9',
        bucks: true,
      },
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: 'Spurs', record: '27-6', gb: '-', streak: 'W4', last10: '9-1' },
      { rank: 2, team: 'Lakers', record: '23-8', gb: '3', streak: 'L2', last10: '7-3' },
      { rank: 3, team: 'Rockets', record: '22-8', gb: '3.5', streak: 'W1', last10: '7-3' },
      { rank: 4, team: 'Timberwolves', record: '21-11', gb: '5.5', streak: 'L1', last10: '5-5' },
      { rank: 5, team: 'Grizzlies', record: '21-11', gb: '5.5', streak: 'W2', last10: '6-4' },
      { rank: 6, team: 'Mavericks', record: '18-11', gb: '7', streak: 'W3', last10: '6-4' },
      { rank: 7, team: 'Nuggets', record: '17-12', gb: '8', streak: 'W3', last10: '6-4' },
      { rank: 8, team: 'Trail Blazers', record: '17-13', gb: '8.5', streak: 'L2', last10: '3-7' },
      { rank: 9, team: 'Thunder', record: '17-14', gb: '9', streak: 'W2', last10: '6-4' },
      { rank: 10, team: 'Suns', record: '15-15', gb: '10.5', streak: 'L1', last10: '6-4' },
      { rank: 11, team: 'Warriors', record: '15-16', gb: '11', streak: 'L3', last10: '4-6' },
      { rank: 12, team: 'Jazz', record: '8-23', gb: '18', streak: 'W1', last10: '4-6' },
      { rank: 13, team: 'Pelicans', record: '8-24', gb: '18.5', streak: 'L6', last10: '1-9' },
      { rank: 14, team: 'Clippers', record: '6-23', gb: '19', streak: 'W1', last10: '2-8' },
      { rank: 15, team: 'Kings', record: '4-25', gb: '21', streak: 'L3', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      {
        matchup: 'Spurs at Knicks',
        final: 'SA 93, NY 91',
        star: 'Victor Wembanyama 41 PTS, 13 REB; Jalen Brunson 32 PTS, 7 REB',
      },
      {
        matchup: 'Heat at Celtics',
        final: 'BOS 131, MIA 85',
        star: 'Jayson Tatum 30 PTS, 9 AST; Giannis Antetokounmpo 21 PTS, 7 REB',
      },
      {
        matchup: '76ers at Lakers',
        final: 'PHI 126, LAL 104',
        star: 'Tyrese Maxey 29 PTS; LeBron James 24 PTS, 12 REB, 6 AST',
      },
      {
        matchup: 'Thunder at Timberwolves',
        final: 'OKC 114, MIN 107',
        star: 'Shai Gilgeous-Alexander 38 PTS, 7 AST; Jared McCain 31 PTS',
      },
      {
        matchup: 'Nuggets at Warriors',
        final: 'DEN 116, GS 108',
        star: 'Jamal Murray 27 PTS; Nikola Jokic 22 PTS, 14 REB, 14 AST',
      },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Christmas Day: Boston crushed the Heat 131-85. Tatum scored 30 with 9 assists, and the Celtics won their 11th straight.',
        links: [
          {
            label: 'Heat-Celtics recap',
            href: 'https://www.espn.com/nba/recap?gameId=401909098',
          },
          {
            label: 'Heat-Celtics highlights',
            href: 'https://www.espn.com/video/clip/_/id/50880029/game-highlights',
          },
        ],
      },
      {
        text: 'Victor Wembanyama scored 41 points with 13 rebounds as the Spurs held off the Knicks 93-91 in their first meeting since the NBA Finals.',
        links: [
          {
            label: 'Spurs-Knicks highlights',
            href: 'https://www.espn.com/video/clip/_/id/50879675/game-highlights',
          },
        ],
      },
      {
        text: 'LeBron James had 24 points, 12 rebounds and 6 assists in his return to Los Angeles as the 76ers beat the Lakers 126-104. He also briefly guarded Bronny James late.',
        links: [
          {
            label: '76ers-Lakers highlights',
            href: 'https://www.espn.com/video/clip/_/id/50881227/game-highlights',
          },
        ],
      },
      {
        text: 'Shai Gilgeous-Alexander scored 38 and Jared McCain added a season-high 31 as Oklahoma City beat Minnesota 114-107.',
        links: [
          {
            label: 'Thunder-Timberwolves highlights',
            href: 'https://www.espn.com/video/clip/_/id/50881900/game-highlights',
          },
        ],
      },
      {
        text: 'Nikola Jokic posted his 205th career regular-season triple-double, with 22 points, 14 rebounds and 14 assists, as Denver beat Golden State 116-108. Stephen Curry scored 23.',
        links: [
          {
            label: 'Nuggets-Warriors highlights',
            href: 'https://www.espn.com/video/clip/_/id/50882467/game-highlights',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: 'Victor Wembanyama', team: 'SA', value: 41, unit: 'PTS', note: 'Plus 13 REB in a 93-91 win at New York' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 38, unit: 'PTS', note: 'Plus 7 AST in a 114-107 win at Minnesota' },
      { name: 'Jalen Brunson', team: 'NY', value: 32, unit: 'PTS', note: 'Plus 7 REB in a 93-91 loss vs San Antonio' },
      { name: 'Jared McCain', team: 'OKC', value: 31, unit: 'PTS', note: 'Season high in a win at Minnesota' },
      { name: 'Jayson Tatum', team: 'BOS', value: 30, unit: 'PTS', note: 'Plus 9 AST in a 131-85 win vs Miami' },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: 'Luka Doncic', team: 'LAL', value: 36.0, unit: 'PPG', note: 'Did not play Friday vs 76ers' },
      { name: 'Victor Wembanyama', team: 'SA', value: 31.9, unit: 'PPG', note: '41 PTS, 13 REB Friday at New York' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 30.7, unit: 'PPG', note: '38 PTS Friday at Minnesota' },
      { name: 'Stephen Curry', team: 'GS', value: 28.7, unit: 'PPG', note: '23 PTS Friday vs Denver' },
      { name: 'Jayson Tatum', team: 'BOS', value: 27.3, unit: 'PPG', note: '30 PTS, 9 AST Friday vs Miami' },
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.2,
        rpg: 12.4,
        apg: 5.1,
        latest: 'Fri: 21 PTS, 7 REB, 1 AST in a 131-85 loss at Boston. Plays Charlotte Sunday, 6:00 PM ET.',
        featured: true,
      },
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.0,
        rpg: 6.5,
        apg: 7.8,
        latest: 'Did not play Friday vs Philadelphia. Last game Wednesday: 24 PTS, 2 REB, 8 AST in a 132-110 loss vs Denver.',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.7,
        rpg: 3.9,
        apg: 3.9,
        latest: 'Fri: 23 PTS, 3 REB, 2 AST in a 116-108 loss vs Denver',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.7,
        rpg: 4.1,
        apg: 5.2,
        latest: 'Fri: 38 PTS, 4 REB, 7 AST in a 114-107 win at Minnesota',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.3,
        rpg: 7.4,
        apg: 6.9,
        latest: 'Fri: 30 PTS, 4 REB, 9 AST in a 131-85 win vs Miami',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.9,
        rpg: 12.7,
        apg: 2.8,
        latest: 'Fri: 41 PTS, 13 REB in a 93-91 win at New York',
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 18.1,
        rpg: 6.6,
        apg: 6.5,
        latest: 'Fri: 24 PTS, 12 REB, 6 AST in a 126-104 win at the Lakers',
      },
      {
        name: 'Nikola Jokic',
        team: 'DEN',
        ppg: 23.2,
        rpg: 10.1,
        apg: 9.1,
        latest: 'Fri: 22 PTS, 14 REB, 14 AST in a 116-108 win at Golden State',
      },
      {
        name: 'Jalen Brunson',
        team: 'NY',
        ppg: 25.7,
        rpg: 3.0,
        apg: 6.0,
        latest: 'Fri: 32 PTS, 7 REB, 5 AST in a 93-91 loss vs San Antonio',
      },
    ] satisfies StarWatchRow[],
    injuries: [
      {
        player: 'Luka Doncic (LAL)',
        status: 'OUT',
        detail: 'Quadriceps; ruled out for Friday vs 76ers',
      },
      {
        player: 'Anthony Davis (WSH)',
        status: 'QUESTIONABLE',
        detail: 'Back; questionable for Saturday vs Trail Blazers',
      },
      {
        player: 'Kyrie Irving (DAL)',
        status: 'OUT',
        detail: 'Knee; ruled out for Saturday vs Suns',
      },
      {
        player: 'Joel Embiid (PHI)',
        status: 'OUT',
        detail: 'Left ankle sprain; ruled out Friday at Lakers',
      },
      {
        player: 'Anthony Edwards (MIN)',
        status: 'OUT',
        detail: 'Knee; aiming for a mid-to-late January return',
      },
      {
        player: 'Damian Lillard (POR)',
        status: 'OUT',
        detail: 'Calf; awaiting clearance from the NBA fitness-to-play panel',
      },
      {
        player: 'Amari Williams (BOS)',
        status: 'OUT',
        detail: 'Teeth; listed out, with a return date of Dec 28',
      },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '1:00 PM', matchup: 'Trail Blazers at Wizards · League Pass' },
      { time: '3:30 PM', matchup: 'Hornets at Hawks · League Pass' },
      { time: '5:00 PM', matchup: 'Pacers at Jazz · League Pass' },
      { time: '6:00 PM', matchup: 'Pelicans at Nets · League Pass' },
      { time: '7:00 PM', matchup: 'Raptors at Magic · League Pass' },
      { time: '8:00 PM', matchup: 'Pistons at Bulls · League Pass' },
      { time: '8:00 PM', matchup: 'Suns at Mavericks · NBA TV' },
      { time: '10:30 PM', matchup: 'Grizzlies at Clippers · League Pass' },
    ],
  },

  cfb: {
    games: [
      {
        round: 'New Mexico Bowl (Thu)',
        final: 'Wyoming 34, Tulane 26',
        story: 'Landon Sims had 3 total TDs',
      },
      {
        round: 'Hawaiʻi Bowl (Thu)',
        final: 'UNLV 47, San Diego State 25',
        story: 'Jackson Arnold threw 4 TDs and ran for 119 yards',
      },
      {
        round: 'New Orleans Bowl (Wed)',
        final: 'Louisiana 31, Jacksonville State 25',
        story: 'Jack Moran threw for 211 yards; Steven Blanco ran for 104',
      },
      {
        round: 'Armed Forces Bowl (Wed)',
        final: 'Air Force 31, UTSA 7',
        story: 'Evan Medders ran for 88 yards and 2 TDs',
      },
      {
        round: 'Poinsettia Bowl (Wed)',
        final: 'Stanford 50, Oregon State 35',
        story: 'Davis Warren threw for 349 yards and 2 TDs',
      },
      {
        round: 'Frisco Bowl (Wed)',
        final: 'New Mexico 34, Liberty 20',
        story: 'Kiefer Sibley ran for 162 yards and a TD',
      },
      {
        round: 'CFP First Round',
        final: 'BYU 31, Indiana 21',
        story: 'BYU knocked out the defending champs',
      },
      {
        round: 'CFP First Round',
        final: 'Iowa 25, Tennessee 24',
        story: 'Iowa scored late on a fumble recovery in the end zone',
      },
      {
        round: 'CFP First Round',
        final: 'Texas 44, Boise State 18',
        story: 'Arch Manning threw 3 TDs',
      },
      {
        round: 'CFP First Round',
        final: 'Miami 35, Texas Tech 33 (2OT)',
        story: 'Miami rallied and won in double overtime',
      },
    ] satisfies CfbGame[],
    quarterfinals: [
      'Miami vs Utah (Dec 30)',
      'Iowa vs Notre Dame (Jan 1)',
      'BYU vs Georgia (Jan 1)',
      'Texas vs Wake Forest (Jan 1)',
    ],
    byes: "No college football games Friday. Saturday bowls: Pinstripe Bowl, Virginia vs Northwestern, 12:00 PM ET; Fenway Bowl, James Madison vs Pittsburgh, 2:00 PM ET; Duke's Mayo Bowl, Illinois vs North Carolina, 3:30 PM ET; 68 Ventures Bowl, Marshall vs Central Michigan, 5:30 PM ET; Cactus Bowl, Minnesota vs UCF, 7:30 PM ET.",
    links: [
      {
        label: 'Wyoming-Tulane highlights',
        href: 'https://www.espn.com/video/clip/_/id/50875450/full-highlights',
      },
      {
        label: 'UNLV-San Diego State highlights',
        href: 'https://www.espn.com/video/clip/_/id/50876807/full-highlights',
      },
    ] satisfies LinkRef[],
  },

  nfl: {
    weekLabel: 'Week 16',
    games: [
      {
        date: 'Fri, Dec 25',
        matchup: 'Packers at Bears',
        final: 'CHI 21, GB 19',
        note: "D'Andre Swift rushed for 2 TDs as Chicago clinched a playoff spot",
      },
      {
        date: 'Fri, Dec 25',
        matchup: 'Bills at Broncos',
        final: 'BUF 24, DEN 20',
        note: 'Josh Allen to DJ Moore, 46-yard TD with 1:10 left',
      },
      {
        date: 'Fri, Dec 25',
        matchup: 'Rams at Seahawks',
        final: 'SEA 20, LAR 13',
        note: "Stafford stopped on fourth-and-1 from the Rams' 29",
      },
      {
        date: 'Thu, Dec 24',
        matchup: 'Texans at Eagles',
        final: 'HOU 17, PHI 13',
        note: 'C.J. Stroud to Marvin Harrison Jr., 29-yard TD with 46 seconds left',
      },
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
    ] satisfies NflGame[],
    notes: [
      {
        text: "Bears beat Packers 21-19 on Christmas Day and clinched a playoff spot. D'Andre Swift rushed for two second-half touchdowns. Chicago is 12-3.",
        links: [
          {
            label: 'Packers-Bears highlights',
            href: 'https://www.espn.com/video/clip/_/id/50879793/green-bay-packers-vs-chicago-bears-game-highlights',
          },
        ],
      },
      {
        text: 'Bills beat Broncos 24-20. Josh Allen threw a 46-yard touchdown to DJ Moore with 1:10 left. Buffalo is 13-2 and the AFC No. 1 seed. The win ended Denver\'s NFL-record run of 18 straight one-score wins.',
        links: [
          {
            label: 'Bills-Broncos highlights',
            href: 'https://www.espn.com/video/clip/_/id/50881136/buffalo-bills-vs-denver-broncos-game-highlights',
          },
        ],
      },
      {
        text: "Seahawks beat Rams 20-13 after Jarran Reed and Byron Murphy II stopped Matthew Stafford on fourth-and-1 from the Rams' 29. Seattle is 10-5.",
        links: [
          {
            label: 'Rams-Seahawks highlights',
            href: 'https://www.espn.com/video/clip/_/id/50882037/seahawks-take-rams-secure-third-straight-10-win-season',
          },
        ],
      },
      {
        text: 'Saturday: Bengals (9-5) at Colts (4-10), 4:30 PM ET; Commanders (6-7-1) at Vikings (10-4), 8:00 PM ET. Both on NFL Network.',
      },
      {
        text: 'Division titles clinched: Bills, Jaguars, 49ers and Panthers. Bears and Lions have clinched playoff spots.',
      },
      {
        text: 'Injury watch: Patriots QB Drake Maye is out (fibula). Lions WR Amon-Ra St. Brown (ribs) is questionable. Falcons RB Bijan Robinson (knee) is out for Sunday vs Tampa Bay. Bengals QB Joe Burrow (ribs) has no injury designation for Saturday at the Colts. Jaguars QB Trevor Lawrence cleared concussion protocol and will start Sunday at Dallas.',
      },
    ] satisfies NewsItem[],
    today: [
      { time: '4:30 PM', detail: 'Bengals at Colts · NFL Network' },
      { time: '8:00 PM', detail: 'Commanders at Vikings · NFL Network' },
    ],
    topSeeds: {
      afc: [
        { team: 'Bills', record: '13-2' },
        { team: 'Broncos', record: '11-4' },
        { team: 'Jaguars', record: '10-4' },
      ],
      nfc: [
        { team: '49ers', record: '13-1' },
        { team: 'Bears', record: '12-3' },
        { team: 'Giants', record: '8-5-1' },
      ],
    },
  },

  canes: {
    lastGame: {
      headline: 'Golden Knights 4, Hurricanes 1',
      when: 'Monday, Dec 21 (Canes did not play Tuesday through Friday)',
      recap:
        "Mitch Marner scored twice as Vegas beat Carolina 4-1 in the Stanley Cup Final rematch. Vegas scored three goals in the first 10 minutes. Seth Jarvis scored Carolina's only goal, on the power play in the third period. Adin Hill made 34 saves.",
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
      line: '19 goals, 29 assists and 48 points in 36 games',
    },
    injuries: [
      "ESPN's NHL injury report Saturday morning does not list the Carolina Hurricanes",
    ],
    nextGame: 'Tonight vs Pittsburgh, 7:00 PM ET',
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
