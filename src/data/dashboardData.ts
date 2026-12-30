/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Wednesday, December 30, 2026 morning briefing (ESPN).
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
    dateLabel: 'Wednesday, December 30, 2026',
    dateShort: 'Wed, Dec 30, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — rough night in Dallas. Cooper Flagg dropped a 39-point triple-double and the Mavs beat the Heat 115-99, so Miami is 20-13, still 3rd in the East, and riding a four-game skid. Giannis had 12 points, 9 rebounds and 4 assists. The Canes flipped it: 7-4 at Pittsburgh, now 30-6-3 and still the NHL points leader. Next up for the Heat is Thursday at Oklahoma City, 8:00 PM ET. Let's get it.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Wednesday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Wed, Dec 30',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '20-13',
      hint: '3rd in East · Lost 115-99 at Dallas · Next: Thu 8:00 PM ET at Thunder',
    },
    {
      label: 'Giannis',
      value: '12 PTS / 9 REB / 4 AST',
      hint: 'Tuesday at Dallas · Next: Thursday at Oklahoma City',
    },
    {
      label: 'Canes',
      value: '30-6-3',
      hint: 'Won 7-4 at Pittsburgh · Next: Thu 2:00 PM ET at Red Wings',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '11:30 AM',
      sport: 'CFB',
      title: 'Gator Bowl: Louisville vs Auburn',
      detail: 'ESPN',
    },
    {
      time: '3:00 PM',
      sport: 'CFB',
      title: 'Music City Bowl: Penn State vs Kentucky',
      detail: 'ESPN',
    },
    {
      time: '7:00 PM',
      sport: 'NBA',
      title: 'Pelicans at Pistons',
      detail: 'League Pass',
    },
    {
      time: '7:30 PM',
      sport: 'CFB',
      title: 'CFP Quarterfinal: Miami vs Utah',
      detail: 'TNT · Fiesta Bowl',
      featured: true,
    },
    {
      time: '7:30 PM',
      sport: 'NBA',
      title: 'Wizards at Raptors',
      detail: 'NBA TV',
    },
    {
      time: '8:00 PM',
      sport: 'NBA',
      title: 'Celtics at Bulls',
      detail: 'League Pass',
    },
    {
      time: '9:00 PM',
      sport: 'NBA',
      title: '76ers at Suns',
      detail: 'League Pass',
    },
    {
      time: '9:00 PM',
      sport: 'NBA',
      title: 'Knicks at Jazz',
      detail: 'League Pass',
    },
    {
      time: '10:00 PM',
      sport: 'NBA',
      title: 'Rockets at Warriors',
      detail: 'NBA TV',
    },
  ] satisfies WatchItem[],

  heat: {
    record: '20-13',
    eastRank: '3rd in the East',
    gb: '4.5 GB of Boston',
    last10: '5-5',
    streak: 'L4',
    home: '13-5',
    road: '7-8',
    homeWinStreak: 0,
    ppg: 117.0,
    ppgRank: '2nd in NBA',
    oppPpg: 117.5,
    vsEast: '13-7',
    lastGame: {
      headline: 'Mavericks 115, Heat 99',
      when: 'Tuesday, Dec 29 at Dallas',
      recap:
        "Cooper Flagg scored 39 points in his second career triple-double, with 11 rebounds and 10 assists, and Dallas beat Miami 115-99. Santi Aldama scored 24. Bam Adebayo and Myron Gardner scored 17 apiece for the Heat. Giannis Antetokounmpo had 12 points on 4-of-15 shooting, with 9 rebounds and 4 assists. Klay Thompson scored all 13 of his points in the third quarter in his first visit to Dallas since joining Miami. Dallas led by as many as 28 and hung on after Miami cut it to 100-97. Flagg hurt his right arm late; coach Dusty May said it was a right biceps issue and X-rays were negative. Miami shot 34-of-74 and 17-of-37 from three, and committed 21 turnovers. The Heat have lost four straight, their longest skid since starting the season 0-4.",
      voice:
        "Dallas had the answers. Flagg went for 39, 11 and 10, and the Mavs won 115-99. Bam and Myron Gardner each had 17, but Giannis shot 4-of-15 for 12 points. Heat are 20-13, still 3rd in the East, and have lost four straight. Next game is Thursday at Oklahoma City, 8:00 PM ET.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nba/recap?gameId=401910214',
        },
        {
          label: 'Box score',
          href: 'https://www.espn.com/nba/boxscore/_/gameId/401910214',
        },
        {
          label: 'Heat-Mavericks highlights',
          href: 'https://www.espn.com/video/clip/_/id/50916601/game-highlights',
        },
        {
          label: 'Flagg arm update',
          href: 'https://www.espn.com/nba/story/_/id/50916901/cooper-flagg-hurts-arm-caps-39-point-triple-double-mavs-win',
        },
      ] satisfies LinkRef[],
    },
    recentGames: [
      {
        date: 'Tue, Dec 29',
        opponent: 'at Mavericks',
        result: 'L',
        score: '99-115',
        note: 'Adebayo 17; Gardner 17; Thompson 13; Giannis 12 PTS, 9 REB, 4 AST; Flagg 39 PTS, 11 REB, 10 AST',
      },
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
    ] satisfies HeatGame[],
    players: [
      {
        name: 'Giannis Antetokounmpo',
        gp: 31,
        ppg: 26.7,
        rpg: 12.2,
        apg: 5.1,
        fgPct: 58.8,
        featured: true,
      },
      { name: 'Bam Adebayo', gp: 33, ppg: 19.4, rpg: 8.5, apg: 3.5, fgPct: 51.5 },
      { name: 'Davion Mitchell', gp: 32, ppg: 14.7, rpg: 2.6, apg: 8.6, fgPct: 49.3 },
      { name: 'Klay Thompson', gp: 32, ppg: 13.9, rpg: 1.9, apg: 2.0, fgPct: 41.3 },
      { name: 'Pelle Larsson', gp: 29, ppg: 10.9, rpg: 3.2, apg: 2.9, fgPct: 50.5 },
      { name: 'Andrew Wiggins', gp: 31, ppg: 8.0, rpg: 2.5, apg: 1.4, fgPct: 41.0 },
      { name: 'Ryan Conwell', gp: 31, ppg: 7.9, rpg: 1.7, apg: 1.5, fgPct: 38.4 },
      { name: 'Bobby Portis', gp: 33, ppg: 7.1, rpg: 5.1, apg: 1.1, fgPct: 37.4 },
    ] satisfies PlayerAverage[],
    injuries: [],
    injuryNote:
      "ESPN's NBA injury report Wednesday morning does not list any Miami Heat players. Miami is not among the teams on that report.",
    upcoming: [
      {
        date: 'Thu, Dec 31',
        time: '8:00 PM',
        opponent: 'at Oklahoma City Thunder (19-14)',
        tv: 'League Pass',
        featured: true,
      },
      {
        date: 'Sat, Jan 2',
        time: '7:00 PM',
        opponent: 'at New Orleans Pelicans (8-26)',
        tv: 'GCSEN',
      },
      {
        date: 'Tue, Jan 5',
        time: '7:30 PM',
        opponent: 'vs Memphis Grizzlies (22-13)',
        tv: 'DAZN MEM',
      },
      {
        date: 'Thu, Jan 7',
        time: '7:30 PM',
        opponent: 'at Brooklyn Nets (12-21)',
        tv: 'DAZN (YES)',
      },
      {
        date: 'Fri, Jan 8',
        time: '7:00 PM',
        opponent: 'at Philadelphia 76ers (22-11)',
        tv: 'ESPN',
      },
      {
        date: 'Sun, Jan 10',
        time: '6:00 PM',
        opponent: 'vs New Orleans Pelicans (8-26)',
        tv: 'GCSEN',
      },
    ] satisfies UpcomingGame[],
    news: [
      {
        text: 'Cooper Flagg scored 39 points with 11 rebounds and 10 assists as Dallas beat Miami 115-99 and won its fifth straight. Flagg hurt his right arm late. Dallas coach Dusty May said it was a right biceps issue and that X-rays were negative.',
        links: [
          {
            label: 'Heat-Mavericks recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910214',
          },
          {
            label: 'Flagg arm update',
            href: 'https://www.espn.com/nba/story/_/id/50916901/cooper-flagg-hurts-arm-caps-39-point-triple-double-mavs-win',
          },
        ],
      },
      {
        text: 'Miami has lost four straight, its longest skid since starting the season 0-4. The Heat are 20-13 and still 3rd in the East, 4.5 games behind Boston (24-8).',
      },
      {
        text: 'Klay Thompson scored all 13 of his points in the third quarter in his first visit to Dallas since taking a buyout last offseason and joining the Heat.',
      },
      {
        text: 'Myron Gardner matched Bam Adebayo with 17 points and went 5-of-9 from three. Davion Mitchell had 11 points and 9 assists.',
      },
      {
        text: 'Next up: Miami visits Oklahoma City on Thursday at 8:00 PM ET. The Thunder are 19-14 and have won four straight, including a 116-104 win over Milwaukee in which Shai Gilgeous-Alexander scored 40.',
      },
      {
        text: 'The Heat are scoring 117.0 points per game, 2nd in the NBA behind Houston (117.6). Opponents are scoring 117.5 per game against Miami.',
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 3rd in the East at 20-13, 4.5 games behind the 24-8 Celtics. Philadelphia is 22-11 and holds 2nd, 2.5 games back of Boston. Last 10: 5-5. Streak: L4. Boston has won 12 straight. Miami plays at Oklahoma City on Thursday at 8:00 PM ET.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Thursday at Oklahoma City, 8:00 PM ET',
    averages: {
      ppg: 26.7,
      ppgRank: 'through 31 games',
      rpg: 12.2,
      rpgRank: 'through 31 games',
      apg: 5.1,
      fgPct: 58.8,
      tpPct: 31.3,
      ftPct: 60.4,
      spg: 1.0,
      bpg: 1.3,
      doubleDoubles: 21,
      tripleDoubles: 3,
      games: 31,
    },
    lastFive: [
      {
        date: 'Tue, Dec 29',
        opp: 'at DAL',
        result: 'L',
        pts: 12,
        reb: 9,
        ast: 4,
        fg: '4-15',
      },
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
    ] satisfies GiannisGame[],
    notes: [
      {
        text: 'Last game, Tuesday at Dallas: 12 points, 9 rebounds, 4 assists, 4-of-15 shooting, 0-of-2 from three, 4-of-10 from the line, 2 steals, 5 turnovers, 34 minutes.',
        links: [
          {
            label: 'Heat-Mavericks recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910214',
          },
          {
            label: 'Box score',
            href: 'https://www.espn.com/nba/boxscore/_/gameId/401910214',
          },
        ],
      },
      {
        text: 'Over his last five games he is averaging 22.4 points, 8.8 rebounds and 3.4 assists. The Heat went 1-4 in that stretch.',
      },
      {
        text: 'He still has 11 games with 30 or more points this season, plus 21 double-doubles and 3 triple-doubles.',
      },
      {
        text: 'Season line through 31 games: 26.7 PPG, 12.2 RPG, 5.1 APG, 58.8% from the field.',
      },
      {
        text: 'Next game: Thursday at Oklahoma City, 8:00 PM ET.',
      },
    ] satisfies NewsItem[],
  },

  nba: {
    east: [
      { rank: 1, team: 'Celtics', record: '24-8', gb: '-', streak: 'W12', last10: '10-0' },
      { rank: 2, team: '76ers', record: '22-11', gb: '2.5', streak: 'W3', last10: '4-6' },
      {
        rank: 3,
        team: 'Heat',
        record: '20-13',
        gb: '4.5',
        streak: 'L4',
        last10: '5-5',
        heat: true,
      },
      { rank: 4, team: 'Hawks', record: '19-13', gb: '5', streak: 'W1', last10: '5-5' },
      { rank: 5, team: 'Pistons', record: '19-13', gb: '5', streak: 'W2', last10: '5-5' },
      { rank: 6, team: 'Magic', record: '17-15', gb: '7', streak: 'L1', last10: '6-4' },
      { rank: 7, team: 'Knicks', record: '16-16', gb: '8', streak: 'W1', last10: '4-6' },
      { rank: 8, team: 'Cavaliers', record: '15-18', gb: '9.5', streak: 'L1', last10: '5-5' },
      { rank: 9, team: 'Pacers', record: '15-18', gb: '9.5', streak: 'W1', last10: '6-4' },
      { rank: 10, team: 'Hornets', record: '14-18', gb: '10', streak: 'W5', last10: '9-1' },
      { rank: 11, team: 'Raptors', record: '13-19', gb: '11', streak: 'W1', last10: '4-6' },
      { rank: 12, team: 'Bulls', record: '13-19', gb: '11', streak: 'L2', last10: '5-5' },
      { rank: 13, team: 'Nets', record: '12-21', gb: '12.5', streak: 'L2', last10: '4-6' },
      { rank: 14, team: 'Wizards', record: '12-21', gb: '12.5', streak: 'L1', last10: '4-6' },
      {
        rank: 15,
        team: 'Bucks',
        record: '5-29',
        gb: '20',
        streak: 'L11',
        last10: '0-10',
        bucks: true,
      },
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: 'Spurs', record: '29-6', gb: '-', streak: 'W6', last10: '9-1' },
      { rank: 2, team: 'Lakers', record: '25-8', gb: '3', streak: 'W2', last10: '7-3' },
      { rank: 3, team: 'Rockets', record: '22-10', gb: '5.5', streak: 'L2', last10: '5-5' },
      { rank: 4, team: 'Timberwolves', record: '22-12', gb: '6.5', streak: 'W1', last10: '4-6' },
      { rank: 5, team: 'Mavericks', record: '20-11', gb: '7', streak: 'W5', last10: '8-2' },
      { rank: 6, team: 'Grizzlies', record: '22-13', gb: '7', streak: 'L2', last10: '6-4' },
      { rank: 7, team: 'Nuggets', record: '18-13', gb: '9', streak: 'L1', last10: '6-4' },
      { rank: 8, team: 'Thunder', record: '19-14', gb: '9', streak: 'W4', last10: '8-2' },
      { rank: 9, team: 'Trail Blazers', record: '18-15', gb: '10', streak: 'W1', last10: '3-7' },
      { rank: 10, team: 'Suns', record: '16-16', gb: '11.5', streak: 'W1', last10: '6-4' },
      { rank: 11, team: 'Warriors', record: '16-17', gb: '12', streak: 'L1', last10: '3-7' },
      { rank: 12, team: 'Jazz', record: '9-24', gb: '19', streak: 'W1', last10: '4-6' },
      { rank: 13, team: 'Pelicans', record: '8-26', gb: '20.5', streak: 'L8', last10: '1-9' },
      { rank: 14, team: 'Clippers', record: '6-26', gb: '21.5', streak: 'L3', last10: '1-9' },
      { rank: 15, team: 'Kings', record: '4-27', gb: '23', streak: 'L5', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      { matchup: 'Heat at Mavericks', final: 'DAL 115, MIA 99', star: 'Cooper Flagg 39 PTS, 11 REB, 10 AST; Adebayo 17; Gardner 17; Giannis 12 PTS, 9 REB, 4 AST' },
      { matchup: 'Rockets at Lakers', final: 'LAL 131, HOU 113', star: 'Luka Doncic 40 PTS, 10 AST' },
      { matchup: 'Bucks at Thunder', final: 'OKC 116, MIL 104', star: 'Shai Gilgeous-Alexander 40 PTS, 9 AST' },
      { matchup: '76ers at Kings', final: 'PHI 128, SAC 85', star: 'LeBron James 16 PTS, 10 REB, 11 AST; Dominick Barlow 22 PTS' },
      { matchup: 'Spurs at Grizzlies', final: 'SA 123, MEM 104', star: 'Victor Wembanyama 25 PTS, 9 REB, 7 BLK' },
      { matchup: 'Nets at Trail Blazers', final: 'POR 132, BKN 118', star: 'Deni Avdija 34 PTS, 9 REB, 7 AST; Damian Lillard 24 PTS' },
      { matchup: 'Bulls at Hawks', final: 'ATL 112, CHI 111', star: 'Nickeil Alexander-Walker 28 PTS' },
      { matchup: 'Clippers at Pacers', final: 'IND 120, LAC 118', star: 'Pascal Siakam 26 PTS; Kelly Oubre Jr. hit the winning 3' },
      { matchup: 'Magic at Hornets', final: 'CHA 102, ORL 79', star: 'Naz Reid 20 PTS, 10 REB' },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Cooper Flagg scored 39 points in his second career triple-double as Dallas beat Miami 115-99. Bam Adebayo and Myron Gardner scored 17 apiece for the Heat.',
        links: [
          {
            label: 'Heat-Mavericks highlights',
            href: 'https://www.espn.com/video/clip/_/id/50916601/game-highlights',
          },
          {
            label: 'Heat-Mavericks recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910214',
          },
        ],
      },
      {
        text: 'Luka Doncic had 40 points and 10 assists in his return from a two-game injury absence, and the Lakers beat Houston 131-113.',
        links: [
          {
            label: 'Rockets-Lakers highlights',
            href: 'https://www.espn.com/video/clip/_/id/50917800/game-highlights',
          },
          {
            label: 'Rockets-Lakers recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910219',
          },
        ],
      },
      {
        text: 'Shai Gilgeous-Alexander scored 40 in his return from a sprained ankle as Oklahoma City beat Milwaukee 116-104.',
        links: [
          {
            label: 'Bucks-Thunder recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910216',
          },
        ],
      },
      {
        text: 'LeBron James had 16 points, 10 rebounds and 11 assists, a triple-double on the night before his 42nd birthday, as Philadelphia rolled past Sacramento 128-85.',
        links: [
          {
            label: 'LeBron triple-double',
            href: 'https://www.espn.com/video/clip/_/id/50917330/lebron-notches-triple-double-on-eve-of-42nd-birthday',
          },
          {
            label: '76ers-Kings recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910218',
          },
        ],
      },
      {
        text: 'Victor Wembanyama had 25 points, 9 rebounds and 7 blocks in his return from an ankle injury, and San Antonio won its sixth straight, 123-104 at Memphis.',
        links: [
          {
            label: 'Spurs-Grizzlies recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910215',
          },
        ],
      },
      {
        text: 'Kelly Oubre Jr. hit the winning 3 as Indiana erased a 23-point deficit and beat the Clippers 120-118. Nickeil Alexander-Walker scored 28 as Atlanta held off Chicago 112-111.',
        links: [
          {
            label: 'Bulls-Hawks highlights',
            href: 'https://www.espn.com/video/clip/_/id/50915826/game-highlights',
          },
          {
            label: 'Clippers-Pacers recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910213',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 40, unit: 'PTS', note: 'Plus 9 AST in a 116-104 win vs Milwaukee' },
      { name: 'Luka Doncic', team: 'LAL', value: 40, unit: 'PTS', note: 'Plus 10 AST in a 131-113 win vs Houston' },
      { name: 'Cooper Flagg', team: 'DAL', value: 39, unit: 'PTS', note: 'Triple-double with 11 REB and 10 AST in a 115-99 win vs Miami' },
      { name: 'Deni Avdija', team: 'POR', value: 34, unit: 'PTS', note: 'Plus 9 REB and 7 AST in a 132-118 win vs Brooklyn' },
      { name: 'Nickeil Alexander-Walker', team: 'ATL', value: 28, unit: 'PTS', note: 'In a 112-111 win vs Chicago' },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: 'Luka Doncic', team: 'LAL', value: 36.2, unit: 'PPG', note: '40 PTS, 10 AST Tuesday vs Houston' },
      { name: 'Victor Wembanyama', team: 'SA', value: 31.7, unit: 'PPG', note: '25 PTS, 9 REB, 7 BLK Tuesday at Memphis' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 31.0, unit: 'PPG', note: '40 PTS, 9 AST Tuesday vs Milwaukee' },
      { name: 'Stephen Curry', team: 'GS', value: 28.4, unit: 'PPG', note: 'Ruled out Wednesday vs Houston, knee' },
      { name: 'Cooper Flagg', team: 'DAL', value: 28.0, unit: 'PPG', note: '39 PTS, 11 REB, 10 AST Tuesday vs Miami' },
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 26.7,
        rpg: 12.2,
        apg: 5.1,
        latest: 'Tue: 12 PTS, 9 REB, 4 AST in a 115-99 loss at Dallas. Next: Thursday at Oklahoma City, 8:00 PM ET.',
        featured: true,
      },
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.2,
        rpg: 6.3,
        apg: 7.9,
        latest: 'Tue: 40 PTS, 3 REB, 10 AST in a 131-113 win vs Houston, his return from injury.',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.4,
        rpg: 4.1,
        apg: 3.9,
        latest: 'Ruled out Wednesday vs Houston with a knee bruise. Last played Sunday: 23 PTS, 8 REB, 4 AST vs Minnesota.',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 31.0,
        rpg: 4.1,
        apg: 5.3,
        latest: 'Tue: 40 PTS, 2 REB, 9 AST in a 116-104 win vs Milwaukee, his return from a sprained ankle.',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.1,
        rpg: 7.3,
        apg: 6.9,
        latest: 'Mon: 22 PTS, 4 REB, 7 AST in a 134-120 win vs Cleveland. Boston has won 12 straight and plays at Chicago tonight.',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.7,
        rpg: 12.6,
        apg: 2.8,
        latest: 'Tue: 25 PTS, 9 REB, 4 AST, 7 BLK in a 123-104 win at Memphis, his return from an ankle injury.',
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 18.0,
        rpg: 6.8,
        apg: 6.7,
        latest: 'Tue: 16 PTS, 10 REB, 11 AST in a 128-85 win at Sacramento, a triple-double on the eve of his 42nd birthday.',
      },
      {
        name: 'Nikola Jokic',
        team: 'DEN',
        ppg: 23.5,
        rpg: 9.9,
        apg: 8.9,
        latest: 'Mon: 32 PTS, 7 REB, 2 AST in a 113-101 loss vs Minnesota.',
      },
      {
        name: 'Jalen Brunson',
        team: 'NY',
        ppg: 25.7,
        rpg: 3.0,
        apg: 6.1,
        latest: 'Sun: 27 PTS, 3 REB, 7 AST in a 115-106 win vs Brooklyn. Knicks play at Utah tonight.',
      },
    ] satisfies StarWatchRow[],
    injuries: [
      {
        player: 'Stephen Curry (GS)',
        status: 'OUT',
        detail: 'Knee bruise; ruled out for Wednesday vs Houston',
      },
      {
        player: 'Anthony Davis (GS)',
        status: 'OUT',
        detail: 'Trade pending; will not play Wednesday vs Houston',
      },
      {
        player: 'Anthony Edwards (MIN)',
        status: 'OUT',
        detail: 'Knee surgery; aiming for a mid-to-late January return',
      },
      {
        player: 'Scottie Barnes (TOR)',
        status: 'OUT',
        detail: 'Right knee strain; resumed on-court work and will be re-evaluated in one week',
      },
      {
        player: 'Kyrie Irving (DAL)',
        status: 'OUT',
        detail: 'Left knee injury management; was out Tuesday vs Miami',
      },
      {
        player: 'Jaylen Brown (PHI)',
        status: 'QUESTIONABLE',
        detail: 'Left hamstring; day-to-day after sitting out Tuesday at Sacramento',
      },
      {
        player: 'Devin Carter (BOS)',
        status: 'QUESTIONABLE',
        detail: 'Right wrist sprain; questionable for Wednesday at Chicago',
      },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '7:00 PM', matchup: 'Pelicans at Pistons · League Pass' },
      { time: '7:30 PM', matchup: 'Wizards at Raptors · NBA TV' },
      { time: '8:00 PM', matchup: 'Celtics at Bulls · League Pass' },
      { time: '9:00 PM', matchup: '76ers at Suns · League Pass' },
      { time: '9:00 PM', matchup: 'Knicks at Jazz · League Pass' },
      { time: '10:00 PM', matchup: 'Rockets at Warriors · NBA TV' },
    ],
  },

  cfb: {
    games: [
      {
        round: 'Alamo Bowl (Tue)',
        final: 'Oregon 38, Houston 16',
        story: 'Dylan Raiola threw for 292 yards and a TD; Oregon finished 9-4',
      },
      {
        round: 'Pop-Tarts Bowl (Tue)',
        final: 'Oklahoma State 44, Clemson 21',
        story: 'Caleb Hawkins ran for 137 yards and 2 TDs and caught another',
      },
      {
        round: 'Birmingham Bowl (Tue)',
        final: 'South Carolina 35, East Carolina 27',
        story: 'LaNorris Sellers passed for 258 yards and a TD and ran for 85 yards and a score',
      },
      {
        round: 'Military Bowl (Mon)',
        final: 'Army 34, Virginia Tech 18',
        story: 'Army ran for 341 yards; Bryson Luter had 127 yards and 2 TDs',
      },
      {
        round: 'Holiday Bowl (Mon)',
        final: 'Arizona 24, Duke 14',
        story: 'Noah Fifita threw for 297 yards and a TD in his final game',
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
    byes: 'Tuesday: Oregon beat Houston 38-16 in the Alamo Bowl, Oklahoma State beat Clemson 44-21 in the Pop-Tarts Bowl, and South Carolina beat East Carolina 35-27 in the Birmingham Bowl. Today: Gator Bowl, Louisville vs Auburn, 11:30 AM ET on ESPN; Music City Bowl, Penn State vs Kentucky, 3:00 PM ET on ESPN; CFP quarterfinal, Miami vs Utah, 7:30 PM ET on TNT.',
    links: [
      {
        label: 'Oregon-Houston highlights',
        href: 'https://www.espn.com/video/clip/_/id/50917589/full-highlights',
      },
      {
        label: 'Oklahoma State-Clemson highlights',
        href: 'https://www.espn.com/video/clip/_/id/50915616/full-highlights',
      },
      {
        label: 'South Carolina-East Carolina recap',
        href: 'https://www.espn.com/college-football/recap?gameId=401874424',
      },
    ] satisfies LinkRef[],
  },

  nfl: {
    weekLabel: 'Week 16',
    games: [
      {
        date: 'Mon, Dec 28',
        matchup: 'Giants at Lions',
        final: 'DET 17, NYG 10',
        note: 'Jahmyr Gibbs ran for 94 yards and 2 TDs',
      },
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
        text: 'No NFL games Tuesday. Week 16 ended with Detroit beating the Giants 17-10 on Monday night. Jahmyr Gibbs ran for 94 yards and two touchdowns. Detroit is 12-3 and has won four straight.',
        links: [
          {
            label: 'Giants-Lions highlights',
            href: 'https://www.espn.com/video/clip/_/id/50906673/lions-fend-giants-wild-win-mnf',
          },
          {
            label: 'Giants-Lions recap',
            href: 'https://www.espn.com/nfl/recap?gameId=401873155',
          },
        ],
      },
      {
        text: 'Giants coach John Harbaugh said Tuesday that J.J. McCarthy fractured his right thumb Monday, and that Jameis Winston will start Sunday against Dallas. McCarthy is expected to avoid surgery.',
      },
      {
        text: 'Lions safety Brian Branch is listed as questionable with a head and back injury after leaving Monday\'s game. Jahmyr Gibbs is listed as questionable with a hip contusion.',
      },
      {
        text: 'AFC seeds: Bills 13-2, Broncos 11-4, Jaguars 11-4, Bengals 10-5, Chiefs 10-5. NFC seeds: 49ers 13-2, Bears 12-3, Panthers 9-6, Giants 8-6-1, Lions 12-3.',
      },
      {
        text: 'No NFL games today. Week 17 starts Thursday, Dec. 31, when Baltimore visits Cincinnati at 8:15 PM ET.',
      },
    ] satisfies NewsItem[],
    today: [
      { time: 'Off', detail: 'No NFL games today. Week 17 opens Thursday, Dec. 31: Ravens at Bengals, 8:15 PM ET' },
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
        { team: 'Panthers', record: '9-6' },
      ],
    },
  },

  canes: {
    lastGame: {
      headline: 'Hurricanes 7, Penguins 4',
      when: 'Tuesday, Dec 29 at Pittsburgh',
      recap:
        "Seth Jarvis scored twice, and Taylor Hall's third-period goal put Carolina ahead to stay in a 7-4 win at Pittsburgh. K'Andre Miller, William Carrier, Alexander Nikishin and Andrei Svechnikov also scored. Sebastian Aho, Sean Walker and Nikolaj Ehlers had two assists each. Brandon Bussi stopped 17 shots. Sidney Crosby scored twice for Pittsburgh. Carolina scored four times in the first period and has won three straight.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nhl/recap?gameId=401893023',
        },
        {
          label: 'Taylor Hall goal',
          href: 'https://www.espn.com/video/clip/_/id/50915679/taylor-hall-tallies-goal-vs-penguins',
        },
        {
          label: 'Seth Jarvis goal',
          href: 'https://www.espn.com/video/clip/_/id/50915817/seth-jarvis-lights-lamp-for-hurricanes',
        },
      ] satisfies LinkRef[],
    },
    record: '30-6-3',
    points: 63,
    standing: '1st in the East with 63 points, and the NHL points leader. Edmonton is next with 60.',
    last10: '8-2-0',
    recent: [
      'W 7-4 at Pittsburgh (Dec 29)',
      'W 6-2 vs Tampa Bay (Dec 28)',
      'W 8-2 vs Pittsburgh (Dec 26)',
    ],
    leader: {
      name: 'Sebastian Aho',
      line: '20 goals this season; two assists Tuesday at Pittsburgh',
    },
    injuries: [
      "ESPN's NHL injury report Wednesday morning does not list the Carolina Hurricanes",
    ],
    nextGame: 'Thursday at Detroit, 2:00 PM ET',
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
