/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Monday, December 21, 2026 morning briefing (ESPN).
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
    dateLabel: 'Monday, December 21, 2026',
    dateShort: 'Mon, Dec 21, 2026',
    timezoneNote: 'All times Eastern (ET)',
    greeting:
      "Yo Parks — Giannis went nuclear: 33 points, 10 boards, 6 dimes, and 6 blocks as the Heat beat the Kings 119-107 and stretched the home win streak to 12. They host the Bulls tonight at 7:30 PM ET. Lock in.",
    sourceNote:
      'Scores, stats, schedules, standings, and injuries from ESPN, pulled Monday morning. Injury statuses can change before tip.',
  },

  snapshot: [
    {
      label: 'Today',
      value: 'Mon, Dec 21',
      hint: '2026 · ET',
    },
    {
      label: 'Heat',
      value: '19-9',
      hint: 'Tonight 7:30 PM ET vs Bulls',
    },
    {
      label: 'Giannis',
      value: '33 PTS / 10 REB / 6 BLK',
      hint: 'Sunday vs Kings',
    },
    {
      label: 'Canes',
      value: '27-5-3',
      hint: 'Tonight 10:00 PM ET at Vegas',
    },
  ] satisfies SnapshotChip[],

  watchList: [
    {
      time: '11:00 AM',
      sport: 'CFB',
      title: 'Myrtle Beach Bowl',
      detail: 'Middle Tennessee vs App State',
    },
    {
      time: '2:30 PM',
      sport: 'CFB',
      title: 'Idaho Potato Bowl',
      detail: 'Texas State vs Western Michigan',
    },
    {
      time: '7:30 PM',
      sport: 'HEAT',
      title: 'Heat vs Bulls, with Giannis',
      detail: 'League Pass · go for 13 straight at home',
      featured: true,
    },
    {
      time: '8:15 PM',
      sport: 'NFL',
      title: 'Monday Night: Patriots at Chiefs',
      detail: 'ESPN / ABC',
    },
    {
      time: '10:00 PM',
      sport: 'NHL',
      title: 'Hurricanes at Golden Knights',
      detail: 'Canes next game',
    },
  ] satisfies WatchItem[],

  heat: {
    record: '19-9',
    eastRank: '3rd in the East',
    gb: '1.5 GB of Boston',
    last10: '8-2',
    streak: 'W2',
    home: '12-3',
    road: '7-6',
    homeWinStreak: 12,
    ppg: 118.5,
    ppgRank: '1st in NBA',
    oppPpg: 115.6,
    vsEast: '12-4',
    lastGame: {
      headline: 'Heat 119, Kings 107',
      when: 'Sunday, Dec 20',
      recap:
        'Giannis Antetokounmpo had 33 points, 10 rebounds, six assists and six blocks, and Miami extended its home winning streak to 12 games. Bam Adebayo had 30 points and 15 rebounds. It was the first time this season two teammates had at least 30 points and 10 rebounds in the same game.',
      voice:
        "Giannis went full takeover mode: 33, 10, 6 assists, and 6 blocks. Bam dropped 30 and 15. Heat won 119-107 and made it 12 straight at home. That's a heater.",
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nba/recap?gameId=401910153',
        },
        {
          label: 'Watch highlights',
          href: 'https://www.espn.com/video/clip/_/id/50843978/game-highlights',
        },
      ] satisfies LinkRef[],
    },
    recentGames: [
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
      {
        date: 'Sat, Dec 12',
        opponent: 'vs Knicks',
        result: 'W',
        score: '104-98',
        note: 'Giannis 23 PTS, 17 REB',
      },
    ] satisfies HeatGame[],
    players: [
      {
        name: 'Giannis Antetokounmpo',
        gp: 26,
        ppg: 27.5,
        rpg: 12.9,
        apg: 5.4,
        fgPct: 60.6,
        featured: true,
      },
      { name: 'Bam Adebayo', gp: 28, ppg: 19.9, rpg: 8.7, apg: 3.4, fgPct: 51.9 },
      { name: 'Davion Mitchell', gp: 27, ppg: 15.5, rpg: 2.6, apg: 8.9, fgPct: 49.2 },
      { name: 'Klay Thompson', gp: 27, ppg: 14.1, rpg: 2.0, apg: 2.2, fgPct: 41.7 },
      { name: 'Pelle Larsson', gp: 24, ppg: 10.8, rpg: 3.1, apg: 3.1, fgPct: 49.1 },
      { name: 'Ryan Conwell', gp: 26, ppg: 8.5, rpg: 1.8, apg: 1.4, fgPct: 39.5 },
      { name: 'Andrew Wiggins', gp: 26, ppg: 8.5, rpg: 2.7, apg: 1.4, fgPct: 40.2 },
      { name: 'Bobby Portis', gp: 28, ppg: 7.3, rpg: 5.5, apg: 1.1, fgPct: 37.6 },
    ] satisfies PlayerAverage[],
    injuries: [
      {
        player: 'Andrew Wiggins',
        status: 'OUT',
        detail: 'Back spasms; ruled out Sunday vs the Kings and still listed Out on ESPN ahead of Monday vs Chicago',
      },
    ] satisfies InjuryRow[],
    injuryNote: "Every Heat player on ESPN's injury report as of Monday morning.",
    upcoming: [
      {
        date: 'Mon, Dec 21',
        time: '7:30 PM',
        opponent: 'vs Chicago Bulls (12-16)',
        tv: 'League Pass',
        featured: true,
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
        opponent: 'at Boston Celtics (21-8)',
        tv: 'ABC / ESPN',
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
      {
        date: 'Thu, Dec 31',
        time: '8:00 PM',
        opponent: 'at Oklahoma City Thunder (15-13)',
        tv: 'League Pass',
      },
    ] satisfies UpcomingGame[],
    news: [
      {
        text: 'Heat have won 12 straight home games and go for 13 tonight vs the Bulls.',
        links: [
          {
            label: 'Game preview',
            href: 'https://www.espn.com/nba/preview?gameId=401910163',
          },
        ],
      },
      {
        text: 'Giannis and Bam both went for 30 and 10. ESPN says it was the first time Heat teammates did that since LeBron, Wade, and Bosh on March 27, 2011.',
        links: [
          {
            label: 'Heat-Kings recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910153',
          },
        ],
      },
      {
        text: 'Miami leads the NBA in scoring at 118.5 points per game.',
      },
      {
        text: 'Klay Thompson hit three 3s Sunday and is four away from 3,000 career 3-pointers.',
      },
      {
        text: 'Big test next: Christmas Day at Boston, 2:30 PM ET on ABC.',
      },
      {
        text: "Bam Adebayo and A'ja Wilson announced Saturday they are engaged and expecting their first child.",
      },
    ] satisfies NewsItem[],
    eastContext:
      'Heat sit 3rd in the East at 19-9, 1.5 games behind the 21-8 Celtics and tied with the 19-9 76ers. Last 10: 8-2. Streak: W2. Boston has won 9 straight.',
  },

  giannis: {
    name: 'Giannis Antetokounmpo',
    teamLine: 'Miami Heat · No. 7',
    nextGame: 'Tonight vs Chicago, 7:30 PM ET',
    averages: {
      ppg: 27.5,
      ppgRank: '5th in NBA',
      rpg: 12.9,
      rpgRank: '3rd in NBA',
      apg: 5.4,
      fgPct: 60.6,
      tpPct: 25.5,
      ftPct: 60.5,
      spg: 1.0,
      bpg: 1.4,
      doubleDoubles: 20,
      tripleDoubles: 3,
      games: 26,
    },
    lastFive: [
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
      {
        date: 'Sat, Dec 12',
        opp: 'vs NY',
        result: 'W',
        pts: 23,
        reb: 17,
        ast: 7,
        fg: '10-19',
      },
    ] satisfies GiannisGame[],
    notes: [
      {
        text: 'Sunday was his 11th 30-point game this season. He also had 6 blocks and 3 steals.',
        links: [
          {
            label: 'Giannis poster slam',
            href: 'https://www.espn.com/video/clip/_/id/50844052/giannis-puts-two-defenders-poster-emphatic-1-slam',
          },
        ],
      },
      {
        text: 'ESPN: first time in Heat history a player had at least 33 points, 10 rebounds, 6 assists, and 6 blocks in a game.',
        links: [
          {
            label: 'Read the recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910153',
          },
        ],
      },
      {
        text: 'Season line: 27.5 PPG, 12.9 RPG, 5.4 APG, 60.6% from the field, 20 double-doubles.',
      },
      {
        text: 'His former team, the Bucks, are 5-25, last in the East, and have lost 7 straight. They play at San Antonio tonight, 8:00 PM ET.',
      },
    ] satisfies NewsItem[],
  },

  nba: {
    east: [
      { rank: 1, team: 'Celtics', record: '21-8', gb: '-', streak: 'W9', last10: '9-1' },
      { rank: 2, team: '76ers', record: '19-9', gb: '1.5', streak: 'W1', last10: '5-5' },
      {
        rank: 3,
        team: 'Heat',
        record: '19-9',
        gb: '1.5',
        streak: 'W2',
        last10: '8-2',
        heat: true,
      },
      { rank: 4, team: 'Hawks', record: '17-11', gb: '3.5', streak: 'L1', last10: '5-5' },
      { rank: 5, team: 'Pistons', record: '16-12', gb: '4.5', streak: 'L1', last10: '4-6' },
      { rank: 6, team: 'Knicks', record: '15-13', gb: '5.5', streak: 'L1', last10: '3-7' },
      { rank: 7, team: 'Magic', record: '14-13', gb: '6', streak: 'L1', last10: '7-3' },
      { rank: 8, team: 'Raptors', record: '12-16', gb: '8.5', streak: 'W2', last10: '5-5' },
      { rank: 9, team: 'Bulls', record: '12-16', gb: '8.5', streak: 'L1', last10: '6-4' },
      { rank: 10, team: 'Pacers', record: '12-16', gb: '8.5', streak: 'W1', last10: '6-4' },
      { rank: 11, team: 'Cavaliers', record: '12-17', gb: '9', streak: 'W1', last10: '3-7' },
      { rank: 12, team: 'Nets', record: '10-18', gb: '10.5', streak: 'W1', last10: '6-4' },
      { rank: 13, team: 'Wizards', record: '10-19', gb: '11', streak: 'L1', last10: '3-7' },
      { rank: 14, team: 'Hornets', record: '9-18', gb: '11', streak: 'L1', last10: '5-5' },
      {
        rank: 15,
        team: 'Bucks',
        record: '5-25',
        gb: '16.5',
        streak: 'L7',
        last10: '3-7',
        bucks: true,
      },
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: 'Spurs', record: '24-6', gb: '-', streak: 'W1', last10: '8-2' },
      { rank: 2, team: 'Lakers', record: '22-6', gb: '1', streak: 'W4', last10: '7-3' },
      { rank: 3, team: 'Rockets', record: '21-8', gb: '2.5', streak: 'L1', last10: '7-3' },
      { rank: 4, team: 'Timberwolves', record: '20-9', gb: '3.5', streak: 'L2', last10: '6-4' },
      { rank: 5, team: 'Grizzlies', record: '19-11', gb: '5', streak: 'L2', last10: '4-6' },
      { rank: 6, team: 'Trail Blazers', record: '17-11', gb: '6', streak: 'W2', last10: '5-5' },
      { rank: 7, team: 'Mavericks', record: '16-11', gb: '6.5', streak: 'W1', last10: '6-4' },
      { rank: 8, team: 'Nuggets', record: '14-12', gb: '8', streak: 'L2', last10: '4-6' },
      { rank: 9, team: 'Thunder', record: '15-13', gb: '8', streak: 'W1', last10: '5-5' },
      { rank: 10, team: 'Warriors', record: '15-13', gb: '8', streak: 'W1', last10: '5-5' },
      { rank: 11, team: 'Suns', record: '14-14', gb: '9', streak: 'W4', last10: '5-5' },
      { rank: 12, team: 'Pelicans', record: '8-22', gb: '16', streak: 'L4', last10: '2-8' },
      { rank: 13, team: 'Jazz', record: '7-23', gb: '17', streak: 'L5', last10: '4-6' },
      { rank: 14, team: 'Clippers', record: '5-22', gb: '17.5', streak: 'L7', last10: '1-9' },
      { rank: 15, team: 'Kings', record: '4-23', gb: '18.5', streak: 'L1', last10: '2-8' },
    ] satisfies StandingRow[],
    saturdayScores: [
      {
        matchup: 'Wizards at Nets',
        final: 'BKN 105, WSH 102',
        star: 'Anthony Davis 23 PTS',
      },
      {
        matchup: 'Rockets at Raptors',
        final: 'TOR 108, HOU 106',
        star: 'Alperen Sengun 26 PTS, 10 REB, 7 AST',
      },
      {
        matchup: 'Suns at Grizzlies',
        final: 'PHX 105, MEM 96',
        star: 'Devin Booker 35 PTS',
      },
      {
        matchup: 'Jazz at Cavaliers',
        final: 'CLE 119, UTAH 115',
        star: 'Donovan Mitchell 28 PTS',
      },
      {
        matchup: 'Kings at Heat',
        final: 'MIA 119, SAC 107',
        star: 'Giannis Antetokounmpo 33 PTS, 10 REB, 6 BLK',
      },
      {
        matchup: 'Thunder at Hawks',
        final: 'OKC 120, ATL 110',
        star: 'Shai Gilgeous-Alexander 34 PTS',
      },
      {
        matchup: 'Spurs at Pelicans',
        final: 'SA 109, NO 96',
        star: 'Victor Wembanyama 27 PTS, 12 REB',
      },
      {
        matchup: 'Pistons at Celtics',
        final: 'BOS 118, DET 115',
        star: 'Jayson Tatum 35 PTS',
      },
      {
        matchup: 'Warriors at Bucks',
        final: 'GS 116, MIL 101',
        star: 'Stephen Curry 31 PTS',
      },
      {
        matchup: 'Pacers at Clippers',
        final: 'IND 132, LAC 124',
        star: 'Pascal Siakam 24 PTS',
      },
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: 'Giannis and Bam both cleared 30 and 10 as Miami beat Sacramento and won its 12th straight home game.',
        links: [
          {
            label: 'Heat-Kings highlights',
            href: 'https://www.espn.com/video/clip/_/id/50843978/game-highlights',
          },
        ],
      },
      {
        text: 'Jayson Tatum scored 35 as Boston survived Detroit 118-115 for a ninth straight win.',
        links: [
          {
            label: 'Celtics-Pistons recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910156',
          },
        ],
      },
      {
        text: 'Stephen Curry scored 31 as Golden State beat Milwaukee 116-101.',
        links: [
          {
            label: 'Curry trey vs Bucks',
            href: 'https://www.espn.com/video/clip/_/id/50844115/stephen-curry-drains-trey-vs-milwaukee-bucks',
          },
        ],
      },
      {
        text: 'Devin Booker scored 35 as Phoenix won its fourth straight, 105-96 at Memphis.',
        links: [
          {
            label: 'Suns-Grizzlies recap',
            href: 'https://www.espn.com/nba/recap?gameId=401910151',
          },
        ],
      },
    ] satisfies NewsItem[],
    lastNightScorers: [
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        value: 35,
        unit: 'PTS',
        note: 'Win vs Pistons',
      },
      {
        name: 'Devin Booker',
        team: 'PHX',
        value: 35,
        unit: 'PTS',
        note: 'Win at Memphis',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        value: 34,
        unit: 'PTS',
        note: 'Win at Atlanta',
      },
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        value: 33,
        unit: 'PTS',
        note: 'Plus 10 REB, 6 AST, 6 BLK vs Kings',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        value: 31,
        unit: 'PTS',
        note: 'Win at Milwaukee',
      },
      {
        name: 'Bam Adebayo',
        team: 'MIA',
        value: 30,
        unit: 'PTS',
        note: 'Plus 15 REB vs Kings',
      },
    ] satisfies ScorerRow[],
    seasonLeaders: [
      {
        name: 'Luka Doncic',
        team: 'LAL',
        value: 36.4,
        unit: 'PPG',
        note: 'Last played Friday: 42 PTS',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        value: 31.8,
        unit: 'PPG',
        note: '27 PTS, 12 REB Sunday at NO',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        value: 30.9,
        unit: 'PPG',
        note: '34 PTS Sunday at ATL',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        value: 28.9,
        unit: 'PPG',
        note: '31 PTS Sunday at MIL',
      },
      {
        name: 'Scottie Barnes',
        team: 'TOR',
        value: 28.1,
        unit: 'PPG',
        note: 'Out, knee',
      },
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        value: 27.5,
        unit: 'PPG',
        note: 'Vs CHI tonight, 7:30 PM ET',
      },
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: 'Luka Doncic',
        team: 'LAL',
        ppg: 36.4,
        rpg: 6.7,
        apg: 7.8,
        latest: 'Fri: 42 PTS; Lakers host Pacers tonight, 10:00 PM ET',
      },
      {
        name: 'Stephen Curry',
        team: 'GS',
        ppg: 28.9,
        rpg: 3.6,
        apg: 4.1,
        latest: 'Sun: 31 PTS, 6 AST in win at MIL',
      },
      {
        name: 'Victor Wembanyama',
        team: 'SA',
        ppg: 31.8,
        rpg: 12.6,
        apg: 3.0,
        latest: 'Sun: 27 PTS, 12 REB at NO',
      },
      {
        name: 'Shai Gilgeous-Alexander',
        team: 'OKC',
        ppg: 30.9,
        rpg: 4.2,
        apg: 5.2,
        latest: 'Sun: 34 PTS, 6 REB, 6 AST at ATL',
      },
      {
        name: 'Jayson Tatum',
        team: 'BOS',
        ppg: 27.2,
        rpg: 7.6,
        apg: 6.9,
        latest: 'Sun: 35 PTS, 9 REB vs DET',
      },
      {
        name: 'Giannis Antetokounmpo',
        team: 'MIA',
        ppg: 27.5,
        rpg: 12.9,
        apg: 5.4,
        latest: 'Sun: 33 PTS, 10 REB, 6 AST, 6 BLK',
        featured: true,
      },
      {
        name: 'LeBron James',
        team: 'PHI',
        ppg: 17.7,
        rpg: 6.5,
        apg: 6.4,
        latest: 'Last game Thu: 21 PTS; at CHA tonight, 7:00 PM ET',
      },
    ] satisfies StarWatchRow[],
    injuries: [
      { player: 'Andrew Wiggins (MIA)', status: 'OUT', detail: 'Back spasms' },
      { player: 'Anthony Edwards (MIN)', status: 'OUT', detail: 'Knee; ruled out Monday vs Suns' },
      { player: 'Jalen Brunson (NY)', status: 'OUT', detail: 'Wrist; out Monday at Cleveland' },
      { player: 'Scottie Barnes (TOR)', status: 'OUT', detail: 'Knee; at least one more week' },
      { player: 'Cade Cunningham (DET)', status: 'OUT', detail: 'Knee; at least two more weeks' },
      { player: 'Paolo Banchero (ORL)', status: 'OUT', detail: 'Ankle sprain' },
      { player: 'Joel Embiid (PHI)', status: 'OUT', detail: 'Ankle sprain / bone bruise' },
      { player: 'Kyrie Irving (DAL)', status: 'QUESTIONABLE', detail: 'Knee; day-to-day, ruled out Saturday' },
    ] satisfies InjuryRow[],
    todayGames: [
      { time: '7:00 PM', matchup: '76ers at Hornets' },
      { time: '7:00 PM', matchup: 'Knicks at Cavaliers' },
      { time: '7:00 PM', matchup: 'Kings at Magic' },
      { time: '7:30 PM', matchup: 'Trail Blazers at Nets' },
      { time: '7:30 PM', matchup: 'Bulls at Heat', featured: true },
      { time: '8:00 PM', matchup: 'Suns at Timberwolves' },
      { time: '8:00 PM', matchup: 'Grizzlies at Pelicans' },
      { time: '8:00 PM', matchup: 'Bucks at Spurs' },
      { time: '10:00 PM', matchup: 'Pacers at Lakers' },
      { time: '10:30 PM', matchup: 'Nuggets at Clippers' },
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
        story: 'Miami rallied from the brink and won in double overtime',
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
    byes: 'No college games Sunday. Today: Myrtle Beach Bowl, Middle Tennessee vs App State, 11:00 AM ET; Idaho Potato Bowl, Texas State vs Western Michigan, 2:30 PM ET.',
    links: [
      {
        label: 'Texas Tech vs Miami highlights',
        href: 'https://www.espn.com/video/clip/_/id/50835084/game-highlights',
      },
      {
        label: 'Miami comeback story',
        href: 'https://www.espn.com/college-football/story/_/id/50835070/mensah-miami-complete-comeback-stun-texas-tech-2ot',
      },
    ] satisfies LinkRef[],
  },

  nfl: {
    weekLabel: 'Week 15',
    games: [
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
        note: 'Bryce Young 4 TD passes; Panthers clinch NFC South',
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
        note: 'Jahmyr Gibbs 133 rush yards, 2 TDs',
      },
      {
        date: 'Sun, Dec 20',
        matchup: 'Broncos at Raiders',
        final: 'DEN 31, LV 30',
        note: 'Broncos improve to 11-3',
      },
      {
        date: 'Sun, Dec 20',
        matchup: 'Cowboys at Rams',
        final: 'LAR 30, DAL 23',
        note: 'Cowboys clinch a losing record',
      },
      {
        date: 'Sun, Dec 20',
        matchup: 'Jaguars at Texans',
        final: 'JAX 16, HOU 10',
        note: 'Jaguars move to 10-4',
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
        text: 'Detroit beat Minnesota 27-24 and tied the Bears for first in the NFC North.',
        links: [
          {
            label: 'Lions-Vikings highlights',
            href: 'https://www.espn.com/video/clip/_/id/50845520/game-highlights',
          },
        ],
      },
      {
        text: 'Carolina crushed Cincinnati 45-20 and clinched a second straight NFC South title.',
        links: [
          {
            label: 'Panthers-Bengals recap',
            href: 'https://www.espn.com/nfl/recap?gameId=401873129',
          },
        ],
      },
      {
        text: 'Steelers and Ravens tied 13-13 in overtime.',
        links: [
          {
            label: 'Steelers-Ravens recap',
            href: 'https://www.espn.com/nfl/recap?gameId=401873128',
          },
        ],
      },
      {
        text: 'Amon-Ra St. Brown was ruled out Sunday with a rib injury and will be reevaluated Monday.',
        links: [
          {
            label: 'St. Brown injury',
            href: 'https://www.espn.com/nfl/story/_/id/50845031/lions-amon-ra-st-brown-ribs-ruled-vs-vikings',
          },
        ],
      },
      {
        text: 'San Francisco is 13-1, the best record in the NFL. Buffalo is 12-2 and has clinched the AFC East.',
      },
    ] satisfies NewsItem[],
    today: [
      { time: '8:15 PM', detail: 'Patriots at Chiefs · ESPN / ABC' },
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
      headline: 'Hurricanes 4, Avalanche 3 (OT)',
      when: 'Friday, Dec 18',
      recap: 'Shayne Gostisbehere scored late in overtime. Sean Walker, Sebastian Aho, and Jordan Staal also scored, and Pyotr Kochetkov made 32 saves.',
      links: [
        {
          label: 'Read the recap',
          href: 'https://www.espn.com/nhl/recap?gameId=401892959',
        },
        {
          label: 'Watch highlights',
          href: 'https://www.espn.com/video/clip/_/id/50824671/game-highlights',
        },
      ] satisfies LinkRef[],
    },
    record: '27-5-3',
    points: 57,
    standing: '1st in the East, 2nd in the NHL with 57 points, one behind Edmonton (58)',
    last10: '8-2-0',
    recent: [
      'W 4-3 at Colorado, OT (Dec 18)',
      'L 0-1 at Utah (Dec 17)',
      'W 8-2 at Columbus (Dec 15)',
    ],
    leader: {
      name: 'Sebastian Aho',
      line: '47 PTS (19 G, 28 A)',
    },
    injuries: [
      'ESPN lists no Hurricanes injuries ahead of Monday at Vegas',
    ],
    nextGame: 'Tonight, Monday, Dec 21 at Vegas, 10:00 PM ET',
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
