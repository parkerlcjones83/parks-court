/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Tuesday, December 22, 2026 morning briefing (ESPN).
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
    dateLabel: 'Tuesday, December 22, 2026',
    dateShort: 'Tue, Dec 22, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — the Heat held off the Bulls 128-122, made it 13 straight at home, and moved up to 2nd in the East. Giannis and Bam each dropped 24, Pelle had 20 and 10, and Klay hit the 3,000th 3-pointer of his career. They run it back vs Chicago tomorrow at 7:30 PM ET. Let's go.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Tuesday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Tue, Dec 22',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '20-9',
      hint: '2nd in East · Wed 7:30 PM ET vs Bulls',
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
      time: '1:30 PM',
      sport: 'CFB',
      title: 'Puerto Rico Bowl',
      detail: 'Miami (OH) vs Delaware',
    },
    {
      time: '5:00 PM',
      sport: 'CFB',
      title: 'Cure Bowl',
      detail: 'Georgia Southern vs Toledo',
    },
    {
      time: '7:00 PM',
      sport: 'NBA',
      title: 'Raptors at Wizards',
      detail: 'Tuesday NBA slate',
    },
    {
      time: '8:00 PM',
      sport: 'NBA',
      title: 'Pistons at Thunder',
      detail: 'Tuesday NBA slate',
    },
    {
      time: '8:30 PM',
      sport: 'CFB',
      title: 'Independence Bowl',
      detail: 'Washington vs Arizona State',
    },
    {
      time: '10:30 PM',
      sport: 'NBA',
      title: 'Mavericks at Warriors',
      detail: 'Curry and Golden State host Dallas',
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
      when: 'Monday, Dec 21',
      recap:
        'Bam Adebayo and Giannis Antetokounmpo each scored 24 points, Klay Thompson made the 3,000th 3-pointer of his career late in the game, and Miami held off Chicago 128-122 for a 13th straight home win. Pelle Larsson had 20 points and 10 rebounds. Norman Powell scored 40 for the Bulls.',
      voice:
        "Heat survived a Bulls comeback and won 128-122. Giannis and Bam each had 24, Pelle went for 20 and 10, and Klay's milestone 3 tied it late. That's 13 straight at home and 2nd in the East.",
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
      { name: 'Klay Thompson', gp: 28, ppg: 14.2, rpg: 2.0, apg: 2.2, fgPct: 42.0 },
      { name: 'Pelle Larsson', gp: 25, ppg: 11.2, rpg: 3.4, apg: 3.0, fgPct: 50.0 },
      { name: 'Ryan Conwell', gp: 27, ppg: 8.3, rpg: 1.8, apg: 1.5, fgPct: 39.2 },
      { name: 'Andrew Wiggins', gp: 27, ppg: 8.3, rpg: 2.7, apg: 1.5, fgPct: 40.2 },
      { name: 'Bobby Portis', gp: 29, ppg: 7.3, rpg: 5.5, apg: 1.1, fgPct: 37.8 },
    ] satisfies PlayerAverage[],
    injuries: [],
    injuryNote: "ESPN's NBA injury report Tuesday morning lists no Miami Heat players. Andrew Wiggins played 18 minutes Monday.",
    upcoming: [
      {
        date: 'Wed, Dec 23',
        time: '7:30 PM',
        opponent: 'vs Chicago Bulls (12-17)',
        tv: 'League Pass',
        featured: true,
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
        opponent: 'at Dallas Mavericks (16-11)',
        tv: 'NBC',
      },
      {
        date: 'Thu, Dec 31',
        time: '8:00 PM',
        opponent: 'at Oklahoma City Thunder (15-13)',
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
        text: 'Miami held off Chicago 128-122 and stretched the home winning streak to 13 games.',
        links: [
          {
            label: 'Heat-Bulls recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910163',
          },
        ],
      },
      {
        text: 'Klay Thompson made the 3,000th 3-pointer of his career, tying the game late, and passed Ray Allen for third on the all-time list.',
        links: [
          {
            label: 'Klay reaches 3,000 threes',
            href: 'https://www.espn.com/nba/story/_/id/50854132/heat-klay-thompson-reaches-3000-career-3-pointers',
          },
        ],
      },
      {
        text: 'The Heat are now a game clear of Philadelphia for the No. 2 spot in the East, and they have won 20 of 25 since an 0-4 start.',
      },
      {
        text: 'Miami leads the NBA in scoring at 118.8 points per game.',
      },
      {
        text: 'The Bulls come back to Miami on Wednesday at 7:30 PM ET. Christmas Day is at Boston, 2:30 PM ET on ABC / ESPN.',
        links: [
          {
            label: 'Wednesday preview',
            href: 'https://www.espn.com/nba/preview?gameId=401910177',
          },
        ],
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 2nd in the East at 20-9, 1 game behind the 21-8 Celtics and a game ahead of the 19-10 76ers. Last 10: 8-2. Streak: W3. Boston has won 9 straight.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Wednesday vs Chicago, 7:30 PM ET',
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
        text: 'Monday vs Chicago: 24 points, 9 rebounds, 4 assists, 7-of-17 shooting, and 9-of-12 from the line. He also hit two free throws with 23.4 seconds left for a 124-120 lead.',
        links: [
          {
            label: 'Giannis slam vs Bulls',
            href: 'https://www.espn.com/video/clip/_/id/50853633/giannis-antetokounmpo-rocks-rim-slam',
          },
        ],
      },
      {
        text: 'He still has 11 games with 30 or more points this season, plus 20 double-doubles and 3 triple-doubles.',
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
        text: 'His former team, the Bucks, are 5-26, last in the East, and have lost 8 straight.',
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
      { rank: 5, team: 'Pistons', record: '16-12', gb: '4.5', streak: 'L1', last10: '4-6' },
      { rank: 6, team: 'Magic', record: '15-13', gb: '5.5', streak: 'W1', last10: '7-3' },
      { rank: 7, team: 'Knicks', record: '15-14', gb: '6', streak: 'L2', last10: '3-7' },
      { rank: 8, team: 'Cavaliers', record: '13-17', gb: '8.5', streak: 'W2', last10: '4-6' },
      { rank: 9, team: 'Raptors', record: '12-16', gb: '8.5', streak: 'W2', last10: '5-5' },
      { rank: 10, team: 'Bulls', record: '12-17', gb: '9', streak: 'L2', last10: '5-5' },
      { rank: 11, team: 'Pacers', record: '12-17', gb: '9', streak: 'L1', last10: '6-4' },
      { rank: 12, team: 'Nets', record: '11-18', gb: '10', streak: 'W2', last10: '6-4' },
      { rank: 13, team: 'Hornets', record: '10-18', gb: '10.5', streak: 'W1', last10: '6-4' },
      { rank: 14, team: 'Wizards', record: '10-19', gb: '11', streak: 'L1', last10: '3-7' },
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
      { rank: 6, team: 'Mavericks', record: '16-11', gb: '7', streak: 'W1', last10: '6-4' },
      { rank: 7, team: 'Trail Blazers', record: '17-12', gb: '7', streak: 'L1', last10: '4-6' },
      { rank: 8, team: 'Nuggets', record: '15-12', gb: '8', streak: 'W1', last10: '4-6' },
      { rank: 9, team: 'Thunder', record: '15-13', gb: '8.5', streak: 'W1', last10: '5-5' },
      { rank: 10, team: 'Warriors', record: '15-13', gb: '8.5', streak: 'W1', last10: '5-5' },
      { rank: 11, team: 'Suns', record: '15-14', gb: '9', streak: 'W5', last10: '6-4' },
      { rank: 12, team: 'Pelicans', record: '8-23', gb: '17', streak: 'L5', last10: '2-8' },
      { rank: 13, team: 'Jazz', record: '7-23', gb: '17.5', streak: 'L5', last10: '4-6' },
      { rank: 14, team: 'Clippers', record: '5-23', gb: '18.5', streak: 'L8', last10: '1-9' },
      { rank: 15, team: 'Kings', record: '4-24', gb: '19.5', streak: 'L2', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      {
        matchup: '76ers at Hornets',
        final: 'CHA 107, PHI 96',
        star: 'Jaylen Brown 25 PTS; LeBron James 21 PTS, 9 AST',
      },
      {
        matchup: 'Knicks at Cavaliers',
        final: 'CLE 107, NY 100',
        star: 'Sam Merrill 26 PTS; Karl-Anthony Towns 22 PTS, 19 REB',
      },
      {
        matchup: 'Kings at Magic',
        final: 'ORL 136, SAC 103',
        star: 'Desmond Bane 30 PTS',
      },
      {
        matchup: 'Trail Blazers at Nets',
        final: 'BKN 112, POR 95',
        star: 'Tyler Bilodeau 19 PTS',
      },
      {
        matchup: 'Bulls at Heat',
        final: 'MIA 128, CHI 122',
        star: 'Norman Powell 40 PTS; Giannis and Bam 24 PTS each',
      },
      {
        matchup: 'Suns at Timberwolves',
        final: 'PHX 119, MIN 113',
        star: 'Devin Booker 40 PTS; LaMelo Ball 39 PTS',
      },
      {
        matchup: 'Grizzlies at Pelicans',
        final: 'MEM 102, NO 90',
        star: 'Cedric Coward 18 PTS, 9 REB',
      },
      {
        matchup: 'Bucks at Spurs',
        final: 'SA 118, MIL 103',
        star: 'Dylan Harper 30 PTS, 7 AST',
      },
      {
        matchup: 'Pacers at Lakers',
        final: 'LAL 109, IND 108',
        star: 'Luka Doncic 39 PTS, 7 AST',
      },
      {
        matchup: 'Nuggets at Clippers',
        final: 'DEN 126, LAC 88',
        star: 'Rui Hachimura 23 PTS; Nikola Jokic 13 PTS, 12 AST',
      },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Giannis and Bam each scored 24 as Miami held off Chicago 128-122 for a 13th straight home win. Klay Thompson hit his 3,000th career 3-pointer.',
        links: [
          {
            label: 'Heat-Bulls highlights',
            href: 'https://www.espn.com/video/clip/_/id/50854233/game-highlights',
          },
        ],
      },
      {
        text: 'Devin Booker scored 40, but LaMelo Ball scored 39 as Phoenix beat Minnesota 119-113.',
        links: [
          {
            label: 'Suns-Timberwolves highlights',
            href: 'https://www.espn.com/video/clip/_/id/50854432/game-highlights',
          },
        ],
      },
      {
        text: 'Luka Doncic scored 39 as the Lakers edged Indiana 109-108 and won their fifth straight.',
        links: [
          {
            label: 'Luka block vs Pacers',
            href: 'https://www.espn.com/video/clip/_/id/50854222/luka-doncic-denies-indiana-pacers-swat',
          },
        ],
      },
      {
        text: 'Denver rolled past the Clippers 126-88, and San Antonio beat Milwaukee 118-103.',
        links: [
          {
            label: 'Heat-Bulls recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910163',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: 'Norman Powell', team: 'CHI', value: 40, unit: 'PTS', note: 'Loss at Miami' },
      { name: 'Devin Booker', team: 'PHX', value: 40, unit: 'PTS', note: 'Win at Minnesota' },
      { name: 'Luka Doncic', team: 'LAL', value: 39, unit: 'PTS', note: 'Win vs Indiana' },
      { name: 'LaMelo Ball', team: 'MIN', value: 39, unit: 'PTS', note: 'Loss vs Phoenix' },
      { name: 'Dylan Harper', team: 'SA', value: 30, unit: 'PTS', note: 'Win vs Milwaukee' },
      { name: 'Desmond Bane', team: 'ORL', value: 30, unit: 'PTS', note: 'Win vs Sacramento' },
      { name: 'Giannis Antetokounmpo', team: 'MIA', value: 24, unit: 'PTS', note: 'Plus 9 REB, 4 AST vs Bulls' },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: 'Luka Doncic', team: 'LAL', value: 36.5, unit: 'PPG', note: '39 PTS Monday vs Indiana' },
      { name: 'Victor Wembanyama', team: 'SA', value: 31.8, unit: 'PPG', note: '27 PTS, 12 REB Sunday at New Orleans' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 30.9, unit: 'PPG', note: '34 PTS Sunday at Atlanta' },
      { name: 'Stephen Curry', team: 'GS', value: 28.9, unit: 'PPG', note: '31 PTS Sunday at Milwaukee' },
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
        latest: 'Mon: 39 PTS, 6 REB, 7 AST in a 109-108 win vs Indiana',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.9,
        rpg: 3.6,
        apg: 4.1,
        latest: 'Sun: 31 PTS, 6 AST in a win at Milwaukee; hosts Dallas tonight, 10:30 PM ET',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.8,
        rpg: 12.6,
        apg: 3.0,
        latest: 'Sun: 27 PTS, 12 REB at New Orleans',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.9,
        rpg: 4.2,
        apg: 5.2,
        latest: 'Sun: 34 PTS, 6 REB, 6 AST at Atlanta; Thunder host Detroit tonight, 8:00 PM ET',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.2,
        rpg: 7.6,
        apg: 6.9,
        latest: 'Sun: 35 PTS, 9 REB vs Detroit',
      },
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.4,
        rpg: 12.7,
        apg: 5.3,
        latest: 'Mon: 24 PTS, 9 REB, 4 AST vs Chicago',
        featured: true,
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 17.8,
        rpg: 6.4,
        apg: 6.5,
        latest: 'Mon: 21 PTS, 5 REB, 9 AST in a 107-96 loss at Charlotte',
      },
    ] satisfies StarWatchRow[],
    injuries: [
      { player: 'Anthony Edwards (MIN)', status: 'OUT', detail: 'Knee; ruled out Monday vs the Suns' },
      { player: 'Jalen Brunson (NY)', status: 'OUT', detail: 'Wrist; cortisone shot, considered day-to-day' },
      { player: 'Scottie Barnes (TOR)', status: 'OUT', detail: 'Knee; at least one more week' },
      { player: 'Cade Cunningham (DET)', status: 'OUT', detail: 'Knee; at least two more weeks' },
      { player: 'Paolo Banchero (ORL)', status: 'OUT', detail: 'Ankle; ruled out Monday vs Sacramento' },
      { player: 'Joel Embiid (PHI)', status: 'OUT', detail: 'Ankle sprain / bone bruise; re-evaluation in one week' },
      { player: 'Kyrie Irving (DAL)', status: 'OUT', detail: 'Knee; will not play Tuesday or Wednesday' },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '7:00 PM', matchup: 'Raptors at Wizards' },
      { time: '8:00 PM', matchup: 'Pistons at Thunder' },
      { time: '10:30 PM', matchup: 'Mavericks at Warriors' },
    ],
  },

  cfb: {
    games: [
      {
        round: 'Myrtle Beach Bowl',
        final: 'App State 45, Middle Tennessee 10',
        story: 'Jaquari Lewis rushed for 94 yards and 3 TDs, and App State hit two 52-yard touchdowns',
      },
      {
        round: 'Idaho Potato Bowl',
        final: 'Texas State 65, Western Michigan 17',
        story: 'Torrance Burgess Jr. ran for 174 yards and 4 TDs',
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
    byes: 'Monday bowls: App State beat Middle Tennessee 45-10, and Texas State beat Western Michigan 65-17. Today: Puerto Rico Bowl, Miami (OH) vs Delaware, 1:30 PM ET; Cure Bowl, Georgia Southern vs Toledo, 5:00 PM ET; Independence Bowl, Washington vs Arizona State, 8:30 PM ET.',
    links: [
      {
        label: 'Potato Bowl highlights',
        href: 'https://www.espn.com/video/clip/_/id/50852268/full-highlights',
      },
      {
        label: 'Texas State Potato Bowl recap',
        href: 'https://www.espn.com/college-football/story/_/id/50852413/texas-state-drops-65-points-wmu-potato-bowl-rout',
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
        text: 'Patriots rallied past the Chiefs 23-20. Backup QB Tommy DeVito hit Hunter Henry for the winning TD with 8 seconds left.',
        links: [
          {
            label: 'Patriots-Chiefs highlights',
            href: 'https://www.espn.com/video/clip/_/id/50854866/devito-pats-storm-back-stun-chiefs-stay-afc-playoff-race',
          },
        ],
      },
      {
        text: 'New England is 8-6 after the win. Kansas City fell to 9-5.',
      },
      {
        text: 'San Francisco is 13-1, the best record in the NFL. Buffalo is 12-2 and first in the AFC.',
      },
      {
        text: 'No NFL games today. Week 16 starts Thursday: Texans at Eagles, 8:15 PM ET.',
      },
    ] satisfies NewsItem[],
    today: [
      { time: 'Thu 8:15 PM', detail: 'Texans at Eagles · Week 16 opener' },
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
      when: 'Monday, Dec 21',
      recap: 'Mitch Marner scored twice as Vegas beat Carolina 4-1 in the Stanley Cup Final rematch. Seth Jarvis scored Carolina\'s only goal, on the power play in the third period. Adin Hill made 34 saves.',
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
      'ESPN lists no Carolina Hurricanes injuries Tuesday morning',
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
