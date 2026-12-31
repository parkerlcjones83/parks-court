/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Thursday, December 31, 2026 morning briefing (ESPN).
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
    dateLabel: "Thursday, December 31, 2026",
    dateShort: "Thu, Dec 31, 2026",
    timezoneNote: "All times Eastern (ET)",
    greeting: "Happy New Year's Eve, Parks! The Heat had Wednesday off after losing 115-99 at Dallas on Tuesday, so tonight is bounce-back time at Oklahoma City, 8:00 PM ET. Miami is 20-13 and still 3rd in the East, but Detroit caught up with the same record and sits right behind in 4th. Giannis had 12 points, 9 rebounds and 4 assists in Dallas, and he's the early All-Star voting leader in the East. Boston is on fire with 13 straight wins. The Canes play today at Detroit, 2:00 PM ET, on a three-game win streak and leading the NHL with 63 points. Let's finish 2026 strong!",
    sourceNote: "Scores, stats, schedules, standings, and injuries from ESPN, with box scores cross-checked against NBA.com and NHL.com, pulled Thursday morning. Injury statuses can change before tip.",
  },
  snapshot: [
    {
      label: "Today",
      value: "Thu, Dec 31",
      hint: "2026 · ET",
    },
    {
      label: "Heat",
      value: "20-13",
      hint: "3rd in East · Lost 115-99 at Dallas · Next: Thu 8:00 PM ET at Thunder",
    },
    {
      label: "Giannis",
      value: "12 PTS / 9 REB / 4 AST",
      hint: "Tuesday at Dallas · Next: Thursday at Oklahoma City",
    },
    {
      label: "Canes",
      value: "30-6-3",
      hint: "Won 7-4 at Pittsburgh · Next: Thu 2:00 PM ET at Red Wings",
    }
  ] satisfies SnapshotChip[],
  watchList: [
    {
      time: "12:00 PM",
      sport: "CFB",
      title: "ReliaQuest Bowl: Florida vs Nebraska",
      detail: "ESPN",
    },
    {
      time: "1:00 PM",
      sport: "NBA",
      title: "Spurs at Hornets",
      detail: "NBA TV",
    },
    {
      time: "2:00 PM",
      sport: "CFB",
      title: "Sun Bowl: SMU vs UCLA",
      detail: "CBS",
    },
    {
      time: "2:00 PM",
      sport: "NHL",
      title: "Hurricanes at Red Wings",
      detail: "ESPN+",
      featured: true,
    },
    {
      time: "3:00 PM",
      sport: "NBA",
      title: "Bucks at Hawks",
      detail: "League Pass",
    },
    {
      time: "3:00 PM",
      sport: "NBA",
      title: "Clippers at Cavaliers",
      detail: "League Pass",
    },
    {
      time: "3:00 PM",
      sport: "NBA",
      title: "Magic at Pacers",
      detail: "League Pass",
    },
    {
      time: "3:45 PM",
      sport: "CFB",
      title: "Las Vegas Bowl: USC vs Ole Miss",
      detail: "ESPN",
    },
    {
      time: "4:00 PM",
      sport: "NBA",
      title: "Nuggets at Timberwolves",
      detail: "Prime Video",
    },
    {
      time: "6:00 PM",
      sport: "NBA",
      title: "Nets at Kings",
      detail: "League Pass",
    },
    {
      time: "7:30 PM",
      sport: "CFB",
      title: "Texas Bowl: Baylor vs Missouri",
      detail: "ESPN",
    },
    {
      time: "8:00 PM",
      sport: "NBA",
      title: "Lakers at Pelicans",
      detail: "League Pass",
    },
    {
      time: "8:00 PM",
      sport: "NBA",
      title: "Heat at Thunder",
      detail: "League Pass",
      featured: true,
    },
    {
      time: "8:15 PM",
      sport: "NFL",
      title: "Ravens at Bengals",
      detail: "Prime Video",
      featured: true,
    },
    {
      time: "9:00 PM",
      sport: "NBA",
      title: "Knicks at Suns",
      detail: "NBA TV",
    }
  ] satisfies WatchItem[],
  heat: {
    record: "20-13",
    eastRank: "3rd in the East",
    gb: "5 GB of Boston",
    last10: "5-5",
    streak: "L4",
    home: "13-5",
    road: "7-8",
    homeWinStreak: 0,
    ppg: 117.0,
    ppgRank: "2nd in NBA",
    oppPpg: 117.5,
    vsEast: "13-7",
    lastGame: {
      headline: "Mavericks 115, Heat 99",
      when: "Tuesday, Dec 29 at Dallas",
      recap: "The Heat did not play Wednesday. In their latest game, Cooper Flagg scored 39 points in his second career triple-double, with 11 rebounds and 10 assists, and Dallas beat Miami 115-99. Santi Aldama added 24 for the Mavericks. Bam Adebayo and Myron Gardner led Miami with 17 points each. Giannis Antetokounmpo had 12 points on 4-of-15 shooting, with 9 rebounds and 4 assists. Dallas led 41-17 after the first quarter and by as many as 28. Miami cut it to 100-97, but Dallas held on. Miami shot 34-of-74 from the field and 17-of-37 from three, with 35 rebounds, 26 assists and 21 turnovers. Dallas shot 39-of-81, grabbed 43 rebounds and scored 42 points in the paint to Miami's 28.",
      voice: "The Heat got a rest day Wednesday. Tuesday in Dallas was a tough L: Flagg went for 39, 11 and 10, and the Mavs won 115-99. Bam and Myron Gardner each dropped 17, but 21 turnovers hurt Miami. Tonight at OKC is the chance to end this four-game skid. Tipoff is 8:00 PM ET.",
      links: [
        {
          label: "Read the recap",
          href: "https://www.espn.com/nba/recap?gameId=401910214",
        },
        {
          label: "Box score",
          href: "https://www.espn.com/nba/boxscore/_/gameId/401910214",
        },
        {
          label: "Heat-Mavericks highlights",
          href: "https://www.espn.com/video/clip/_/id/50916601/game-highlights",
        },
        {
          label: "Heat-Thunder preview",
          href: "http://www.espn.com/nba/preview?gameId=401910233",
        }
      ] satisfies LinkRef[],
    },
    recentGames: [
      {
        date: "Tue, Dec 29",
        opponent: "at Mavericks",
        result: "L",
        score: "99-115",
        note: "Adebayo 17; Gardner 17; Thompson 13; Giannis 12 PTS, 9 REB, 4 AST; Flagg 39 PTS, 11 REB, 10 AST",
      },
      {
        date: "Sun, Dec 27",
        opponent: "vs Hornets",
        result: "L",
        score: "123-129",
        note: "Giannis 27 PTS, 10 REB, 5 AST; Adebayo 26 & 10; Thompson 16; Miller 33 for Charlotte",
      },
      {
        date: "Fri, Dec 25",
        opponent: "at Celtics",
        result: "L",
        score: "85-131",
        note: "Giannis 21 PTS, 7 REB; Adebayo 10; Wiggins 9; Tatum 30 & 9 AST for Boston",
      },
      {
        date: "Wed, Dec 23",
        opponent: "vs Bulls",
        result: "L",
        score: "110-143",
        note: "Giannis 28 PTS, 9 REB; Thompson 14; Hardaway Jr. 13; Mitchell 12 & 9 AST; Hield 25 for Chicago",
      },
      {
        date: "Mon, Dec 21",
        opponent: "vs Bulls",
        result: "W",
        score: "128-122",
        note: "Giannis 24 PTS, 9 REB; Adebayo 24 & 8; Larsson 20 & 10; Thompson 18",
      }
    ] satisfies HeatGame[],
    players: [
      {
        name: "Giannis Antetokounmpo",
        gp: 31,
        ppg: 26.7,
        rpg: 12.2,
        apg: 5.1,
        fgPct: 58.8,
        featured: true,
      },
      {
        name: "Bam Adebayo",
        gp: 33,
        ppg: 19.4,
        rpg: 8.5,
        apg: 3.5,
        fgPct: 51.5,
      },
      {
        name: "Davion Mitchell",
        gp: 32,
        ppg: 14.7,
        rpg: 2.6,
        apg: 8.6,
        fgPct: 49.3,
      },
      {
        name: "Klay Thompson",
        gp: 32,
        ppg: 13.9,
        rpg: 1.9,
        apg: 2.0,
        fgPct: 41.3,
      },
      {
        name: "Pelle Larsson",
        gp: 29,
        ppg: 10.9,
        rpg: 3.2,
        apg: 2.9,
        fgPct: 50.5,
      },
      {
        name: "Andrew Wiggins",
        gp: 31,
        ppg: 8.0,
        rpg: 2.5,
        apg: 1.4,
        fgPct: 41.0,
      },
      {
        name: "Ryan Conwell",
        gp: 31,
        ppg: 7.9,
        rpg: 1.7,
        apg: 1.5,
        fgPct: 38.4,
      },
      {
        name: "Bobby Portis",
        gp: 33,
        ppg: 7.1,
        rpg: 5.1,
        apg: 1.1,
        fgPct: 37.4,
      }
    ] satisfies PlayerAverage[],
    injuries: [],
    injuryNote: "ESPN's NBA injury report Thursday morning does not list any Miami Heat players. Miami is not among the teams on that report, and the Heat-Thunder preview also lists no Miami injuries.",
    upcoming: [
      {
        date: "Thu, Dec 31",
        time: "8:00 PM",
        opponent: "at Oklahoma City Thunder (19-14)",
        tv: "League Pass",
        featured: true,
      },
      {
        date: "Sat, Jan 2",
        time: "7:00 PM",
        opponent: "at New Orleans Pelicans (8-27)",
        tv: "GCSEN",
      },
      {
        date: "Tue, Jan 5",
        time: "7:30 PM",
        opponent: "vs Memphis Grizzlies (22-13)",
        tv: "DAZN MEM",
      },
      {
        date: "Thu, Jan 7",
        time: "7:30 PM",
        opponent: "at Brooklyn Nets (12-21)",
        tv: "DAZN (YES)",
      },
      {
        date: "Fri, Jan 8",
        time: "7:00 PM",
        opponent: "at Philadelphia 76ers (22-12)",
        tv: "ESPN",
      },
      {
        date: "Sun, Jan 10",
        time: "6:00 PM",
        opponent: "vs New Orleans Pelicans (8-27)",
        tv: "GCSEN",
      }
    ] satisfies UpcomingGame[],
    news: [
      {
        text: "Tonight's big one: Miami visits Oklahoma City at 8:00 PM ET. The Thunder are 19-14 and have won four straight, including Tuesday's 116-104 win over Milwaukee behind Shai Gilgeous-Alexander's 40 points. Miami won the teams' first meeting 123-113 on Nov. 22.",
        links: [
          {
            label: "Heat-Thunder preview",
            href: "http://www.espn.com/nba/preview?gameId=401910233",
          }
        ],
      },
      {
        text: "Oklahoma City will be without Chet Holmgren, who is out tonight with a knee injury. Ajay Mitchell is out for the season with a left knee injury.",
      },
      {
        text: "Giannis leads the Eastern Conference in the early All-Star vote, while Victor Wembanyama leads the West.",
        links: [
          {
            label: "All-Star voting",
            href: "https://www.espn.com/nba/story/_/id/50913113/victor-wembanyama-giannis-antetokounmpo-lead-all-star-vote",
          }
        ],
      },
      {
        text: "Myron Gardner matched Bam Adebayo with 17 points in Dallas and made five threes on nine attempts. Davion Mitchell had 11 points and 9 assists, Pelle Larsson scored 10, and Klay Thompson made 4 threes on his way to 13 points.",
      },
      {
        text: "Miami has lost four straight, its longest skid since starting the season 0-4. The Heat are scoring 117.0 points per game, 2nd in the NBA behind Houston (117.2), and allowing 117.5.",
      },
      {
        text: "Cooper Flagg, who dropped 39 on Miami, is day-to-day with a right arm issue. After Tuesday's game, Dallas coach Dusty May called it a right biceps issue and said X-rays were negative.",
      }
    ] satisfies NewsItem[],
    eastContext: "Heat sit 3rd in the East at 20-13, 5 games behind the 25-8 Celtics, who have won 13 straight. Philadelphia is 2nd at 22-12 after losing at Phoenix. Detroit beat New Orleans to reach 20-13 and moved into 4th, just behind Miami. Atlanta is 5th at 19-13. Miami's last 10: 5-5. Streak: L4.",
  },
  giannis: {
    name: "Giannis Antetokounmpo",
    teamLine: "Miami Heat · No. 7",
    nextGame: "Thursday at Oklahoma City, 8:00 PM ET",
    averages: {
      ppg: 26.7,
      ppgRank: "through 31 games",
      rpg: 12.2,
      rpgRank: "through 31 games",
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
        date: "Tue, Dec 29",
        opp: "at DAL",
        result: "L",
        pts: 12,
        reb: 9,
        ast: 4,
        fg: "4-15",
      },
      {
        date: "Sun, Dec 27",
        opp: "vs CHA",
        result: "L",
        pts: 27,
        reb: 10,
        ast: 5,
        fg: "10-17",
      },
      {
        date: "Fri, Dec 25",
        opp: "at BOS",
        result: "L",
        pts: 21,
        reb: 7,
        ast: 1,
        fg: "7-15",
      },
      {
        date: "Wed, Dec 23",
        opp: "vs CHI",
        result: "L",
        pts: 28,
        reb: 9,
        ast: 3,
        fg: "12-18",
      },
      {
        date: "Mon, Dec 21",
        opp: "vs CHI",
        result: "W",
        pts: 24,
        reb: 9,
        ast: 4,
        fg: "7-17",
      }
    ] satisfies GiannisGame[],
    notes: [
      {
        text: "Last game, Tuesday at Dallas: 12 points, 9 rebounds, 4 assists, 4-of-15 shooting, 0-of-2 from three, 4-of-10 from the line, 2 steals, 5 turnovers, 34 minutes. Giannis and the Heat were off Wednesday.",
        links: [
          {
            label: "Heat-Mavericks recap",
            href: "https://www.espn.com/nba/recap?gameId=401910214",
          },
          {
            label: "Box score",
            href: "https://www.espn.com/nba/boxscore/_/gameId/401910214",
          }
        ],
      },
      {
        text: "Over his last five games he is averaging 22.4 points, 8.8 rebounds and 3.4 assists. The Heat went 1-4 in that stretch.",
      },
      {
        text: "Giannis is the early All-Star voting leader in the Eastern Conference.",
        links: [
          {
            label: "All-Star voting",
            href: "https://www.espn.com/nba/story/_/id/50913113/victor-wembanyama-giannis-antetokounmpo-lead-all-star-vote",
          }
        ],
      },
      {
        text: "He has 11 games with 30 or more points this season, plus 21 double-doubles and 3 triple-doubles.",
      },
      {
        text: "Season line through 31 games: 26.7 PPG, 12.2 RPG, 5.1 APG, 58.8% from the field.",
      },
      {
        text: "Next game: Thursday at Oklahoma City, 8:00 PM ET. The Thunder will play without Chet Holmgren (knee).",
      }
    ] satisfies NewsItem[],
  },
  nba: {
    east: [
      {
        rank: 1,
        team: "Celtics",
        record: "25-8",
        gb: "-",
        streak: "W13",
        last10: "10-0",
      },
      {
        rank: 2,
        team: "76ers",
        record: "22-12",
        gb: "3.5",
        streak: "L1",
        last10: "4-6",
      },
      {
        rank: 3,
        team: "Heat",
        record: "20-13",
        gb: "5",
        streak: "L4",
        last10: "5-5",
        heat: true,
      },
      {
        rank: 4,
        team: "Pistons",
        record: "20-13",
        gb: "5",
        streak: "W3",
        last10: "5-5",
      },
      {
        rank: 5,
        team: "Hawks",
        record: "19-13",
        gb: "5.5",
        streak: "W1",
        last10: "5-5",
      },
      {
        rank: 6,
        team: "Magic",
        record: "17-15",
        gb: "7.5",
        streak: "L1",
        last10: "6-4",
      },
      {
        rank: 7,
        team: "Knicks",
        record: "17-16",
        gb: "8",
        streak: "W2",
        last10: "5-5",
      },
      {
        rank: 8,
        team: "Cavaliers",
        record: "15-18",
        gb: "10",
        streak: "L1",
        last10: "5-5",
      },
      {
        rank: 9,
        team: "Pacers",
        record: "15-18",
        gb: "10",
        streak: "W1",
        last10: "6-4",
      },
      {
        rank: 10,
        team: "Hornets",
        record: "14-18",
        gb: "10.5",
        streak: "W5",
        last10: "9-1",
      },
      {
        rank: 11,
        team: "Raptors",
        record: "14-19",
        gb: "11",
        streak: "W2",
        last10: "4-6",
      },
      {
        rank: 12,
        team: "Bulls",
        record: "13-20",
        gb: "12",
        streak: "L3",
        last10: "4-6",
      },
      {
        rank: 13,
        team: "Nets",
        record: "12-21",
        gb: "13",
        streak: "L2",
        last10: "4-6",
      },
      {
        rank: 14,
        team: "Wizards",
        record: "12-22",
        gb: "13.5",
        streak: "L2",
        last10: "3-7",
      },
      {
        rank: 15,
        team: "Bucks",
        record: "5-29",
        gb: "20.5",
        streak: "L11",
        last10: "0-10",
        bucks: true,
      }
    ] satisfies StandingRow[],
    west: [
      {
        rank: 1,
        team: "Spurs",
        record: "29-6",
        gb: "-",
        streak: "W6",
        last10: "9-1",
      },
      {
        rank: 2,
        team: "Lakers",
        record: "25-8",
        gb: "3",
        streak: "W2",
        last10: "7-3",
      },
      {
        rank: 3,
        team: "Rockets",
        record: "22-11",
        gb: "6",
        streak: "L3",
        last10: "4-6",
      },
      {
        rank: 4,
        team: "Timberwolves",
        record: "22-12",
        gb: "6.5",
        streak: "W1",
        last10: "4-6",
      },
      {
        rank: 5,
        team: "Mavericks",
        record: "20-11",
        gb: "7",
        streak: "W5",
        last10: "8-2",
      },
      {
        rank: 6,
        team: "Grizzlies",
        record: "22-13",
        gb: "7",
        streak: "L2",
        last10: "6-4",
      },
      {
        rank: 7,
        team: "Nuggets",
        record: "18-13",
        gb: "9",
        streak: "L1",
        last10: "6-4",
      },
      {
        rank: 8,
        team: "Thunder",
        record: "19-14",
        gb: "9",
        streak: "W4",
        last10: "8-2",
      },
      {
        rank: 9,
        team: "Trail Blazers",
        record: "18-15",
        gb: "10",
        streak: "W1",
        last10: "3-7",
      },
      {
        rank: 10,
        team: "Suns",
        record: "17-16",
        gb: "11",
        streak: "W2",
        last10: "7-3",
      },
      {
        rank: 11,
        team: "Warriors",
        record: "17-17",
        gb: "11.5",
        streak: "W1",
        last10: "3-7",
      },
      {
        rank: 12,
        team: "Jazz",
        record: "9-25",
        gb: "19.5",
        streak: "L1",
        last10: "3-7",
      },
      {
        rank: 13,
        team: "Pelicans",
        record: "8-27",
        gb: "21",
        streak: "L9",
        last10: "1-9",
      },
      {
        rank: 14,
        team: "Clippers",
        record: "6-26",
        gb: "21.5",
        streak: "L3",
        last10: "1-9",
      },
      {
        rank: 15,
        team: "Kings",
        record: "4-27",
        gb: "23",
        streak: "L5",
        last10: "2-8",
      }
    ] satisfies StandingRow[],
    saturdayScores: [
      {
        matchup: "Pelicans at Pistons",
        final: "DET 115, NO 97",
        star: "Isaiah Joe 20 PTS, 4 REB, 4 AST; Bennedict Mathurin 20 PTS",
      },
      {
        matchup: "Wizards at Raptors",
        final: "TOR 113, WSH 100",
        star: "RJ Barrett 35 PTS, 5 REB, 6 AST; Jamal Shead 17 PTS, 10 AST",
      },
      {
        matchup: "Celtics at Bulls",
        final: "BOS 115, CHI 100",
        star: "Payton Pritchard 27 PTS; Paul George 25 PTS; Jayson Tatum 24 PTS, 6 REB, 10 AST",
      },
      {
        matchup: "76ers at Suns",
        final: "PHX 123, PHI 117",
        star: "Devin Booker 36 PTS; Miles Bridges 33 PTS; Jaylen Brown 36 PTS; Tyrese Maxey 34 PTS",
      },
      {
        matchup: "Knicks at Jazz",
        final: "NY 115, UTAH 111",
        star: "OG Anunoby 25 PTS, 8 REB; Jalen Brunson 23 PTS, 4 REB, 6 AST; Karl-Anthony Towns 20 PTS, 8 AST",
      },
      {
        matchup: "Rockets at Warriors",
        final: "GS 106, HOU 105",
        star: "Brandin Podziemski 26 PTS, 4 REB, 2 AST; Jabari Smith Jr. 28 PTS",
      }
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: "Devin Booker scored 36 and Miles Bridges had a season-high 33 as Phoenix beat Philadelphia 123-117. Jaylen Brown returned from a hamstring issue and scored 36, and Tyrese Maxey added 34, but LeBron James sat out to rest his back on his 42nd birthday.",
        links: [
          {
            label: "76ers-Suns recap",
            href: "https://www.espn.com/nba/recap?gameId=401910223",
          },
          {
            label: "VJ Edgecombe dunk",
            href: "https://www.espn.com/video/clip/_/id/50925744/vj-edgecombe-throws-big-dunk-vs-phoenix-suns",
          }
        ],
      },
      {
        text: "Boston made it 13 straight wins, beating Chicago 115-100. Payton Pritchard scored 27 off the bench, Paul George added 25, and Jayson Tatum had 24 points and 10 assists.",
        links: [
          {
            label: "Celtics-Bulls recap",
            href: "https://www.espn.com/nba/recap?gameId=401910222",
          },
          {
            label: "Pritchard three-pointer",
            href: "https://www.espn.com/video/clip/_/id/50925102/payton-pritchard-knocks-3-pointer",
          }
        ],
      },
      {
        text: "RJ Barrett scored a season-high 35 points as Toronto beat Washington 113-100. Jamal Shead added 17 points and 10 assists.",
        links: [
          {
            label: "Wizards-Raptors recap",
            href: "https://www.espn.com/nba/recap?gameId=401910221",
          },
          {
            label: "RJ Barrett dunk",
            href: "https://www.espn.com/video/clip/_/id/50925695/rj-barrett-gets-beautiful-dunk",
          }
        ],
      },
      {
        text: "New York rallied with a 13-0 fourth-quarter run to beat Utah 115-111. OG Anunoby led the Knicks with 25 points, and Jalen Brunson added 23.",
        links: [
          {
            label: "Knicks-Jazz recap",
            href: "https://www.espn.com/nba/recap?gameId=401910224",
          }
        ],
      },
      {
        text: "Golden State edged Houston 106-105 when Jabari Smith Jr.'s shot at the buzzer missed. Smith still scored 28. Brandin Podziemski scored 26 with six threes before leaving with a left hip issue.",
        links: [
          {
            label: "Rockets-Warriors highlights",
            href: "https://www.espn.com/video/clip/_/id/50927331/game-highlights",
          },
          {
            label: "Rockets-Warriors recap",
            href: "https://www.espn.com/nba/recap?gameId=401910225",
          }
        ],
      },
      {
        text: "Isaiah Joe led Detroit with 20 points as the Pistons beat New Orleans 115-97, handing the Pelicans their ninth straight loss.",
        links: [
          {
            label: "Pelicans-Pistons highlights",
            href: "https://www.espn.com/video/clip/_/id/50925843/game-highlights",
          },
          {
            label: "Pelicans-Pistons recap",
            href: "https://www.espn.com/nba/recap?gameId=401910220",
          }
        ],
      }
    ] satisfies NewsItem[],
    lastNightScorers: [
      {
        name: "Jaylen Brown",
        team: "PHI",
        value: 36,
        unit: "PTS",
        note: "Plus 6 REB and 3 AST in a 123-117 loss at Phoenix",
      },
      {
        name: "Devin Booker",
        team: "PHX",
        value: 36,
        unit: "PTS",
        note: "Plus 6 AST and 1 REB in a 123-117 win vs Philadelphia",
      },
      {
        name: "RJ Barrett",
        team: "TOR",
        value: 35,
        unit: "PTS",
        note: "Season high in a 113-100 win vs Washington",
      },
      {
        name: "Tyrese Maxey",
        team: "PHI",
        value: 34,
        unit: "PTS",
        note: "Plus 5 REB and 8 AST in a 123-117 loss at Phoenix",
      },
      {
        name: "Miles Bridges",
        team: "PHX",
        value: 33,
        unit: "PTS",
        note: "Season high in a 123-117 win vs Philadelphia",
      }
    ] satisfies ScorerRow[],
    seasonLeaders: [
      {
        name: "Luka Doncic",
        team: "LAL",
        value: 36.2,
        unit: "PPG",
        note: "40 PTS, 10 AST Tuesday vs Houston",
      },
      {
        name: "Victor Wembanyama",
        team: "SA",
        value: 31.7,
        unit: "PPG",
        note: "25 PTS, 9 REB, 7 BLK Tuesday at Memphis",
      },
      {
        name: "Shai Gilgeous-Alexander",
        team: "OKC",
        value: 31.0,
        unit: "PPG",
        note: "40 PTS, 9 AST Tuesday vs Milwaukee",
      },
      {
        name: "Cooper Flagg",
        team: "DAL",
        value: 28.0,
        unit: "PPG",
        note: "39 PTS, 11 REB, 10 AST Tuesday vs Miami",
      },
      {
        name: "Jayson Tatum",
        team: "BOS",
        value: 27.6,
        unit: "PPG",
        note: "24 PTS, 6 REB, 10 AST Wednesday at Chicago",
      }
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: "Giannis Antetokounmpo",
        team: "MIA",
        ppg: 26.7,
        rpg: 12.2,
        apg: 5.1,
        latest: "Tue: 12 PTS, 9 REB, 4 AST in a 115-99 loss at Dallas. Next: Thursday at Oklahoma City, 8:00 PM ET.",
        featured: true,
      },
      {
        name: "Luka Doncic",
        team: "LAL",
        ppg: 36.2,
        rpg: 6.3,
        apg: 7.9,
        latest: "Tue: 40 PTS, 3 REB, 10 AST in a 131-113 win vs Houston. Lakers play at New Orleans today, 8:00 PM ET.",
      },
      {
        name: "Stephen Curry",
        team: "GS",
        ppg: 28.4,
        rpg: 4.1,
        apg: 3.9,
        latest: "Missed Wednesday vs Houston, his second straight game out with a bone bruise in his right knee. Last played Sunday: 23 PTS, 8 REB, 4 AST vs Minnesota.",
      },
      {
        name: "Shai Gilgeous-Alexander",
        team: "OKC",
        ppg: 31.0,
        rpg: 4.1,
        apg: 5.3,
        latest: "Tue: 40 PTS, 2 REB, 9 AST in a 116-104 win vs Milwaukee. Thunder host the Heat today, 8:00 PM ET.",
      },
      {
        name: "Jayson Tatum",
        team: "BOS",
        ppg: 27.6,
        rpg: 6.9,
        apg: 6.9,
        latest: "Wed: 24 PTS, 6 REB, 10 AST in a 115-100 win at Chicago. Boston has won 13 straight.",
      },
      {
        name: "Victor Wembanyama",
        team: "SA",
        ppg: 31.7,
        rpg: 12.5,
        apg: 2.9,
        latest: "Tue: 25 PTS, 9 REB, 4 AST, 7 BLK in a 123-104 win at Memphis. Spurs play at Charlotte today, 1:00 PM ET.",
      },
      {
        name: "LeBron James",
        team: "PHI",
        ppg: 18.0,
        rpg: 6.8,
        apg: 6.7,
        latest: "Sat out Wednesday at Phoenix to rest his back, on his 42nd birthday. Last played Tuesday: 16 PTS, 10 REB, 11 AST in a 128-85 win at Sacramento.",
      },
      {
        name: "Nikola Jokic",
        team: "DEN",
        ppg: 23.5,
        rpg: 9.9,
        apg: 8.9,
        latest: "Mon: 32 PTS, 7 REB, 2 AST in a 113-101 loss vs Minnesota. Nuggets play at Minnesota today, 4:00 PM ET.",
      },
      {
        name: "Jalen Brunson",
        team: "NY",
        ppg: 25.7,
        rpg: 3.0,
        apg: 6.1,
        latest: "Wed: 23 PTS, 4 REB, 6 AST in a 115-111 win at Utah. Knicks play at Phoenix today, 9:00 PM ET.",
      }
    ] satisfies StarWatchRow[],
    injuries: [
      {
        player: "LeBron James (PHI)",
        status: "QUESTIONABLE",
        detail: "Day-to-day, back; sat out Wednesday at Phoenix",
      },
      {
        player: "Joel Embiid (PHI)",
        status: "QUESTIONABLE",
        detail: "Day-to-day, ankle; sat out Wednesday at Phoenix",
      },
      {
        player: "Stephen Curry (GS)",
        status: "QUESTIONABLE",
        detail: "Day-to-day, right knee bone bruise; Steve Kerr said a return Saturday vs Brooklyn is possible",
      },
      {
        player: "Brandin Podziemski (GS)",
        status: "QUESTIONABLE",
        detail: "Day-to-day; left Wednesday's game with a left hip issue and will undergo an MRI",
      },
      {
        player: "Chet Holmgren (OKC)",
        status: "OUT",
        detail: "Right knee; out Thursday vs Miami",
      },
      {
        player: "Cooper Flagg (DAL)",
        status: "QUESTIONABLE",
        detail: "Day-to-day, right arm; X-rays were negative after Tuesday's game vs Miami",
      },
      {
        player: "Anthony Edwards (MIN)",
        status: "OUT",
        detail: "Right knee surgery; aiming for a mid-to-late January return",
      },
      {
        player: "Scottie Barnes (TOR)",
        status: "OUT",
        detail: "Right knee strain; resumed on-court work and will be re-evaluated in one week",
      },
      {
        player: "Kyrie Irving (DAL)",
        status: "OUT",
        detail: "Left knee injury management; was out Tuesday vs Miami",
      }
    ] satisfies InjuryRow[],
    todayGames: [
      {
        time: "1:00 PM",
        matchup: "Spurs at Hornets · NBA TV",
      },
      {
        time: "3:00 PM",
        matchup: "Bucks at Hawks · League Pass",
      },
      {
        time: "3:00 PM",
        matchup: "Clippers at Cavaliers · League Pass",
      },
      {
        time: "3:00 PM",
        matchup: "Magic at Pacers · League Pass",
      },
      {
        time: "4:00 PM",
        matchup: "Nuggets at Timberwolves · Prime Video",
      },
      {
        time: "6:00 PM",
        matchup: "Nets at Kings · League Pass",
      },
      {
        time: "8:00 PM",
        matchup: "Lakers at Pelicans · League Pass",
      },
      {
        time: "8:00 PM",
        matchup: "Heat at Thunder · League Pass",
      },
      {
        time: "9:00 PM",
        matchup: "Knicks at Suns · NBA TV",
      }
    ],
  },
  cfb: {
    games: [
      {
        round: "CFP Quarterfinal, Fiesta Bowl (Wed)",
        final: "Utah 35, Miami 18",
        story: "Devon Dampier threw two TD passes and ran for another as 14-0 Utah rallied from a 10-7 halftime deficit to reach the semifinals",
      },
      {
        round: "Gator Bowl (Wed)",
        final: "Auburn 61, Louisville 17",
        story: "Byrum Brown accounted for 383 yards and 5 TDs; Rayshawn Pleasant returned a kickoff 100 yards for a TD",
      },
      {
        round: "Music City Bowl (Wed)",
        final: "Penn State 27, Kentucky 20",
        story: "Backup QB Alex Manske threw a late TD pass, and Penn State forced 3 second-half turnovers in a comeback win",
      },
      {
        round: "Alamo Bowl (Tue)",
        final: "Oregon 38, Houston 16",
        story: "Dylan Raiola threw for 292 yards and a touchdown",
      },
      {
        round: "Pop-Tarts Bowl (Tue)",
        final: "Oklahoma State 44, Clemson 21",
        story: "Oklahoma State is now 9-4; Clemson is now 8-5",
      },
      {
        round: "Birmingham Bowl (Tue)",
        final: "South Carolina 35, East Carolina 27",
        story: "LaNorris Sellers passed for 258 yards and a TD and ran for 85 yards and a score",
      }
    ] satisfies CfbGame[],
    quarterfinals: [
      "Utah beat Miami 35-18 (Dec 30)",
      "Iowa vs Notre Dame (Jan 1, 12:00 PM ET, TNT)",
      "BYU vs Georgia (Jan 1, 4:00 PM ET, ABC/ESPN)",
      "Texas vs Wake Forest (Jan 1, 8:00 PM ET, ESPN)"
    ],
    byes: "Utah plays the winner of Iowa vs Notre Dame in the Jan. 15 Sugar Bowl semifinal. Georgia is No. 1 and Utah No. 2 in the AP poll and CFP rankings ESPN lists from Dec. 6. Today: ReliaQuest Bowl, Florida vs Nebraska, 12:00 PM ET on ESPN; Sun Bowl, SMU vs UCLA, 2:00 PM ET on CBS; Las Vegas Bowl, USC vs Ole Miss, 3:45 PM ET on ESPN; Texas Bowl, Baylor vs Missouri, 7:30 PM ET on ESPN. No CFP games today; three quarterfinals are Friday.",
    links: [
      {
        label: "Miami-Utah recap",
        href: "https://www.espn.com/college-football/recap?gameId=401874299",
      },
      {
        label: "Morgan Scalley leads Utah into CFP semis",
        href: "https://www.espn.com/college-football/story/_/id/50927494/morgan-scalley-leads-utah-miami-cfp-semifinals",
      },
      {
        label: "Mario Cristobal on Miami's exit",
        href: "https://www.espn.com/college-football/story/_/id/50927376/mario-cristobal-cfp-exit-hurts-miami-future-bright",
      },
      {
        label: "Louisville-Auburn highlights",
        href: "https://www.espn.com/video/clip/_/id/50922051/full-highlights",
      },
      {
        label: "Penn State-Kentucky recap",
        href: "https://www.espn.com/college-football/recap?gameId=401874428",
      }
    ] satisfies LinkRef[],
  },
  nfl: {
    weekLabel: "Week 16",
    games: [
      {
        date: "Mon, Dec 28",
        matchup: "Giants at Lions",
        final: "DET 17, NYG 10",
        note: "Jahmyr Gibbs ran for 94 yards and 2 TDs",
      },
      {
        date: "Sun, Dec 27",
        matchup: "Patriots at Jets",
        final: "NYJ 34, NE 0",
        note: "Cade Klubnik stepped in after Geno Smith injured his knee",
      },
      {
        date: "Sun, Dec 27",
        matchup: "49ers at Chiefs",
        final: "KC 20, SF 9",
        note: "Patrick Mahomes threw 2 TD passes",
      },
      {
        date: "Sun, Dec 27",
        matchup: "Jaguars at Cowboys",
        final: "JAX 30, DAL 24",
        note: "Trevor Lawrence threw 2 TD passes in his return",
      },
      {
        date: "Sun, Dec 27",
        matchup: "Panthers at Steelers",
        final: "CAR 16, PIT 6",
        note: "Carolina's defense made life miserable for Steelers QB Will Howard",
      },
      {
        date: "Sun, Dec 27",
        matchup: "Buccaneers at Falcons",
        final: "TB 26, ATL 9",
        note: "Baker Mayfield completed his first 14 passes",
      },
      {
        date: "Sun, Dec 27",
        matchup: "Browns at Ravens",
        final: "BAL 23, CLE 20 (OT)",
        note: "Baltimore ended a nine-game winless skid",
      },
      {
        date: "Sun, Dec 27",
        matchup: "Cardinals at Saints",
        final: "NO 41, ARI 16",
        note: "Spencer Rattler threw for 293 yards and 3 TDs",
      },
      {
        date: "Sun, Dec 27",
        matchup: "Chargers at Dolphins",
        final: "LAC 22, MIA 20",
        note: "Los Angeles found a way to win at the end",
      },
      {
        date: "Sun, Dec 27",
        matchup: "Titans at Raiders",
        final: "LV 16, TEN 10",
        note: "Fernando Mendoza threw for 241 yards",
      }
    ] satisfies NflGame[],
    notes: [
      {
        text: "Week 17 opens tonight: Baltimore (5-9-1) at Cincinnati (10-5), 8:15 PM ET on Prime Video. A Cincinnati win would clinch the Bengals' first AFC North title since 2022.",
        links: [
          {
            label: "Ravens-Bengals preview",
            href: "https://www.espn.com/nfl/game/_/gameId/401873156/ravens-bengals",
          }
        ],
      },
      {
        text: "No NFL games Wednesday. Week 16 ended Monday with Detroit beating the Giants 17-10. Jahmyr Gibbs ran for 94 yards and two touchdowns. Detroit is 12-3 and has won four straight.",
        links: [
          {
            label: "Giants-Lions recap",
            href: "https://www.espn.com/nfl/recap?gameId=401873155",
          },
          {
            label: "Jahmyr Gibbs touchdown",
            href: "https://www.espn.com/video/clip/_/id/50905854/jahmyr-gibbs-blows-giants-defense-second-td",
          }
        ],
      },
      {
        text: "The 49ers lead the NFL with 10 Pro Bowl picks, nine of them NFC starters. Seven teams, including the Panthers and Patriots, had no selections.",
        links: [
          {
            label: "Pro Bowl story",
            href: "https://www.espn.com/nfl/story/_/id/50925986/49ers-lead-nfl-10-pro-bowl-picks-bengals-land-seven",
          }
        ],
      },
      {
        text: "Season stats: Jordan Love leads in passing yards with 4,147; Joe Burrow is second with 4,133 and leads with 36 TD passes. Jahmyr Gibbs leads in rushing with 1,564 yards and 20 TDs, and Jaxon Smith-Njigba leads in receiving with 1,734 yards.",
      },
      {
        text: "Injuries: J.J. McCarthy is out with a fractured right thumb. Lions safety Brian Branch is questionable with a concussion and missed Wednesday's walkthrough. Jahmyr Gibbs is listed as active and was not on Wednesday's injury report. Jets QB Geno Smith is questionable with a left knee MCL sprain. Ravens safety Kyle Hamilton (groin) and cornerback Marlon Humphrey (neck) are out for tonight's game.",
      },
      {
        text: "AFC seeds: Bills 13-2, Broncos 11-4, Jaguars 11-4, Bengals 10-5, Chiefs 10-5. NFC seeds: 49ers 13-2, Bears 12-3, Panthers 9-6, Giants 8-6-1, Lions 12-3.",
      }
    ] satisfies NewsItem[],
    today: [
      {
        time: "8:15 PM",
        detail: "Ravens at Bengals · Prime Video",
      }
    ],
    topSeeds: {
      afc: [
        {
          team: "Bills",
          record: "13-2",
        },
        {
          team: "Broncos",
          record: "11-4",
        },
        {
          team: "Jaguars",
          record: "11-4",
        }
      ],
      nfc: [
        {
          team: "49ers",
          record: "13-2",
        },
        {
          team: "Bears",
          record: "12-3",
        },
        {
          team: "Panthers",
          record: "9-6",
        }
      ],
    },
  },
  canes: {
    lastGame: {
      headline: "Hurricanes 7, Penguins 4",
      when: "Tuesday, Dec 29 at Pittsburgh",
      recap: "Carolina did not play Wednesday. On Tuesday, Seth Jarvis scored twice, and Taylor Hall's third-period goal put Carolina ahead to stay in a 7-4 win at Pittsburgh. K'Andre Miller, William Carrier, Alexander Nikishin and Andrei Svechnikov also scored. Sebastian Aho, Jackson Blake, Sean Walker and Nikolaj Ehlers had two assists each. Brandon Bussi made 17 saves on 21 shots. Carolina scored four goals in the first period and three in the third and has won three straight.",
      links: [
        {
          label: "Read the recap",
          href: "https://www.espn.com/nhl/recap?gameId=401893023",
        },
        {
          label: "Hurricanes-Penguins highlights",
          href: "https://www.espn.com/video/clip/_/id/50915898/game-highlights",
        },
        {
          label: "Seth Jarvis goal",
          href: "https://www.espn.com/video/clip/_/id/50914669/seth-jarvis-tallies-goal-vs-penguins",
        }
      ] satisfies LinkRef[],
    },
    record: "30-6-3",
    points: 63,
    standing: "1st in the East with 63 points, and the NHL points leader. Edmonton is next with 62. Carolina leads the NHL with 164 goals (4.2 per game).",
    last10: "8-2-0",
    recent: [
      "W 7-4 at Pittsburgh (Dec 29)",
      "W 6-2 vs Tampa Bay (Dec 28)",
      "W 8-2 vs Pittsburgh (Dec 26)"
    ],
    leader: {
      name: "Sebastian Aho",
      line: "20 goals and 32 assists this season; two assists Tuesday at Pittsburgh",
    },
    injuries: [
      "ESPN's NHL injury report Thursday morning does not list the Carolina Hurricanes; the preview for today's game also lists no Carolina injuries"
    ],
    nextGame: "Thursday at Detroit, 2:00 PM ET",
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
