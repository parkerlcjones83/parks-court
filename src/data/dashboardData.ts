/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Sunday, December 27, 2026 morning briefing (ESPN).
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
    dateLabel: 'Sunday, December 27, 2026',
    dateShort: 'Sun, Dec 27, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — bounce-back day for the Heat. Miami is still 20-11 and 3rd in the East after that Christmas loss at Boston, and the Hornets come to town tonight at 6:00 PM ET. Giannis is rolling into it at 27.2 points and 12.4 rebounds a game. The Canes cooked Pittsburgh 8-2 last night and are 28-6-3, first in the NHL with 59 points. Let's get it.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Sunday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Sun, Dec 27',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '20-11',
      hint: '3rd in East · Tonight 6:00 PM ET vs Hornets',
    },
    {
      label: 'Giannis',
      value: '21 PTS / 7 REB / 1 AST',
      hint: 'Friday at Celtics',
    },
    {
      label: 'Canes',
      value: '28-6-3',
      hint: 'Beat Penguins 8-2 · Mon 7:00 PM ET vs Lightning',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '1:00 PM',
      sport: 'NFL',
      title: 'Week 16 early games, including Panthers at Steelers',
      detail: 'CBS / Fox',
    },
    {
      time: '3:30 PM',
      sport: 'NBA',
      title: 'Thunder at Rockets',
      detail: 'League Pass',
    },
    {
      time: '4:25 PM',
      sport: 'NFL',
      title: '49ers at Chiefs',
      detail: 'CBS',
    },
    {
      time: '6:00 PM',
      sport: 'NBA',
      title: 'Hornets at Heat',
      detail: 'League Pass',
      featured: true,
    },
    {
      time: '8:20 PM',
      sport: 'NFL',
      title: 'Jaguars at Cowboys',
      detail: 'NBC',
    },
    {
      time: '8:30 PM',
      sport: 'NBA',
      title: 'Timberwolves at Warriors',
      detail: 'League Pass',
    },
    {
      time: '9:00 PM',
      sport: 'NBA',
      title: 'Grizzlies at Lakers',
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
      "ESPN's NBA injury report Sunday morning does not list any Miami Heat players. Miami is not among the teams on that report.",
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
        text: 'Today: Charlotte at Miami, 6:00 PM ET. The Hornets are 12-18 and have won three straight, including 111-107 at Atlanta on Saturday.',
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 3rd in the East at 20-11, 3 games behind the 23-8 Celtics. Philadelphia is also 20-11 and holds 2nd. Last 10: 6-4. Streak: L2. Boston has won 11 straight regular-season games. Miami hosts Charlotte today at 6:00 PM ET.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Today vs Charlotte, 6:00 PM ET',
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
        text: 'Next game: today vs Charlotte, 6:00 PM ET.',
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
      { rank: 4, team: 'Hawks', record: '18-12', gb: '4.5', streak: 'L1', last10: '5-5' },
      { rank: 5, team: 'Pistons', record: '18-13', gb: '5', streak: 'W1', last10: '4-6' },
      { rank: 6, team: 'Magic', record: '16-14', gb: '6.5', streak: 'W1', last10: '6-4' },
      { rank: 7, team: 'Knicks', record: '15-16', gb: '8', streak: 'L4', last10: '3-7' },
      { rank: 8, team: 'Cavaliers', record: '14-17', gb: '9', streak: 'W3', last10: '5-5' },
      { rank: 9, team: 'Pacers', record: '14-17', gb: '9', streak: 'W2', last10: '7-3' },
      { rank: 10, team: 'Bulls', record: '13-18', gb: '10', streak: 'L1', last10: '5-5' },
      { rank: 11, team: 'Hornets', record: '12-18', gb: '10.5', streak: 'W3', last10: '7-3' },
      { rank: 12, team: 'Raptors', record: '12-19', gb: '11', streak: 'L3', last10: '4-6' },
      { rank: 13, team: 'Nets', record: '12-19', gb: '11', streak: 'W1', last10: '6-4' },
      { rank: 14, team: 'Wizards', record: '12-20', gb: '11.5', streak: 'W1', last10: '5-5' },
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
      { rank: 4, team: 'Grizzlies', record: '22-11', gb: '5', streak: 'W3', last10: '7-3' },
      { rank: 5, team: 'Timberwolves', record: '21-11', gb: '5.5', streak: 'L1', last10: '5-5' },
      { rank: 6, team: 'Mavericks', record: '19-11', gb: '6.5', streak: 'W4', last10: '7-3' },
      { rank: 7, team: 'Nuggets', record: '17-12', gb: '8', streak: 'W3', last10: '6-4' },
      { rank: 8, team: 'Trail Blazers', record: '17-14', gb: '9', streak: 'L3', last10: '3-7' },
      { rank: 9, team: 'Thunder', record: '17-14', gb: '9', streak: 'W2', last10: '6-4' },
      { rank: 10, team: 'Warriors', record: '15-16', gb: '11', streak: 'L3', last10: '4-6' },
      { rank: 11, team: 'Suns', record: '15-16', gb: '11', streak: 'L2', last10: '5-5' },
      { rank: 12, team: 'Jazz', record: '8-24', gb: '18.5', streak: 'L1', last10: '3-7' },
      { rank: 13, team: 'Pelicans', record: '8-25', gb: '19', streak: 'L7', last10: '1-9' },
      { rank: 14, team: 'Clippers', record: '6-24', gb: '19.5', streak: 'L1', last10: '1-9' },
      { rank: 15, team: 'Kings', record: '4-25', gb: '21', streak: 'L3', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      {
        matchup: 'Trail Blazers at Wizards',
        final: 'WSH 123, POR 113',
        star: 'Ja Morant 35 PTS, 8 REB, 9 AST; AJ Dybantsa 25 PTS',
      },
      {
        matchup: 'Hornets at Hawks',
        final: 'CHA 111, ATL 107',
        star: 'Naz Reid 31 PTS, 10 REB; Onyeka Okongwu 29 PTS',
      },
      {
        matchup: 'Pacers at Jazz',
        final: 'IND 118, UTAH 114',
        star: 'Pascal Siakam 20 PTS, 8 AST; Lauri Markkanen 19 PTS, 8 REB',
      },
      {
        matchup: 'Pelicans at Nets',
        final: 'BKN 113, NO 110',
        star: 'Julius Randle 33 PTS, 9 REB; Zion Williamson 29 PTS',
      },
      {
        matchup: 'Raptors at Magic',
        final: 'ORL 94, TOR 84',
        star: 'Desmond Bane 29 PTS, 6 AST; RJ Barrett 28 PTS, 9 REB',
      },
      {
        matchup: 'Pistons at Bulls',
        final: 'DET 115, CHI 106',
        star: 'Isaiah Joe 28 PTS; Norman Powell 21 PTS',
      },
      {
        matchup: 'Suns at Mavericks',
        final: 'DAL 117, PHX 109',
        star: 'Cooper Flagg 41 PTS, 7 REB, 15 AST; Devin Booker 31 PTS',
      },
      {
        matchup: 'Grizzlies at Clippers',
        final: 'MEM 122, LAC 100',
        star: 'Taylor Hendricks 23 PTS; Cam Spencer 20 PTS, 11 AST',
      },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Cooper Flagg dropped 41 points and 15 assists as Dallas rallied from 14 down late in the third and beat Phoenix 117-109.',
        links: [
          {
            label: 'Suns-Mavericks recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910193',
          },
        ],
      },
      {
        text: 'Naz Reid scored a season-high 31, including the go-ahead basket with 1:05 left, as Charlotte beat Atlanta 111-107. The Hornets have won three straight and visit Miami tonight.',
        links: [
          {
            label: 'Hornets-Hawks highlights',
            href: 'https://www.espn.com/video/clip/_/id/50887068/game-highlights',
          },
          {
            label: 'Hornets-Hawks recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910188',
          },
        ],
      },
      {
        text: 'Ja Morant scored 35 with 8 rebounds and 9 assists, but Washington beat Portland 123-113. AJ Dybantsa scored 25, and Will Riley and Alex Sarr added 24 each.',
        links: [
          {
            label: 'Trail Blazers-Wizards recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910187',
          },
        ],
      },
      {
        text: 'Julius Randle scored 33 as Brooklyn held off New Orleans 113-110. Zion Williamson scored 29.',
        links: [
          {
            label: 'Pelicans-Nets recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910190',
          },
        ],
      },
      {
        text: 'The Heat did not play Saturday. Miami is still coming off Friday\'s 131-85 Christmas loss at Boston.',
        links: [
          {
            label: 'Heat-Celtics recap',
            href: 'https://www.espn.com/nba/recap?gameId=401909098',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: 'Cooper Flagg', team: 'DAL', value: 41, unit: 'PTS', note: 'Plus 15 AST in a 117-109 win vs Phoenix' },
      { name: 'Ja Morant', team: 'POR', value: 35, unit: 'PTS', note: 'Plus 8 REB, 9 AST in a 123-113 loss at Washington' },
      { name: 'Julius Randle', team: 'BKN', value: 33, unit: 'PTS', note: 'Plus 9 REB in a 113-110 win vs New Orleans' },
      { name: 'Naz Reid', team: 'CHA', value: 31, unit: 'PTS', note: 'Season high, plus 10 REB, in a 111-107 win at Atlanta' },
      { name: 'Devin Booker', team: 'PHX', value: 31, unit: 'PTS', note: 'In a 117-109 loss at Dallas' },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: 'Luka Doncic', team: 'LAL', value: 36.0, unit: 'PPG', note: 'Listed doubtful for Sunday vs Memphis, quadriceps' },
      { name: 'Victor Wembanyama', team: 'SA', value: 31.9, unit: 'PPG', note: 'Listed doubtful for Sunday vs Atlanta, ankle' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 30.7, unit: 'PPG', note: 'Ruled out for Sunday at Houston, ankle' },
      { name: 'Stephen Curry', team: 'GS', value: 28.7, unit: 'PPG', note: 'Probable for Sunday vs Minnesota, right elbow management' },
      { name: 'Jayson Tatum', team: 'BOS', value: 27.8, unit: 'PPG', note: '30 PTS, 9 AST Friday vs Miami' },
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.2,
        rpg: 12.4,
        apg: 5.1,
        latest: 'Fri: 21 PTS, 7 REB, 1 AST in a 131-85 loss at Boston. Plays Charlotte today, 6:00 PM ET.',
        featured: true,
      },
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.0,
        rpg: 6.5,
        apg: 7.8,
        latest: 'Did not play Friday vs Philadelphia. Listed doubtful for Sunday vs Memphis with a quadriceps injury.',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.7,
        rpg: 3.9,
        apg: 3.9,
        latest: 'Fri: 23 PTS, 3 REB, 2 AST in a 116-108 loss vs Denver. Probable for Sunday vs Minnesota.',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.7,
        rpg: 4.1,
        apg: 5.2,
        latest: 'Fri: 38 PTS, 4 REB, 7 AST in a 114-107 win at Minnesota. Ruled out for Sunday at Houston, ankle.',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.8,
        rpg: 7.0,
        apg: 6.9,
        latest: 'Fri: 30 PTS, 4 REB, 9 AST in a 131-85 win vs Miami',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.9,
        rpg: 12.7,
        apg: 2.9,
        latest: 'Fri: 41 PTS, 13 REB in a 93-91 win at New York. Listed doubtful for Sunday vs Atlanta, ankle.',
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 18.1,
        rpg: 6.6,
        apg: 6.5,
        latest: 'Fri: 24 PTS, 12 REB, 6 AST in a 126-104 win at the Lakers. Philadelphia plays at the Clippers tonight, 9:00 PM ET.',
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
        player: 'Shai Gilgeous-Alexander (OKC)',
        status: 'OUT',
        detail: 'Ankle; ruled out for Sunday at Houston',
      },
      {
        player: 'Luka Doncic (LAL)',
        status: 'QUESTIONABLE',
        detail: 'Quadriceps; listed doubtful for Sunday vs Memphis',
      },
      {
        player: 'Victor Wembanyama (SA)',
        status: 'QUESTIONABLE',
        detail: 'Ankle; listed doubtful for Sunday vs Atlanta',
      },
      {
        player: 'Stephen Curry (GS)',
        status: 'PROBABLE',
        detail: 'Right elbow injury management; probable for Sunday vs Minnesota',
      },
      {
        player: 'Joel Embiid (PHI)',
        status: 'QUESTIONABLE',
        detail: 'Ankle; listed questionable for Sunday at the Clippers',
      },
      {
        player: 'Anthony Edwards (MIN)',
        status: 'OUT',
        detail: 'Knee; aiming for a mid-to-late January return',
      },
      {
        player: 'Kyrie Irving (DAL)',
        status: 'OUT',
        detail: 'Knee; ruled out for Saturday vs Suns',
      },
      {
        player: 'Damian Lillard (POR)',
        status: 'OUT',
        detail: 'Calf; awaiting clearance from the NBA fitness-to-play panel',
      },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '3:30 PM', matchup: 'Thunder at Rockets · League Pass' },
      { time: '6:00 PM', matchup: 'Hornets at Heat · League Pass' },
      { time: '6:00 PM', matchup: 'Wizards at Cavaliers · League Pass' },
      { time: '6:00 PM', matchup: 'Nets at Knicks · League Pass' },
      { time: '6:00 PM', matchup: 'Bucks at Magic · League Pass' },
      { time: '6:00 PM', matchup: 'Jazz at Kings · League Pass' },
      { time: '7:00 PM', matchup: 'Trail Blazers at Pistons · League Pass' },
      { time: '7:00 PM', matchup: 'Hawks at Spurs · League Pass' },
      { time: '8:00 PM', matchup: 'Pacers at Nuggets · League Pass' },
      { time: '8:30 PM', matchup: 'Timberwolves at Warriors · League Pass' },
      { time: '9:00 PM', matchup: '76ers at Clippers · League Pass' },
      { time: '9:00 PM', matchup: 'Grizzlies at Lakers · NBA TV' },
    ],
  },

  cfb: {
    games: [
      {
        round: 'Pinstripe Bowl (Sat)',
        final: 'Northwestern 20, Virginia 14',
        story: 'Alijah Jones broke up a fourth-down pass with 1:13 left',
      },
      {
        round: 'Fenway Bowl (Sat)',
        final: 'James Madison 31, Pittsburgh 17',
        story: 'JC Evans threw 3 TDs and ran for another',
      },
      {
        round: "Duke's Mayo Bowl (Sat)",
        final: 'Illinois 35, North Carolina 14',
        story: 'Dane Eisenmenger threw for 226 yards and 3 TDs',
      },
      {
        round: '68 Ventures Bowl (Sat)',
        final: 'Marshall 41, Central Michigan 24',
        story: 'TJ Lester ran for 130 yards and 3 TDs',
      },
      {
        round: 'Cactus Bowl (Sat)',
        final: 'UCF 24, Minnesota 3',
        story: "UCF ended Minnesota's nine-game bowl winning streak",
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
      'Miami vs Utah (Dec 30, 7:30 PM ET, TNT)',
      'Iowa vs Notre Dame (Jan 1, 12:00 PM ET, TNT)',
      'BYU vs Georgia (Jan 1, 4:00 PM ET, ABC/ESPN)',
      'Texas vs Wake Forest (Jan 1, 8:00 PM ET, ESPN)',
    ],
    byes: 'No college football games Sunday. Next bowls: Monday, Military Bowl, Army vs Virginia Tech, 2:00 PM ET on ESPN; Holiday Bowl, Duke vs Arizona, 5:00 PM ET on CW.',
    links: [
      {
        label: 'Virginia-Northwestern highlights',
        href: 'https://www.espn.com/video/clip/_/id/50886133/full-highlights',
      },
      {
        label: 'James Madison-Pittsburgh highlights',
        href: 'https://www.espn.com/video/clip/_/id/50887002/full-highlights',
      },
      {
        label: 'Minnesota-UCF highlights',
        href: 'https://www.espn.com/video/clip/_/id/50888853/full-highlights',
      },
    ] satisfies LinkRef[],
  },

  nfl: {
    weekLabel: 'Week 16',
    games: [
      {
        date: 'Sat, Dec 26',
        matchup: 'Bengals at Colts',
        final: 'CIN 41, IND 23',
        note: 'Samaje Perine ran for 137 yards and 2 TDs; Joe Burrow threw 4 TD passes',
      },
      {
        date: 'Sat, Dec 26',
        matchup: 'Commanders at Vikings',
        final: 'WSH 17, MIN 10',
        note: 'Jayden Daniels threw the go-ahead TD with 6:25 left',
      },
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
    ] satisfies NflGame[],
    notes: [
      {
        text: 'Bengals beat Colts 41-23 Saturday. Samaje Perine ran for a career-high 137 yards and two touchdowns, and Joe Burrow threw four touchdown passes. Cincinnati is 10-5 and leads the AFC North.',
        links: [
          {
            label: 'Bengals-Colts highlights',
            href: 'https://www.espn.com/video/clip/_/id/50887739/game-highlights',
          },
        ],
      },
      {
        text: 'Commanders beat Vikings 17-10 Saturday. Jayden Daniels threw a 22-yard touchdown to Antonio Williams with 6:25 left, and Washington stayed alive in the NFC East. Minnesota is 10-5.',
        links: [
          {
            label: 'Commanders-Vikings highlights',
            href: 'https://www.espn.com/video/clip/_/id/50888941/commanders-score-17-unanswered-points-stun-vikings17-10',
          },
        ],
      },
      {
        text: 'Division titles clinched: Bills, Jaguars, 49ers and Panthers. Bears and Lions have clinched playoff spots.',
      },
      {
        text: 'Injury watch: Patriots QB Drake Maye is out (fibula). Lions WR Amon-Ra St. Brown (ribs) is questionable for Monday vs the Giants. Falcons RB Bijan Robinson (knee) is out for Sunday vs Tampa Bay. Trevor Lawrence cleared concussion protocol and will start Sunday at Dallas. Panthers CB Jaycee Horn (quadriceps) is on injured reserve and out Sunday at Pittsburgh.',
      },
    ] satisfies NewsItem[],
    today: [
      { time: '1:00 PM', detail: 'Buccaneers at Falcons, Chargers at Dolphins, Cardinals at Saints, Patriots at Jets, Panthers at Steelers, Browns at Ravens' },
      { time: '4:05 PM', detail: 'Titans at Raiders · Fox' },
      { time: '4:25 PM', detail: '49ers at Chiefs · CBS' },
      { time: '8:20 PM', detail: 'Jaguars at Cowboys · NBC' },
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
      headline: 'Hurricanes 8, Penguins 2',
      when: 'Saturday, Dec 26 vs Pittsburgh',
      recap:
        "Carolina scored five goals in the third period and beat Pittsburgh 8-2. Logan Stankoven and Jordan Martinook scored 20 seconds apart in that burst. Nikolaj Ehlers, Andrei Svechnikov, Eric Robinson, Seth Jarvis, Shayne Gostisbehere and Jackson Blake also scored. Taylor Hall's first of two third-period assists gave him 500 career assists. Pyotr Kochetkov stopped 15 shots. The Hurricanes outshot Pittsburgh 30-17.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nhl/recap?gameId=401892999',
        },
        {
          label: 'Stankoven power-play goal',
          href: 'https://www.espn.com/video/clip/_/id/50888215/logan-stankoven-capitalizes-power-play',
        },
      ] satisfies LinkRef[],
    },
    record: '28-6-3',
    points: 59,
    standing: '1st in the East and 1st in the NHL with 59 points, one ahead of Edmonton (58)',
    last10: '7-3-0',
    recent: [
      'W 8-2 vs Pittsburgh (Dec 26)',
      'L 1-4 at Vegas (Dec 21)',
      'W 4-3 at Colorado, OT (Dec 18)',
    ],
    leader: {
      name: 'Sebastian Aho',
      line: '19 goals, 30 assists and 49 points in 37 games',
    },
    injuries: [
      "ESPN's NHL injury report Sunday morning does not list the Carolina Hurricanes",
    ],
    nextGame: 'Monday vs Tampa Bay, 7:00 PM ET',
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
