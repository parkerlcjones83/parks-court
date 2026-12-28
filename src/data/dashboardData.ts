/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Monday, December 28, 2026 morning briefing (ESPN).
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
    dateLabel: 'Monday, December 28, 2026',
    dateShort: 'Mon, Dec 28, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — rough one last night. Charlotte erased a 22-point hole and beat the Heat 129-123, so Miami is 20-12, still 3rd in the East, on a three-game skid. Giannis still went for 27 and 10, and Bam dropped 26 and 10. Next up is Tuesday at Dallas, 8:00 PM ET. The Canes are off until tonight vs Tampa Bay at 7:00 PM ET, still 28-6-3 and first in the East. Let's get it.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Monday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Mon, Dec 28',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '20-12',
      hint: '3rd in East · Tue 8:00 PM ET at Mavericks',
    },
    {
      label: 'Giannis',
      value: '27 PTS / 10 REB / 5 AST',
      hint: 'Sunday vs Hornets',
    },
    {
      label: 'Canes',
      value: '28-6-3',
      hint: 'Beat Penguins 8-2 · Tonight 7:00 PM ET vs Lightning',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '2:00 PM',
      sport: 'CFB',
      title: 'Military Bowl: Army vs Virginia Tech',
      detail: 'ESPN',
    },
    {
      time: '5:00 PM',
      sport: 'CFB',
      title: 'Holiday Bowl: Duke vs Arizona',
      detail: 'CW',
    },
    {
      time: '7:00 PM',
      sport: 'NHL',
      title: 'Lightning at Hurricanes',
      detail: 'ESPN+',
      featured: true,
    },
    {
      time: '7:30 PM',
      sport: 'NBA',
      title: 'Pelicans at Raptors',
      detail: 'League Pass',
    },
    {
      time: '8:00 PM',
      sport: 'NBA',
      title: 'Cavaliers at Celtics',
      detail: 'NBC',
    },
    {
      time: '8:15 PM',
      sport: 'NFL',
      title: 'Giants at Lions',
      detail: 'ESPN / ABC',
    },
    {
      time: '9:00 PM',
      sport: 'NBA',
      title: 'Warriors at Suns',
      detail: 'League Pass',
    },
    {
      time: '10:30 PM',
      sport: 'NBA',
      title: 'Timberwolves at Nuggets',
      detail: 'NBC',
    },
  ] satisfies WatchItem[],

  heat: {
    record: '20-12',
    eastRank: '3rd in the East',
    gb: '3.5 GB of Boston',
    last10: '6-4',
    streak: 'L3',
    home: '13-5',
    road: '7-7',
    homeWinStreak: 0,
    ppg: 117.6,
    ppgRank: '2nd in NBA',
    oppPpg: 117.6,
    vsEast: '13-7',
    lastGame: {
      headline: 'Hornets 129, Heat 123',
      when: 'Sunday, Dec 27 vs Charlotte',
      recap:
        "Brandon Miller scored 33 points, Grayson Allen added 24, and Charlotte rallied from a 22-point deficit to beat Miami 129-123. Grant Williams added 19 and Dennis Schroder scored 17. The Hornets trailed 62-40 midway through the second quarter. Giannis Antetokounmpo had 27 points, 10 rebounds and 5 assists for Miami, and Bam Adebayo had 26 points, 10 rebounds and 6 assists. Klay Thompson scored 16 and Pelle Larsson scored 13. Charlotte went on a 70-29 run over a 19-minute stretch from midway through the second quarter into the fourth, and its lead peaked at 19. Miami got within five twice in the final minute but no closer. The Heat shot 42-of-85 and 16-of-41 from three. Charlotte shot 41-of-80 and 19-of-41 from three. Miami has lost three straight after blowout losses to Chicago and Boston.",
      voice:
        "Charlotte flipped the script. Heat were up 22, then the Hornets ripped off a 70-29 run and won 129-123. Giannis still dropped 27, 10 and 5, and Bam had 26, 10 and 6, but Miami lost its third straight. Heat are 20-12 and still 3rd in the East. Next game is Tuesday at Dallas, 8:00 PM ET.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nba/recap?gameId=401910197',
        },
        {
          label: 'Box score',
          href: 'https://www.espn.com/nba/boxscore/_/gameId/401910197',
        },
        {
          label: 'Brandon Miller alley-oop',
          href: 'https://www.espn.com/video/clip/_/id/50896031/brandon-miller-elevates-alley-oop-slam',
        },
        {
          label: 'Ryan Conwell three',
          href: 'https://www.espn.com/video/clip/_/id/50896794/ryan-conwell-shows-range-3-pointer',
        },
      ] satisfies LinkRef[],
    },
    recentGames: [
      {
        date: 'Sun, Dec 27',
        opponent: 'vs Hornets',
        result: 'L',
        score: '123-129',
        note: 'Giannis 27 PTS, 10 REB, 5 AST; Adebayo 26 & 10; Thompson 16; Miller 33 for Charlotte',
      },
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
    ] satisfies HeatGame[],
    players: [
      {
        name: 'Giannis Antetokounmpo',
        gp: 30,
        ppg: 27.2,
        rpg: 12.3,
        apg: 5.1,
        fgPct: 59.7,
        featured: true,
      },
      { name: 'Bam Adebayo', gp: 32, ppg: 19.4, rpg: 8.6, apg: 3.5, fgPct: 51.6 },
      { name: 'Davion Mitchell', gp: 31, ppg: 14.8, rpg: 2.5, apg: 8.6, fgPct: 49.3 },
      { name: 'Klay Thompson', gp: 31, ppg: 13.9, rpg: 2.0, apg: 2.1, fgPct: 41.3 },
      { name: 'Pelle Larsson', gp: 28, ppg: 11.0, rpg: 3.2, apg: 2.9, fgPct: 50.2 },
      { name: 'Andrew Wiggins', gp: 30, ppg: 8.3, rpg: 2.6, apg: 1.4, fgPct: 41.0 },
      { name: 'Ryan Conwell', gp: 30, ppg: 8.1, rpg: 1.7, apg: 1.6, fgPct: 38.6 },
      { name: 'Bobby Portis', gp: 32, ppg: 7.3, rpg: 5.3, apg: 1.1, fgPct: 37.6 },
    ] satisfies PlayerAverage[],
    injuries: [],
    injuryNote:
      "ESPN's NBA injury report Monday morning does not list any Miami Heat players. Miami is not among the teams on that report.",
    upcoming: [
      {
        date: 'Tue, Dec 29',
        time: '8:00 PM',
        opponent: 'at Dallas Mavericks (19-11)',
        tv: 'NBC',
        featured: true,
      },
      {
        date: 'Thu, Dec 31',
        time: '8:00 PM',
        opponent: 'at Oklahoma City Thunder (18-14)',
        tv: 'League Pass',
      },
      {
        date: 'Sat, Jan 2',
        time: '7:00 PM',
        opponent: 'at New Orleans Pelicans (8-25)',
        tv: 'GCSEN',
      },
      {
        date: 'Tue, Jan 5',
        time: '7:30 PM',
        opponent: 'vs Memphis Grizzlies (22-12)',
        tv: 'DAZN MEM',
      },
      {
        date: 'Thu, Jan 7',
        time: '7:30 PM',
        opponent: 'at Brooklyn Nets (12-20)',
        tv: 'DAZN (YES)',
      },
      {
        date: 'Fri, Jan 8',
        time: '7:00 PM',
        opponent: 'at Philadelphia 76ers (21-11)',
        tv: 'ESPN',
      },
    ] satisfies UpcomingGame[],
    news: [
      {
        text: 'Charlotte rallied from 22 down and beat Miami 129-123 on Sunday. Brandon Miller scored 33, and Grayson Allen added 24. The Hornets are 13-18 and have won four straight.',
        links: [
          {
            label: 'Heat-Hornets recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910197',
          },
          {
            label: 'Box score',
            href: 'https://www.espn.com/nba/boxscore/_/gameId/401910197',
          },
        ],
      },
      {
        text: 'Giannis had 27 points, 10 rebounds and 5 assists on 10-of-17 shooting, including 3-of-5 from three. Bam Adebayo had 26 points, 10 rebounds and 6 assists.',
      },
      {
        text: 'Charlotte outscored Miami 70-29 over a 19-minute stretch from midway through the second quarter into the fourth. The Heat got within five twice in the final minute.',
      },
      {
        text: 'Miami has lost three straight, after blowout losses to Chicago (143-110) and Boston (131-85).',
      },
      {
        text: 'Miami is 20-12 and 3rd in the East, 3.5 games behind Boston (23-8). Philadelphia is 21-11 and holds 2nd, 2.5 games back of Boston.',
      },
      {
        text: 'The Heat are scoring 117.6 points per game, 2nd in the NBA behind Houston (117.7).',
      },
      {
        text: 'Next: Miami at Dallas, Tuesday, 8:00 PM ET on NBC. The Mavericks are 19-11 and have won four straight.',
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 3rd in the East at 20-12, 3.5 games behind the 23-8 Celtics. Philadelphia is 21-11 and holds 2nd. Last 10: 6-4. Streak: L3. Boston has won 11 straight regular-season games. Miami plays at Dallas on Tuesday at 8:00 PM ET.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Tuesday at Dallas, 8:00 PM ET',
    averages: {
      ppg: 27.2,
      ppgRank: 'through 30 games',
      rpg: 12.3,
      rpgRank: 'through 30 games',
      apg: 5.1,
      fgPct: 59.7,
      tpPct: 32.3,
      ftPct: 61.2,
      spg: 1.0,
      bpg: 1.3,
      doubleDoubles: 21,
      tripleDoubles: 3,
      games: 30,
    },
    lastFive: [
      {
        date: 'Sun, Dec 27',
        opp: 'vs CHA',
        result: 'L',
        pts: 27,
        reb: 10,
        ast: 5,
        fg: '10-17',
      },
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
    ] satisfies GiannisGame[],
    notes: [
      {
        text: 'Last game, Sunday vs Charlotte: 27 points, 10 rebounds, 5 assists, 10-of-17 shooting, 3-of-5 from three, 4-of-10 from the line, 35 minutes.',
        links: [
          {
            label: 'Heat-Hornets recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910197',
          },
          {
            label: 'Box score',
            href: 'https://www.espn.com/nba/boxscore/_/gameId/401910197',
          },
        ],
      },
      {
        text: 'Over his last five games he is averaging 26.6 points, 9.0 rebounds and 3.8 assists. The Heat went 2-3 in that stretch.',
      },
      {
        text: 'He has 11 games with 30 or more points this season, plus 21 double-doubles and 3 triple-doubles.',
      },
      {
        text: 'Season line through 30 games: 27.2 PPG, 12.3 RPG, 5.1 APG, 59.7% from the field.',
      },
      {
        text: 'Next game: Tuesday at Dallas, 8:00 PM ET.',
      },
    ] satisfies NewsItem[],
  },

  nba: {
    east: [
      { rank: 1, team: 'Celtics', record: '23-8', gb: '-', streak: 'W11', last10: '10-0' },
      { rank: 2, team: '76ers', record: '21-11', gb: '2.5', streak: 'W2', last10: '4-6' },
      {
        rank: 3,
        team: 'Heat',
        record: '20-12',
        gb: '3.5',
        streak: 'L3',
        last10: '6-4',
        heat: true,
      },
      { rank: 4, team: 'Pistons', record: '19-13', gb: '4.5', streak: 'W2', last10: '5-5' },
      { rank: 5, team: 'Hawks', record: '18-13', gb: '5', streak: 'L2', last10: '5-5' },
      { rank: 6, team: 'Magic', record: '17-14', gb: '6', streak: 'W2', last10: '6-4' },
      { rank: 7, team: 'Knicks', record: '16-16', gb: '7.5', streak: 'W1', last10: '4-6' },
      { rank: 8, team: 'Cavaliers', record: '15-17', gb: '8.5', streak: 'W4', last10: '5-5' },
      { rank: 9, team: 'Pacers', record: '14-18', gb: '9.5', streak: 'L1', last10: '6-4' },
      { rank: 10, team: 'Bulls', record: '13-18', gb: '10', streak: 'L1', last10: '5-5' },
      { rank: 11, team: 'Hornets', record: '13-18', gb: '10', streak: 'W4', last10: '8-2' },
      { rank: 12, team: 'Raptors', record: '12-19', gb: '11', streak: 'L3', last10: '4-6' },
      { rank: 13, team: 'Nets', record: '12-20', gb: '11.5', streak: 'L1', last10: '5-5' },
      { rank: 14, team: 'Wizards', record: '12-21', gb: '12', streak: 'L1', last10: '4-6' },
      {
        rank: 15,
        team: 'Bucks',
        record: '5-28',
        gb: '19',
        streak: 'L10',
        last10: '0-10',
        bucks: true,
      },
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: 'Spurs', record: '28-6', gb: '-', streak: 'W5', last10: '9-1' },
      { rank: 2, team: 'Lakers', record: '24-8', gb: '3', streak: 'W1', last10: '7-3' },
      { rank: 3, team: 'Rockets', record: '22-9', gb: '4.5', streak: 'L1', last10: '6-4' },
      { rank: 4, team: 'Grizzlies', record: '22-12', gb: '6', streak: 'L1', last10: '6-4' },
      { rank: 5, team: 'Timberwolves', record: '21-12', gb: '6.5', streak: 'L2', last10: '4-6' },
      { rank: 6, team: 'Mavericks', record: '19-11', gb: '7', streak: 'W4', last10: '7-3' },
      { rank: 7, team: 'Nuggets', record: '18-12', gb: '8', streak: 'W4', last10: '7-3' },
      { rank: 8, team: 'Thunder', record: '18-14', gb: '9', streak: 'W3', last10: '7-3' },
      { rank: 9, team: 'Trail Blazers', record: '17-15', gb: '10', streak: 'L4', last10: '2-8' },
      { rank: 10, team: 'Warriors', record: '16-16', gb: '11', streak: 'W1', last10: '4-6' },
      { rank: 11, team: 'Suns', record: '15-16', gb: '11.5', streak: 'L2', last10: '5-5' },
      { rank: 12, team: 'Jazz', record: '9-24', gb: '18.5', streak: 'W1', last10: '4-6' },
      { rank: 13, team: 'Pelicans', record: '8-25', gb: '19.5', streak: 'L7', last10: '1-9' },
      { rank: 14, team: 'Clippers', record: '6-25', gb: '20.5', streak: 'L2', last10: '1-9' },
      { rank: 15, team: 'Kings', record: '4-26', gb: '22', streak: 'L4', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      { matchup: 'Hornets at Heat', final: 'CHA 129, MIA 123', star: 'Brandon Miller 33 PTS; Giannis 27 PTS, 10 REB, 5 AST; Bam 26 PTS, 10 REB, 6 AST' },
      { matchup: 'Grizzlies at Lakers', final: 'LAL 110, MEM 98', star: 'Austin Reaves 40 PTS, 9 AST' },
      { matchup: '76ers at Clippers', final: 'PHI 119, LAC 117', star: 'Tyrese Maxey 39 PTS, 8 AST' },
      { matchup: 'Pacers at Nuggets', final: 'DEN 125, IND 102', star: 'Jamal Murray 38 PTS; Jokic 24 PTS, 12 AST' },
      { matchup: 'Thunder at Rockets', final: 'OKC 119, HOU 102', star: 'Jared McCain 29 PTS; Alperen Sengun 36 PTS, 18 REB' },
      { matchup: 'Wizards at Cavaliers', final: 'CLE 123, WSH 104', star: 'Donovan Mitchell 34 PTS; James Harden 29' },
      { matchup: 'Jazz at Kings', final: 'UTAH 122, SAC 117', star: 'Darius Acuff Jr. 37 PTS; Lauri Markkanen 25' },
      { matchup: 'Timberwolves at Warriors', final: 'GS 105, MIN 104', star: 'Yaxel Lendeborg 28 PTS, 11 REB; Curry 23 PTS' },
      { matchup: 'Nets at Knicks', final: 'NY 115, BKN 106', star: 'Jalen Brunson 27 PTS, 7 AST; Mikal Bridges 27' },
      { matchup: 'Bucks at Magic', final: 'ORL 113, MIL 92', star: 'Kevin Porter Jr. 27 PTS, 8 REB' },
      { matchup: 'Trail Blazers at Pistons', final: 'DET 104, POR 97', star: 'Toumani Camara 24 PTS, 11 REB; Kevin Huerter 19' },
      { matchup: 'Hawks at Spurs', final: 'SA 132, ATL 96', star: 'Dylan Harper 26 PTS, 8 AST' },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Charlotte erased a 22-point deficit and beat Miami 129-123. Brandon Miller scored 33. Giannis had 27 points and 10 rebounds, and Bam Adebayo had 26 and 10.',
        links: [
          {
            label: 'Hornets-Heat recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910197',
          },
        ],
      },
      {
        text: 'Austin Reaves scored 40 with 9 assists as the Lakers beat Memphis 110-98 without Luka Doncic.',
        links: [
          {
            label: 'Lakers-Grizzlies highlights',
            href: 'https://www.espn.com/video/clip/_/id/50897911/game-highlights',
          },
          {
            label: 'Lakers-Grizzlies recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910206',
          },
        ],
      },
      {
        text: 'Tyrese Maxey scored a season-high 39, with seven 3-pointers, as Philadelphia beat the Clippers 119-117 without LeBron James.',
        links: [
          {
            label: '76ers-Clippers highlights',
            href: 'https://www.espn.com/video/clip/_/id/50897904/game-highlights',
          },
          {
            label: '76ers-Clippers recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910205',
          },
        ],
      },
      {
        text: 'Yaxel Lendeborg scored 28 and hit the go-ahead free throws as Golden State edged Minnesota 105-104. Stephen Curry scored 23 and is set for an MRI after hyperextending his right knee.',
        links: [
          {
            label: 'Warriors-Timberwolves highlights',
            href: 'https://www.espn.com/video/clip/_/id/50897786/game-highlights',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: 'Austin Reaves', team: 'LAL', value: 40, unit: 'PTS', note: 'Plus 9 AST in a 110-98 win vs Memphis' },
      { name: 'Tyrese Maxey', team: 'PHI', value: 39, unit: 'PTS', note: 'Season high, plus 8 AST, in a 119-117 win at the Clippers' },
      { name: 'Jamal Murray', team: 'DEN', value: 38, unit: 'PTS', note: 'In a 125-102 win vs Indiana' },
      { name: 'Darius Acuff Jr.', team: 'SAC', value: 37, unit: 'PTS', note: 'In a 122-117 loss vs Utah' },
      { name: 'Alperen Sengun', team: 'HOU', value: 36, unit: 'PTS', note: 'Plus 18 REB in a 119-102 loss vs Oklahoma City' },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: 'Luka Doncic', team: 'LAL', value: 36.0, unit: 'PPG', note: 'Missed Sunday vs Memphis, quadriceps and illness' },
      { name: 'Victor Wembanyama', team: 'SA', value: 31.9, unit: 'PPG', note: 'Missed Sunday vs Atlanta, ankle sprain' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 30.7, unit: 'PPG', note: 'Missed Sunday at Houston, ankle' },
      { name: 'Jayson Tatum', team: 'BOS', value: 27.8, unit: 'PPG', note: '30 PTS, 9 AST Friday vs Miami' },
      { name: 'Cooper Flagg', team: 'DAL', value: 27.6, unit: 'PPG', note: 'Dallas hosts Miami on Tuesday, 8:00 PM ET' },
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.2,
        rpg: 12.3,
        apg: 5.1,
        latest: 'Sun: 27 PTS, 10 REB, 5 AST in a 129-123 loss vs Charlotte. Next: Tuesday at Dallas, 8:00 PM ET.',
        featured: true,
      },
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.0,
        rpg: 6.5,
        apg: 7.8,
        latest: 'Did not play Sunday vs Memphis, bruised quadriceps and illness.',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.4,
        rpg: 4.1,
        apg: 3.9,
        latest: 'Sun: 23 PTS, 8 REB, 4 AST in a 105-104 win vs Minnesota. Out Monday at Phoenix after hyperextending his right knee.',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.7,
        rpg: 4.1,
        apg: 5.2,
        latest: 'Did not play Sunday at Houston, ankle. Oklahoma City won 119-102.',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.8,
        rpg: 7.0,
        apg: 6.9,
        latest: 'Fri: 30 PTS, 4 REB, 9 AST in a 131-85 win vs Miami. Boston hosts Cleveland tonight, 8:00 PM ET.',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.9,
        rpg: 12.7,
        apg: 2.9,
        latest: 'Did not play Sunday vs Atlanta, sprained ankle. San Antonio won 132-96.',
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 18.1,
        rpg: 6.6,
        apg: 6.5,
        latest: 'Did not play Sunday at the Clippers, lower back sciatica. Philadelphia won 119-117.',
      },
      {
        name: 'Nikola Jokic',
        team: 'DEN',
        ppg: 23.3,
        rpg: 10.0,
        apg: 9.2,
        latest: 'Sun: 24 PTS, 7 REB, 12 AST in a 125-102 win vs Indiana. Denver hosts Minnesota tonight, 10:30 PM ET.',
      },
      {
        name: 'Jalen Brunson',
        team: 'NY',
        ppg: 25.7,
        rpg: 3.0,
        apg: 6.1,
        latest: 'Sun: 27 PTS, 3 REB, 7 AST in a 115-106 win vs Brooklyn.',
      },
    ] satisfies StarWatchRow[],
    injuries: [
      {
        player: 'Stephen Curry (GS)',
        status: 'OUT',
        detail: 'Hyperextended right knee Sunday vs Minnesota; out Monday at Phoenix, set for an MRI',
      },
      {
        player: 'LeBron James (PHI)',
        status: 'OUT',
        detail: 'Lower back sciatica; ruled out for Sunday at the Clippers',
      },
      {
        player: 'Luka Doncic (LAL)',
        status: 'OUT',
        detail: 'Bruised quadriceps and illness; out Sunday vs Memphis',
      },
      {
        player: 'Shai Gilgeous-Alexander (OKC)',
        status: 'QUESTIONABLE',
        detail: 'Ankle sprain; day-to-day after being ruled out Sunday at Houston',
      },
      {
        player: 'Victor Wembanyama (SA)',
        status: 'OUT',
        detail: 'Ankle sprain; ruled out Sunday vs Atlanta, status evaluated daily',
      },
      {
        player: 'Anthony Edwards (MIN)',
        status: 'OUT',
        detail: 'Knee; aiming for a mid-to-late January return',
      },
      {
        player: 'Kyrie Irving (DAL)',
        status: 'OUT',
        detail: 'Knee; ruled out for Saturday vs Phoenix',
      },
      {
        player: 'Damian Lillard (POR)',
        status: 'OUT',
        detail: 'Calf; awaiting clearance from the NBA fitness-to-play panel',
      },
      {
        player: 'Scottie Barnes (TOR)',
        status: 'OUT',
        detail: 'Knee; ruled out for Monday vs New Orleans',
      },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '7:30 PM', matchup: 'Pelicans at Raptors · League Pass' },
      { time: '8:00 PM', matchup: 'Cavaliers at Celtics · NBC' },
      { time: '9:00 PM', matchup: 'Warriors at Suns · League Pass' },
      { time: '10:30 PM', matchup: 'Timberwolves at Nuggets · NBC' },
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
    byes: 'No college football games Sunday. Today: Military Bowl, Army vs Virginia Tech, 2:00 PM ET on ESPN; Holiday Bowl, Duke vs Arizona, 5:00 PM ET on CW.',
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
        date: 'Sun, Dec 27',
        matchup: 'Patriots at Jets',
        final: 'NYJ 34, NE 0',
        note: 'Cade Klubnik threw 2 TD passes after Geno Smith injured his left knee',
      },
      {
        date: 'Sun, Dec 27',
        matchup: '49ers at Chiefs',
        final: 'KC 20, SF 9',
        note: 'Patrick Mahomes threw 2 TD passes as Kansas City shut down San Francisco',
      },
      {
        date: 'Sun, Dec 27',
        matchup: 'Jaguars at Cowboys',
        final: 'JAX 30, DAL 24',
        note: 'Trevor Lawrence threw 2 TDs in his return from concussion protocol',
      },
      {
        date: 'Sun, Dec 27',
        matchup: 'Panthers at Steelers',
        final: 'CAR 16, PIT 6',
        note: 'Carolina intercepted Will Howard and Drew Allar five times',
      },
      {
        date: 'Sun, Dec 27',
        matchup: 'Buccaneers at Falcons',
        final: 'TB 26, ATL 9',
        note: 'Baker Mayfield completed his first 14 passes',
      },
      {
        date: 'Sun, Dec 27',
        matchup: 'Browns at Ravens',
        final: 'BAL 23, CLE 20 (OT)',
        note: 'Tyler Loop kicked a 44-yard field goal with 6 seconds left in overtime',
      },
      {
        date: 'Sun, Dec 27',
        matchup: 'Cardinals at Saints',
        final: 'NO 41, ARI 16',
        note: 'Spencer Rattler threw for 293 yards and 3 TDs',
      },
      {
        date: 'Sun, Dec 27',
        matchup: 'Chargers at Dolphins',
        final: 'LAC 22, MIA 20',
        note: 'Derwin James deflected a pass that became a late interception',
      },
      {
        date: 'Sun, Dec 27',
        matchup: 'Titans at Raiders',
        final: 'LV 16, TEN 10',
        note: 'Fernando Mendoza threw for 241 yards',
      },
    ] satisfies NflGame[],
    notes: [
      {
        text: 'Jets shut out the Patriots 34-0. Cade Klubnik threw two touchdown passes after Geno Smith injured his left knee early.',
        links: [
          {
            label: 'Patriots-Jets recap',
            href: 'https://www.espn.com/nfl/recap?gameId=401873151',
          },
        ],
      },
      {
        text: 'Chiefs beat the 49ers 20-9. Patrick Mahomes threw two touchdown passes, and Kansas City slowed the highest-scoring offense in the NFL.',
        links: [
          {
            label: '49ers-Chiefs recap',
            href: 'https://www.espn.com/nfl/recap?gameId=401873153',
          },
        ],
      },
      {
        text: 'Jaguars held on to beat Dallas 30-24. Trevor Lawrence threw two touchdowns in his return from concussion protocol. Jacksonville is 11-4.',
        links: [
          {
            label: 'Jaguars-Cowboys recap',
            href: 'https://www.espn.com/nfl/recap?gameId=401873154',
          },
        ],
      },
      {
        text: 'AFC seeds: Bills 13-2, Broncos 11-4, Jaguars 11-4. NFC seeds: 49ers 13-2, Bears 12-3, Giants 8-5-1. Division titles clinched: Bills, Jaguars, 49ers and Panthers.',
      },
      {
        text: "Monday night: Giants at Lions, 8:15 PM ET on ESPN/ABC. Amon-Ra St. Brown (ribs) is questionable. Giants WR Darnell Mooney (knee) is out.",
      },
    ] satisfies NewsItem[],
    today: [
      { time: '8:15 PM', detail: 'Giants at Lions · ESPN / ABC' },
    ],
    topSeeds: {
      afc: [
        { team: 'Bills', record: '13-2' },
        { team: 'Broncos', record: '11-4' },
        { team: 'Jaguars', record: '11-4' },
      ],
      nfc: [
        { team: '49ers', record: '13-2' },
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
        "Carolina scored five goals in the third period and beat Pittsburgh 8-2. Logan Stankoven and Jordan Martinook scored 20 seconds apart in that burst. Nikolaj Ehlers, Andrei Svechnikov, Eric Robinson, Seth Jarvis, Shayne Gostisbehere and Jackson Blake also scored. Taylor Hall's first of two third-period assists gave him 500 career assists. Pyotr Kochetkov stopped 15 shots. The Hurricanes outshot Pittsburgh 30-17. Carolina did not play Sunday.",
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
    standing: '1st in the East with 59 points. Edmonton leads the NHL with 60 after an overtime win Sunday.',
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
      "ESPN's NHL injury report Monday morning does not list the Carolina Hurricanes",
    ],
    nextGame: 'Tonight vs Tampa Bay, 7:00 PM ET',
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
