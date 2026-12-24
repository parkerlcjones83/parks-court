/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Thursday, December 24, 2026 morning briefing (ESPN).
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
    dateLabel: 'Thursday, December 24, 2026',
    dateShort: 'Thu, Dec 24, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — Christmas Eve! Rough one for the Heat last night: Chicago rolled into Miami and won 143-110, ending the 13-game home winning streak. Giannis still dropped 28 and 9. Miami is 20-10 and still 2nd in the East, and the bounce-back is Christmas Day at Boston, 2:30 PM ET. No NBA games today. Let's go.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Thursday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Thu, Dec 24',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '20-10',
      hint: '2nd in East · Fri 2:30 PM ET at Celtics',
    },
    {
      label: 'Giannis',
      value: '28 PTS / 9 REB / 3 AST',
      hint: 'Wednesday vs Bulls',
    },
    {
      label: 'Canes',
      value: '27-6-3',
      hint: 'Sat 7:00 PM ET vs Penguins',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '2:30 PM',
      sport: 'CFB',
      title: 'Isleta New Mexico Bowl',
      detail: 'Wyoming at Tulane',
    },
    {
      time: '7:00 PM',
      sport: 'CFB',
      title: 'Sheraton Hawaiʻi Bowl',
      detail: 'San Diego State at UNLV',
    },
    {
      time: '8:15 PM',
      sport: 'NFL',
      title: 'Texans at Eagles',
      detail: 'Week 16 opener',
      featured: true,
    },
    {
      time: 'All day',
      sport: 'NBA',
      title: 'No NBA games today',
      detail: 'Christmas Day NBA slate is tomorrow',
    },
  ] satisfies WatchItem[],

  heat: {
    record: '20-10',
    eastRank: '2nd in the East',
    gb: '2 GB of Boston',
    last10: '7-3',
    streak: 'L1',
    home: '13-4',
    road: '7-6',
    homeWinStreak: 0,
    ppg: 118.5,
    ppgRank: '1st in NBA',
    oppPpg: 116.8,
    vsEast: '13-5',
    lastGame: {
      headline: 'Bulls 143, Heat 110',
      when: 'Wednesday, Dec 23 at Kaseya Center',
      recap:
        "Buddy Hield scored 25 points in 18 minutes off the bench, including six in an 11-second span early in the fourth, as Chicago beat Miami 143-110 and snapped the Heat's 13-game home winning streak. The Bulls outscored Miami 93-41 off the bench and shot 51-of-97 from the field and 21-of-41 from three. It was tied at 68 early in the third, then Chicago went on a 51-17 run. Giannis Antetokounmpo had 28 points and 9 rebounds for Miami. Klay Thompson scored 14, Tim Hardaway Jr. 13, Davion Mitchell 12 with 9 assists, and Pelle Larsson 11. Bam Adebayo had 4 points, 6 rebounds and 7 assists.",
      voice:
        "Oof. Bulls dropped 143 on Miami and ended the 13-game home win streak. Giannis still went for 28 and 9, but Chicago's bench was cooking, 93-41. Heat are still 2nd in the East at 20-10. Christmas Day at Boston is the get-back.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nba/recap?gameId=401910177',
        },
        {
          label: 'Giannis alley-oop',
          href: 'https://www.espn.com/video/clip/_/id/50870085/giannis-antetokounmpo-connects-alley-oop-dunk',
        },
        {
          label: 'Giannis slam',
          href: 'https://www.espn.com/video/clip/_/id/50870435/giannis-antetokounmpo-elevates-slam',
        },
        {
          label: 'Box score',
          href: 'https://www.espn.com/nba/boxscore/_/gameId/401910177',
        },
      ] satisfies LinkRef[],
    },
    recentGames: [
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
      {
        date: 'Wed, Dec 16',
        opponent: 'at Grizzlies',
        result: 'L',
        score: '106-113',
        note: 'Adebayo 30 PTS; Giannis 12 PTS, 20 REB',
      },
    ] satisfies HeatGame[],
    players: [
      {
        name: 'Giannis Antetokounmpo',
        gp: 28,
        ppg: 27.4,
        rpg: 12.6,
        apg: 5.3,
        fgPct: 60.1,
        featured: true,
      },
      { name: 'Bam Adebayo', gp: 30, ppg: 19.5, rpg: 8.6, apg: 3.4, fgPct: 51.7 },
      { name: 'Davion Mitchell', gp: 29, ppg: 15.3, rpg: 2.6, apg: 8.9, fgPct: 49.6 },
      { name: 'Klay Thompson', gp: 29, ppg: 14.2, rpg: 2.0, apg: 2.1, fgPct: 41.7 },
      { name: 'Pelle Larsson', gp: 26, ppg: 11.2, rpg: 3.2, apg: 3.1, fgPct: 51.1 },
      { name: 'Ryan Conwell', gp: 28, ppg: 8.3, rpg: 1.8, apg: 1.5, fgPct: 39.3 },
      { name: 'Andrew Wiggins', gp: 28, ppg: 8.3, rpg: 2.6, apg: 1.5, fgPct: 40.1 },
      { name: 'Bobby Portis', gp: 30, ppg: 7.1, rpg: 5.4, apg: 1.1, fgPct: 37.4 },
    ] satisfies PlayerAverage[],
    injuries: [],
    injuryNote:
      "ESPN's NBA injury report Thursday morning does not list any Miami Heat players. Miami is not among the teams on that report.",
    upcoming: [
      {
        date: 'Fri, Dec 25',
        time: '2:30 PM',
        opponent: 'at Boston Celtics (22-8)',
        tv: 'ABC / ESPN',
        featured: true,
        note: 'Christmas Day',
      },
      {
        date: 'Sun, Dec 27',
        time: '6:00 PM',
        opponent: 'vs Charlotte Hornets (11-18)',
        tv: 'League Pass',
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
        opponent: 'at Oklahoma City Thunder (16-14)',
        tv: 'League Pass',
      },
      {
        date: 'Sat, Jan 2',
        time: '7:00 PM',
        opponent: 'at New Orleans Pelicans (8-24)',
        tv: 'GCSEN',
      },
    ] satisfies UpcomingGame[],
    news: [
      {
        text: "Chicago beat Miami 143-110 on Wednesday and ended the Heat's 13-game home winning streak. The Bulls' bench outscored Miami's bench 93-41.",
        links: [
          {
            label: 'Heat-Bulls recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910177',
          },
        ],
      },
      {
        text: 'Giannis scored 28 on 12-of-18 shooting, with 9 rebounds and 3 assists, in the loss.',
      },
      {
        text: 'Buddy Hield scored 25 off the bench for Chicago. Tre Jones had 15, and Leonard Miller had 14.',
      },
      {
        text: 'The Heat are still 2nd in the East at 20-10, 2 games behind Boston (22-8), which has won 10 straight. Philadelphia is 3rd at 19-11.',
      },
      {
        text: 'Miami still leads the NBA in scoring at 118.5 points per game.',
      },
      {
        text: 'Next: Christmas Day at Boston, Friday, 2:30 PM ET on ABC / ESPN.',
      },
    ] satisfies NewsItem[],
    eastContext:
      "Heat sit 2nd in the East at 20-10, 2 games behind the 22-8 Celtics and ahead of the 19-11 76ers. Last 10: 7-3. Streak: L1. Boston has won 10 straight. Home record is 13-4 after Wednesday's loss ended the 13-game home winning streak.",
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Friday at Boston, 2:30 PM ET',
    averages: {
      ppg: 27.4,
      ppgRank: 'through 28 games',
      rpg: 12.6,
      rpgRank: 'through 28 games',
      apg: 5.3,
      fgPct: 60.1,
      tpPct: 28.1,
      ftPct: 61.5,
      spg: 1.0,
      bpg: 1.4,
      doubleDoubles: 20,
      tripleDoubles: 3,
      games: 28,
    },
    lastFive: [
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
      {
        date: 'Wed, Dec 16',
        opp: 'at MEM',
        result: 'L',
        pts: 12,
        reb: 20,
        ast: 3,
        fg: '6-11',
      },
    ] satisfies GiannisGame[],
    notes: [
      {
        text: 'Last game, Wednesday vs Chicago: 28 points, 9 rebounds, 3 assists, 12-of-18 shooting, 2-of-4 from three, 2-of-2 from the line, 25 minutes.',
        links: [
          {
            label: 'Giannis alley-oop',
            href: 'https://www.espn.com/video/clip/_/id/50870085/giannis-antetokounmpo-connects-alley-oop-dunk',
          },
          {
            label: 'Giannis slam',
            href: 'https://www.espn.com/video/clip/_/id/50870435/giannis-antetokounmpo-elevates-slam',
          },
        ],
      },
      {
        text: 'Over his last five games he is averaging 25.4 points, 12.4 rebounds and 4.4 assists. The Heat went 3-2 in that stretch.',
      },
      {
        text: 'He has 11 games with 30 or more points this season, plus 20 double-doubles and 3 triple-doubles.',
      },
      {
        text: 'Season line through 28 games: 27.4 PPG, 12.6 RPG, 5.3 APG, 60.1% from the field.',
      },
      {
        text: 'Next game: Friday at Boston, 2:30 PM ET.',
      },
    ] satisfies NewsItem[],
  },

  nba: {
    east: [
      { rank: 1, team: 'Celtics', record: '22-8', gb: '-', streak: 'W10', last10: '10-0' },
      {
        rank: 2,
        team: 'Heat',
        record: '20-10',
        gb: '2',
        streak: 'L1',
        last10: '7-3',
        heat: true,
      },
      { rank: 3, team: '76ers', record: '19-11', gb: '3', streak: 'L2', last10: '3-7' },
      { rank: 4, team: 'Hawks', record: '18-11', gb: '3.5', streak: 'W1', last10: '5-5' },
      { rank: 5, team: 'Pistons', record: '17-13', gb: '5', streak: 'L1', last10: '4-6' },
      { rank: 6, team: 'Magic', record: '15-14', gb: '6.5', streak: 'L1', last10: '6-4' },
      { rank: 7, team: 'Knicks', record: '15-15', gb: '7', streak: 'L3', last10: '3-7' },
      { rank: 8, team: 'Cavaliers', record: '14-17', gb: '8.5', streak: 'W3', last10: '5-5' },
      { rank: 9, team: 'Bulls', record: '13-17', gb: '9', streak: 'W1', last10: '5-5' },
      { rank: 10, team: 'Pacers', record: '13-17', gb: '9', streak: 'W1', last10: '7-3' },
      { rank: 11, team: 'Raptors', record: '12-18', gb: '10', streak: 'L2', last10: '4-6' },
      { rank: 12, team: 'Hornets', record: '11-18', gb: '10.5', streak: 'W2', last10: '6-4' },
      { rank: 13, team: 'Nets', record: '11-19', gb: '11', streak: 'L1', last10: '6-4' },
      { rank: 14, team: 'Wizards', record: '11-20', gb: '11.5', streak: 'L1', last10: '4-6' },
      {
        rank: 15,
        team: 'Bucks',
        record: '5-27',
        gb: '18',
        streak: 'L9',
        last10: '1-9',
        bucks: true,
      },
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: 'Spurs', record: '26-6', gb: '-', streak: 'W3', last10: '9-1' },
      { rank: 2, team: 'Lakers', record: '23-7', gb: '2', streak: 'L1', last10: '7-3' },
      { rank: 3, team: 'Rockets', record: '22-8', gb: '3', streak: 'W1', last10: '7-3' },
      { rank: 4, team: 'Timberwolves', record: '21-10', gb: '4.5', streak: 'W1', last10: '6-4' },
      { rank: 5, team: 'Grizzlies', record: '21-11', gb: '5', streak: 'W2', last10: '6-4' },
      { rank: 6, team: 'Mavericks', record: '18-11', gb: '6.5', streak: 'W3', last10: '6-4' },
      { rank: 7, team: 'Nuggets', record: '16-12', gb: '8', streak: 'W2', last10: '5-5' },
      { rank: 8, team: 'Trail Blazers', record: '17-13', gb: '8', streak: 'L2', last10: '3-7' },
      { rank: 9, team: 'Thunder', record: '16-14', gb: '9', streak: 'W1', last10: '6-4' },
      { rank: 10, team: 'Warriors', record: '15-15', gb: '10', streak: 'L2', last10: '4-6' },
      { rank: 11, team: 'Suns', record: '15-15', gb: '10', streak: 'L1', last10: '6-4' },
      { rank: 12, team: 'Jazz', record: '8-23', gb: '17.5', streak: 'W1', last10: '4-6' },
      { rank: 13, team: 'Pelicans', record: '8-24', gb: '18', streak: 'L6', last10: '1-9' },
      { rank: 14, team: 'Clippers', record: '6-23', gb: '18.5', streak: 'W1', last10: '2-8' },
      { rank: 15, team: 'Kings', record: '4-25', gb: '20.5', streak: 'L3', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      {
        matchup: 'Pistons at Hawks',
        final: 'ATL 129, DET 102',
        star: 'Luguentz Dort 27 PTS, 9 REB; Onyeka Okongwu 21 PTS',
      },
      {
        matchup: 'Hornets at Magic',
        final: 'CHA 129, ORL 114',
        star: 'Brandon Miller 35 PTS; Desmond Bane 28 PTS',
      },
      {
        matchup: 'Cavaliers at Wizards',
        final: 'CLE 125, WSH 112',
        star: 'James Harden 26 PTS, 11 AST; Kyshawn George 26 PTS',
      },
      {
        matchup: 'Trail Blazers at Celtics',
        final: 'BOS 107, POR 104 OT',
        star: 'Deni Avdija 27 PTS, 12 REB, 9 AST; Jayson Tatum 26 PTS',
      },
      {
        matchup: 'Spurs at Nets',
        final: 'SA 94, BKN 90',
        star: 'Victor Wembanyama 25 PTS, 16 REB; Dylan Harper 21 PTS',
      },
      {
        matchup: 'Bulls at Heat',
        final: 'CHI 143, MIA 110',
        star: 'Giannis Antetokounmpo 28 PTS, 9 REB; Buddy Hield 25 PTS',
      },
      {
        matchup: 'Jazz at Knicks',
        final: 'UTAH 127, NY 114',
        star: 'Lauri Markkanen 30 PTS; Jalen Brunson 29 PTS',
      },
      {
        matchup: 'Rockets at 76ers',
        final: 'HOU 124, PHI 97',
        star: 'Alperen Sengun 27 PTS, 11 REB, 7 AST; Kevin Durant 26 PTS',
      },
      {
        matchup: 'Raptors at Grizzlies',
        final: 'MEM 141, TOR 104',
        star: 'Cedric Coward 24 PTS; Cam Spencer 21 PTS, 11 AST',
      },
      {
        matchup: 'Timberwolves at Bucks',
        final: 'MIN 104, MIL 96',
        star: 'Rudy Gobert 23 PTS, 18 REB; Kyle Kuzma 23 PTS',
      },
      {
        matchup: 'Thunder at Pelicans',
        final: 'OKC 108, NO 98',
        star: 'Aday Mara 25 PTS, 7 REB, 7 AST; Jeremiah Fears 24 PTS',
      },
      {
        matchup: 'Pacers at Suns',
        final: 'IND 111, PHX 82',
        star: 'Devin Booker 26 PTS; Obi Toppin 25 PTS',
      },
      {
        matchup: 'Nuggets at Lakers',
        final: 'DEN 132, LAL 110',
        star: 'Jamal Murray 39 PTS, 7 REB, 7 AST; Luka Doncic 24 PTS, 8 AST',
      },
      {
        matchup: 'Mavericks at Kings',
        final: 'DAL 117, SAC 111',
        star: 'Cooper Flagg 39 PTS, 7 REB, 15 AST; Darius Acuff Jr. 28 PTS, 11 AST',
      },
      {
        matchup: 'Warriors at Clippers',
        final: 'LAC 114, GS 109',
        star: 'Stephen Curry 32 PTS, 10 REB; Brandin Podziemski 24 PTS',
      },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: "Bulls rolled past the Heat 143-110 and snapped Miami's 13-game home winning streak.",
        links: [
          {
            label: 'Heat-Bulls recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910177',
          },
        ],
      },
      {
        text: 'Cooper Flagg had 39 points, 7 rebounds and a career-high 15 assists as Dallas beat Sacramento 117-111.',
        links: [
          {
            label: 'Mavericks-Kings recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910185',
          },
        ],
      },
      {
        text: 'Jamal Murray scored 39 as Denver beat the Lakers 132-110.',
        links: [
          {
            label: 'Nuggets-Lakers highlights',
            href: 'https://www.espn.com/video/clip/_/id/50871422/game-highlights',
          },
        ],
      },
      {
        text: 'Stephen Curry became the 15th player in NBA history with 27,000 career points and finished with 32 points and 10 rebounds, but the Clippers beat Golden State 114-109.',
        links: [
          {
            label: 'Curry 32 and 10 vs Clippers',
            href: 'https://www.espn.com/video/clip/_/id/50871481/steph-curry-tallies-32-points-10-rebounds-loss-vs-clippers',
          },
        ],
      },
      {
        text: 'Jayson Tatum scored 26 as Boston beat Portland 107-104 in overtime and won its 10th straight.',
      },
      {
        text: 'Brandon Miller scored 35 as Charlotte beat Orlando 129-114.',
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: 'Jamal Murray', team: 'DEN', value: 39, unit: 'PTS', note: 'Win at Lakers' },
      { name: 'Cooper Flagg', team: 'DAL', value: 39, unit: 'PTS', note: 'Plus 7 REB, 15 AST at Sacramento' },
      { name: 'Brandon Miller', team: 'CHA', value: 35, unit: 'PTS', note: 'Win at Orlando' },
      { name: 'Stephen Curry', team: 'GS', value: 32, unit: 'PTS', note: 'Plus 10 REB in loss at Clippers' },
      { name: 'Lauri Markkanen', team: 'UTAH', value: 30, unit: 'PTS', note: 'Win at New York' },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: 'Luka Doncic', team: 'LAL', value: 36.0, unit: 'PPG', note: '24 PTS, 8 AST Wednesday vs Denver' },
      { name: 'Victor Wembanyama', team: 'SA', value: 31.6, unit: 'PPG', note: '25 PTS, 16 REB Wednesday at Brooklyn' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 30.5, unit: 'PPG', note: '20 PTS Wednesday at New Orleans' },
      { name: 'Giannis Antetokounmpo', team: 'MIA', value: 27.4, unit: 'PPG', note: '28 PTS, 9 REB Wednesday vs Bulls' },
      { name: 'Jayson Tatum', team: 'BOS', value: 27.2, unit: 'PPG', note: '26 PTS Wednesday vs Portland' },
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.4,
        rpg: 12.6,
        apg: 5.3,
        latest: 'Wed: 28 PTS, 9 REB, 3 AST in a 143-110 loss vs Bulls',
        featured: true,
      },
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.0,
        rpg: 6.5,
        apg: 7.8,
        latest: "Wed: 24 PTS, 2 REB, 8 AST in a 132-110 loss vs Denver; day-to-day, right quad contusion",
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 29.1,
        rpg: 3.9,
        apg: 4.1,
        latest: 'Wed: 32 PTS, 10 REB in a 114-109 loss at Clippers; reached 27,000 career points',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.5,
        rpg: 4.1,
        apg: 5.1,
        latest: 'Wed: 20 PTS, 4 REB, 4 AST in a 108-98 win at New Orleans',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.2,
        rpg: 7.5,
        apg: 6.8,
        latest: 'Wed: 26 PTS, 6 REB, 4 AST in a 107-104 OT win vs Portland',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.6,
        rpg: 12.7,
        apg: 2.9,
        latest: 'Wed: 25 PTS, 16 REB in a 94-90 win at Brooklyn',
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 17.8,
        rpg: 6.4,
        apg: 6.5,
        latest: 'Did not play Wednesday vs Houston (back), listed out',
      },
      {
        name: 'Nikola Jokic',
        team: 'DEN',
        ppg: 23.3,
        rpg: 10.0,
        apg: 8.9,
        latest: 'Wed: 14 PTS, 6 REB, 10 AST in a 132-110 win at Lakers',
      },
      {
        name: 'Jalen Brunson',
        team: 'NY',
        ppg: 25.5,
        rpg: 2.8,
        apg: 6.1,
        latest: 'Wed: 29 PTS, 2 REB, 7 AST in a 127-114 loss vs Utah',
      },
    ] satisfies StarWatchRow[],
    injuries: [
      { player: 'LeBron James (PHI)', status: 'OUT', detail: 'Back; did not play Wednesday vs Houston' },
      {
        player: 'Luka Doncic (LAL)',
        status: 'QUESTIONABLE',
        detail: 'Day-to-day, right quad contusion; left Wednesday\'s game',
      },
      {
        player: 'Joel Embiid (PHI)',
        status: 'OUT',
        detail: 'Left ankle sprain/bone bruise; re-evaluation in one week',
      },
      { player: 'Anthony Edwards (MIN)', status: 'OUT', detail: 'Knee' },
      { player: 'Anthony Davis (WSH)', status: 'OUT', detail: 'Back; ruled out Wednesday vs Cleveland' },
      { player: 'Ja Morant (POR)', status: 'OUT', detail: 'Nose; out Wednesday vs Boston' },
      { player: 'Kyrie Irving (DAL)', status: 'OUT', detail: 'Knee; was out for Tuesday and Wednesday' },
      {
        player: 'Damian Lillard (POR)',
        status: 'OUT',
        detail: 'Calf; awaiting clearance from the NBA fitness-to-play panel',
      },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: 'Fri 12:00 PM', matchup: 'Spurs at Knicks · ABC / ESPN · Christmas Day' },
      {
        time: 'Fri 2:30 PM',
        matchup: 'Heat at Celtics · ABC / ESPN · Christmas Day',
        featured: true,
      },
      { time: 'Fri 5:00 PM', matchup: '76ers at Lakers · ABC / ESPN · Christmas Day' },
      { time: 'Fri 8:00 PM', matchup: 'Thunder at Timberwolves · ABC / ESPN · Christmas Day' },
      { time: 'Fri 10:30 PM', matchup: 'Nuggets at Warriors · ABC / ESPN · Christmas Day' },
    ],
  },

  cfb: {
    games: [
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
    byes: 'Wednesday bowls: Louisiana beat Jacksonville State 31-25, Air Force beat UTSA 31-7, Stanford beat Oregon State 50-35, and New Mexico beat Liberty 34-20. Today: Isleta New Mexico Bowl, Wyoming at Tulane, 2:30 PM ET; Sheraton Hawaiʻi Bowl, San Diego State at UNLV, 7:00 PM ET.',
    links: [] satisfies LinkRef[],
  },

  nfl: {
    weekLabel: 'Week 16',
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
        text: 'No NFL games Wednesday. Week 16 starts tonight, Christmas Eve: Texans at Eagles, 8:15 PM ET.',
      },
      {
        text: 'Last result remains Monday, Dec 21: Patriots 23, Chiefs 20.',
        links: [
          {
            label: 'Patriots-Chiefs highlights',
            href: 'https://www.espn.com/video/clip/_/id/50854866/devito-pats-storm-back-stun-chiefs-stay-afc-playoff-race',
          },
        ],
      },
      {
        text: 'Christmas Day: Packers at Bears, 1:00 PM ET; Bills at Broncos, 4:30 PM ET; Rams at Seahawks, 8:15 PM ET.',
      },
      {
        text: 'Division titles clinched: Bills, Jaguars, 49ers and Panthers.',
      },
      {
        text: 'Eliminated: Texans, Raiders, Jets, Ravens, Colts, Titans, Chargers, Dolphins, Buccaneers, Cowboys, Falcons, Cardinals, Saints, Eagles. That is 14 teams.',
      },
      {
        text: "San Francisco is 13-1, best in the NFL. Buffalo is 12-2 and the AFC's top seed.",
      },
      {
        text: 'Injury watch: Patriots QB Drake Maye is out (fibula). Bengals QB Joe Burrow (ribs), Jaguars QB Trevor Lawrence (concussion), Lions WR Amon-Ra St. Brown (ribs) and Falcons RB Bijan Robinson (knee) are questionable.',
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
      when: 'Monday, Dec 21 (Canes did not play Tuesday or Wednesday)',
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
      line: '19 goals this season; 1 assist Monday at Vegas',
    },
    injuries: [
      "ESPN's NHL injury report Thursday morning does not list the Carolina Hurricanes",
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
