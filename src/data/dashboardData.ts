/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Tuesday, December 29, 2026 morning briefing (ESPN).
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
    dateLabel: 'Tuesday, December 29, 2026',
    dateShort: 'Tue, Dec 29, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — Heat had the night off, so Miami is still 20-12 and 3rd in the East after Charlotte's comeback. Tonight is the get-back game: Heat at Dallas, 8:00 PM ET on NBC. Boston won its 12th straight, 134-120 over Cleveland. The Canes smoked Tampa Bay 6-2, and they're 29-6-3 and first in the East. They play at Pittsburgh tonight at 7:00 PM ET. Let's get it.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Tuesday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Tue, Dec 29',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '20-12',
      hint: '3rd in East · Tonight 8:00 PM ET at Mavericks',
    },
    {
      label: 'Giannis',
      value: '27 PTS / 10 REB / 5 AST',
      hint: 'Sunday vs Hornets · Tonight at Dallas',
    },
    {
      label: 'Canes',
      value: '29-6-3',
      hint: 'Beat Lightning 6-2 · Tonight 7:00 PM ET at Penguins',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '2:00 PM',
      sport: 'CFB',
      title: 'Birmingham Bowl: East Carolina vs South Carolina',
      detail: 'ESPN',
    },
    {
      time: '5:30 PM',
      sport: 'CFB',
      title: 'Pop-Tarts Bowl: Oklahoma State vs Clemson',
      detail: 'ESPN',
    },
    {
      time: '7:00 PM',
      sport: 'NHL',
      title: 'Hurricanes at Penguins',
      detail: 'ESPN+',
      featured: true,
    },
    {
      time: '7:00 PM',
      sport: 'NBA',
      title: 'Bulls at Hawks',
      detail: 'League Pass',
    },
    {
      time: '8:00 PM',
      sport: 'NBA',
      title: 'Heat at Mavericks',
      detail: 'NBC',
      featured: true,
    },
    {
      time: '8:00 PM',
      sport: 'NBA',
      title: 'Spurs at Grizzlies',
      detail: 'League Pass',
    },
    {
      time: '9:00 PM',
      sport: 'CFB',
      title: 'Alamo Bowl: Houston vs Oregon',
      detail: 'ESPN',
    },
    {
      time: '10:30 PM',
      sport: 'NBA',
      title: 'Rockets at Lakers',
      detail: 'NBC',
    },
  ] satisfies WatchItem[],

  heat: {
    record: '20-12',
    eastRank: '3rd in the East',
    gb: '4 GB of Boston',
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
        opponent: 'at New Orleans Pelicans (8-26)',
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
        text: 'Tonight: Miami visits Dallas, 8:00 PM ET on NBC. The Heat are 20-12. The Mavericks are 19-11 and have won four straight, including a 117-109 win over Phoenix in which Cooper Flagg scored 41.',
        links: [
          {
            label: 'Heat-Mavericks preview',
            href: 'https://www.espn.com/nba/preview?gameId=401910214',
          },
        ],
      },
      {
        text: 'Dallas will be without Kyrie Irving (left knee), P.J. Washington (finger) and Dereck Lively II (foot). ESPN lists no Miami Heat injuries.',
      },
      {
        text: 'The teams already met Oct. 26. Dallas won 113-109, and Cooper Flagg and Giannis each scored 29.',
      },
      {
        text: 'Charlotte rallied from 22 down and beat Miami 129-123 on Sunday. Brandon Miller scored 33, and Grayson Allen added 24. Miami has lost three straight.',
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
        text: 'Miami is 20-12 and 3rd in the East, 4 games behind Boston (24-8). Philadelphia is 21-11 and holds 2nd, 3 games back of Boston.',
      },
      {
        text: 'The Heat are scoring 117.6 points per game, 2nd in the NBA behind Houston (117.7). Bam Adebayo is averaging 20.3 points over the last 10 games.',
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 3rd in the East at 20-12, 4 games behind the 24-8 Celtics. Philadelphia is 21-11 and holds 2nd. Last 10: 6-4. Streak: L3. Boston has won 12 straight. Miami plays at Dallas tonight at 8:00 PM ET.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Tonight at Dallas, 8:00 PM ET',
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
        text: 'Next game: tonight at Dallas, 8:00 PM ET.',
      },
    ] satisfies NewsItem[],
  },

  nba: {
    east: [
      { rank: 1, team: 'Celtics', record: '24-8', gb: '-', streak: 'W12', last10: '10-0' },
      { rank: 2, team: '76ers', record: '21-11', gb: '3', streak: 'W2', last10: '4-6' },
      {
        rank: 3,
        team: 'Heat',
        record: '20-12',
        gb: '4',
        streak: 'L3',
        last10: '6-4',
        heat: true,
      },
      { rank: 4, team: 'Pistons', record: '19-13', gb: '5', streak: 'W2', last10: '5-5' },
      { rank: 5, team: 'Hawks', record: '18-13', gb: '5.5', streak: 'L2', last10: '5-5' },
      { rank: 6, team: 'Magic', record: '17-14', gb: '6.5', streak: 'W2', last10: '6-4' },
      { rank: 7, team: 'Knicks', record: '16-16', gb: '8', streak: 'W1', last10: '4-6' },
      { rank: 8, team: 'Cavaliers', record: '15-18', gb: '9.5', streak: 'L1', last10: '5-5' },
      { rank: 9, team: 'Pacers', record: '14-18', gb: '10', streak: 'L1', last10: '6-4' },
      { rank: 10, team: 'Bulls', record: '13-18', gb: '10.5', streak: 'L1', last10: '5-5' },
      { rank: 11, team: 'Hornets', record: '13-18', gb: '10.5', streak: 'W4', last10: '8-2' },
      { rank: 12, team: 'Raptors', record: '13-19', gb: '11', streak: 'W1', last10: '4-6' },
      { rank: 13, team: 'Nets', record: '12-20', gb: '12', streak: 'L1', last10: '5-5' },
      { rank: 14, team: 'Wizards', record: '12-21', gb: '12.5', streak: 'L1', last10: '4-6' },
      {
        rank: 15,
        team: 'Bucks',
        record: '5-28',
        gb: '19.5',
        streak: 'L10',
        last10: '0-10',
        bucks: true,
      },
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: 'Spurs', record: '28-6', gb: '-', streak: 'W5', last10: '9-1' },
      { rank: 2, team: 'Lakers', record: '24-8', gb: '3', streak: 'W1', last10: '7-3' },
      { rank: 3, team: 'Rockets', record: '22-9', gb: '4.5', streak: 'L1', last10: '6-4' },
      { rank: 4, team: 'Timberwolves', record: '22-12', gb: '6', streak: 'W1', last10: '4-6' },
      { rank: 5, team: 'Grizzlies', record: '22-12', gb: '6', streak: 'L1', last10: '6-4' },
      { rank: 6, team: 'Mavericks', record: '19-11', gb: '7', streak: 'W4', last10: '7-3' },
      { rank: 7, team: 'Nuggets', record: '18-13', gb: '8.5', streak: 'L1', last10: '6-4' },
      { rank: 8, team: 'Thunder', record: '18-14', gb: '9', streak: 'W3', last10: '7-3' },
      { rank: 9, team: 'Trail Blazers', record: '17-15', gb: '10', streak: 'L4', last10: '2-8' },
      { rank: 10, team: 'Suns', record: '16-16', gb: '11', streak: 'W1', last10: '6-4' },
      { rank: 11, team: 'Warriors', record: '16-17', gb: '11.5', streak: 'L1', last10: '3-7' },
      { rank: 12, team: 'Jazz', record: '9-24', gb: '18.5', streak: 'W1', last10: '4-6' },
      { rank: 13, team: 'Pelicans', record: '8-26', gb: '20', streak: 'L8', last10: '1-9' },
      { rank: 14, team: 'Clippers', record: '6-25', gb: '20.5', streak: 'L2', last10: '1-9' },
      { rank: 15, team: 'Kings', record: '4-26', gb: '22', streak: 'L4', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      { matchup: 'Pelicans at Raptors', final: 'TOR 108, NO 95', star: 'RJ Barrett 27 PTS, 5 AST; Immanuel Quickley 23 PTS, 10 AST' },
      { matchup: 'Cavaliers at Celtics', final: 'BOS 134, CLE 120', star: 'Payton Pritchard 28 PTS, 7 threes; Jayson Tatum 22 PTS, 7 AST' },
      { matchup: 'Warriors at Suns', final: 'PHX 110, GS 107', star: 'Devin Booker 32 PTS; Brandon Williams 34 PTS, 5 AST' },
      { matchup: 'Timberwolves at Nuggets', final: 'MIN 113, DEN 101', star: 'Jaden McDaniels 25 PTS; Rudy Gobert 17 PTS, 20 REB; Jokic 32 PTS' },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Payton Pritchard scored 28, including seven 3-pointers, as Boston beat Cleveland 134-120 and stretched its win streak to 12. Jayson Tatum added 22 points and 7 assists.',
        links: [
          {
            label: 'Celtics-Cavaliers highlights',
            href: 'https://www.espn.com/video/clip/_/id/50906364/game-highlights',
          },
          {
            label: 'Celtics-Cavaliers recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910208',
          },
        ],
      },
      {
        text: 'Devin Booker scored 32 as Phoenix held off the Curry-less Warriors 110-107. Brandon Williams scored 34 for Golden State.',
        links: [
          {
            label: 'Suns-Warriors highlights',
            href: 'https://www.espn.com/video/clip/_/id/50906759/game-highlights',
          },
          {
            label: 'Suns-Warriors recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910209',
          },
        ],
      },
      {
        text: 'Jaden McDaniels scored 25 and Rudy Gobert had 17 points and 20 rebounds as Minnesota beat Denver 113-101. Nikola Jokic scored 32.',
        links: [
          {
            label: 'Timberwolves-Nuggets highlights',
            href: 'https://www.espn.com/video/clip/_/id/50907181/game-highlights',
          },
          {
            label: 'Timberwolves-Nuggets recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910210',
          },
        ],
      },
      {
        text: 'RJ Barrett scored 27 as Toronto beat New Orleans 108-95. The Pelicans have lost eight straight.',
        links: [
          {
            label: 'Raptors-Pelicans recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910207',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: 'Brandon Williams', team: 'GS', value: 34, unit: 'PTS', note: 'Plus 5 AST in a 110-107 loss at Phoenix' },
      { name: 'Nikola Jokic', team: 'DEN', value: 32, unit: 'PTS', note: 'Plus 7 REB in a 113-101 loss vs Minnesota' },
      { name: 'Devin Booker', team: 'PHX', value: 32, unit: 'PTS', note: 'In a 110-107 win vs Golden State' },
      { name: 'Payton Pritchard', team: 'BOS', value: 28, unit: 'PTS', note: 'Seven 3-pointers in a 134-120 win vs Cleveland' },
      { name: 'RJ Barrett', team: 'TOR', value: 27, unit: 'PTS', note: 'In a 108-95 win vs New Orleans' },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: 'Luka Doncic', team: 'LAL', value: 36.0, unit: 'PPG', note: 'Questionable tonight vs Houston, quadriceps' },
      { name: 'Victor Wembanyama', team: 'SA', value: 31.9, unit: 'PPG', note: 'Questionable tonight at Memphis, left ankle sprain' },
      { name: 'Shai Gilgeous-Alexander', team: 'OKC', value: 30.7, unit: 'PPG', note: 'Last played Dec 25: 38 PTS, 7 AST in a 114-107 win at Minnesota' },
      { name: 'Jayson Tatum', team: 'BOS', value: 27.8, unit: 'PPG', note: '22 PTS, 7 AST Monday vs Cleveland' },
      { name: 'Cooper Flagg', team: 'DAL', value: 27.6, unit: 'PPG', note: 'Scored 41 in Dallas\'s latest win over Phoenix; hosts Miami tonight' },
    ] satisfies ScorerRow[],
starWatch: [
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.2,
        rpg: 12.3,
        apg: 5.1,
        latest: 'Sun: 27 PTS, 10 REB, 5 AST in a 129-123 loss vs Charlotte. Next: tonight at Dallas, 8:00 PM ET.',
        featured: true,
      },
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.0,
        rpg: 6.5,
        apg: 7.8,
        latest: 'Questionable tonight vs Houston, quadriceps. Last played Dec 23: 24 PTS, 8 AST in a 132-110 loss vs Denver.',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.4,
        rpg: 4.1,
        apg: 3.9,
        latest: 'Out Monday at Phoenix. Diagnosed with a right knee bone bruise and considered day-to-day. Last played Sunday: 23 PTS, 8 REB, 4 AST vs Minnesota.',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.7,
        rpg: 4.1,
        apg: 5.2,
        latest: 'Not listed on Tuesday morning\'s ESPN injury report. Last played Dec 25: 38 PTS, 7 AST in a 114-107 win at Minnesota.',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.8,
        rpg: 7.0,
        apg: 6.9,
        latest: 'Mon: 22 PTS, 4 REB, 7 AST in a 134-120 win vs Cleveland. Boston has won 12 straight.',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.9,
        rpg: 12.7,
        apg: 2.9,
        latest: 'Questionable tonight at Memphis, left ankle sprain. Last played Christmas: 41 PTS, 13 REB in a 93-91 win at New York.',
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 18.1,
        rpg: 6.6,
        apg: 6.5,
        latest: 'Questionable tonight at Sacramento, back. Last played Christmas: 24 PTS, 12 REB, 6 AST in a 126-104 win at the Lakers.',
      },
      {
        name: 'Nikola Jokic',
        team: 'DEN',
        ppg: 23.3,
        rpg: 10.0,
        apg: 9.2,
        latest: 'Mon: 32 PTS, 7 REB, 2 AST in a 113-101 loss vs Minnesota.',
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
        detail: 'Right knee bone bruise; out Monday at Phoenix and considered day-to-day',
      },
      {
        player: 'LeBron James (PHI)',
        status: 'QUESTIONABLE',
        detail: 'Back; questionable for Tuesday at Sacramento',
      },
      {
        player: 'Luka Doncic (LAL)',
        status: 'QUESTIONABLE',
        detail: 'Quadriceps bruise; questionable for Tuesday vs Houston',
      },
      {
        player: 'Victor Wembanyama (SA)',
        status: 'QUESTIONABLE',
        detail: 'Left ankle sprain; questionable for Tuesday at Memphis',
      },
      {
        player: 'Joel Embiid (PHI)',
        status: 'QUESTIONABLE',
        detail: 'Ankle sprain; questionable for Tuesday at Sacramento',
      },
      {
        player: 'Anthony Edwards (MIN)',
        status: 'OUT',
        detail: 'Knee; aiming for a mid-to-late January return',
      },
      {
        player: 'Kyrie Irving (DAL)',
        status: 'OUT',
        detail: 'Left knee injury management; out Tuesday vs Miami',
      },
      {
        player: 'Damian Lillard (POR)',
        status: 'QUESTIONABLE',
        detail: 'Calf soreness; questionable for Tuesday vs Brooklyn',
      },
      {
        player: 'Scottie Barnes (TOR)',
        status: 'OUT',
        detail: 'Right knee strain; resumed on-court work and will be re-evaluated in one week',
      },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '7:00 PM', matchup: 'Bulls at Hawks · League Pass' },
      { time: '7:00 PM', matchup: 'Magic at Hornets · League Pass' },
      { time: '7:00 PM', matchup: 'Clippers at Pacers · League Pass' },
      { time: '8:00 PM', matchup: 'Heat at Mavericks · NBC' },
      { time: '8:00 PM', matchup: 'Spurs at Grizzlies · League Pass' },
      { time: '8:00 PM', matchup: 'Bucks at Thunder · League Pass' },
      { time: '10:00 PM', matchup: 'Nets at Trail Blazers · League Pass' },
      { time: '10:00 PM', matchup: '76ers at Kings · League Pass' },
      { time: '10:30 PM', matchup: 'Rockets at Lakers · NBC' },
    ],
  },

  cfb: {
    games: [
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
    byes: 'Monday: Army beat Virginia Tech 34-18 in the Military Bowl, and No. 14 Arizona beat Duke 24-14 in the Holiday Bowl. Today: Birmingham Bowl, East Carolina vs South Carolina, 2:00 PM ET on ESPN; Pop-Tarts Bowl, Oklahoma State vs Clemson, 5:30 PM ET on ESPN; Alamo Bowl, Houston vs Oregon, 9:00 PM ET on ESPN.',
    links: [
      {
        label: 'Army-Virginia Tech highlights',
        href: 'https://www.espn.com/video/clip/_/id/50902459/cale-hellums-sneak-td-puts-army-early',
      },
      {
        label: 'Arizona-Duke highlights',
        href: 'https://www.espn.com/video/clip/_/id/50904959/chris-hunter-iii-hauls-game-first-td-arizona',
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
        text: 'Lions held on to beat the Giants 17-10 on Monday night. Jahmyr Gibbs ran for 94 yards and two touchdowns. Detroit is 12-3 and has won four straight.',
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
        text: 'Lions safety Brian Branch left Monday\'s game and was evaluated at a hospital for a concussion, neck and back injuries. Amon-Ra St. Brown played with a broken rib.',
      },
      {
        text: 'Giants quarterback J.J. McCarthy left late with an injury. New York is 8-6-1 and has lost three of four.',
      },
      {
        text: 'AFC seeds: Bills 13-2, Broncos 11-4, Jaguars 11-4. NFC seeds: 49ers 13-2, Bears 12-3, Panthers 9-6, Giants 8-6-1, Lions 12-3.',
      },
      {
        text: 'No NFL games today. Detroit plays at Chicago on Sunday, with first place in the NFC North at stake.',
      },
    ] satisfies NewsItem[],
    today: [
      { time: 'Off', detail: 'No NFL games today' },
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
      headline: 'Hurricanes 6, Lightning 2',
      when: 'Monday, Dec 28 vs Tampa Bay',
      recap:
        "K'Andre Miller and Jalen Chatfield each had a goal and an assist, and Carolina beat Tampa Bay 6-2. Eric Robinson, Sebastian Aho, Taylor Hall and Seth Jarvis also scored. Logan Stankoven and Andrei Svechnikov each had two assists. Pyotr Kochetkov made 15 saves and improved to 20-2-1. Aho scored his 20th goal and reached 50 points in 38 games. Carolina led 5-0 and has won two straight.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nhl/recap?gameId=401893016',
        },
        {
          label: 'Aho power-play goal',
          href: 'https://www.espn.com/video/clip/_/id/50905013/sebastian-aho-scores-power-play-carolina-hurricanes',
        },
      ] satisfies LinkRef[],
    },
    record: '29-6-3',
    points: 61,
    standing: '1st in the East with 61 points, and the NHL points leader. Edmonton is next with 60.',
    last10: '8-2-0',
    recent: [
      'W 6-2 vs Tampa Bay (Dec 28)',
      'W 8-2 vs Pittsburgh (Dec 26)',
      'L 1-4 at Vegas (Dec 21)',
    ],
    leader: {
      name: 'Sebastian Aho',
      line: '20 goals, 30 assists and 50 points in 38 games',
    },
    injuries: [
      "ESPN's NHL injury report Tuesday morning does not list the Carolina Hurricanes",
    ],
    nextGame: 'Tonight at Pittsburgh, 7:00 PM ET',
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
