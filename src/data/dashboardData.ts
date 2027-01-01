/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Friday, January 1, 2027 morning briefing (ESPN).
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
    dateLabel: "Friday, January 1, 2027",
    dateShort: "Fri, Jan 1, 2027",
    timezoneNote: "All times Eastern (ET)",
    greeting: "Happy New Year, Parks! The Heat fought hard in OKC but lost 114-109, so Miami is 20-14 and riding a five-game skid. Giannis still went off for 27 points, 13 rebounds and 8 assists. The Heat are off today and play Saturday at New Orleans, 7:00 PM ET. The Canes stayed hot, winning 5-3 at Detroit for their fourth straight W, and they still lead the NHL with 65 points. Three CFP quarterfinals are today. Let's go!",
    sourceNote: "Scores, stats, schedules, standings, and injuries from ESPN, pulled Friday morning. Season averages for players who played Thursday are calculated from ESPN game logs when the season-summary page had not updated. Injury statuses can change before tip.",
  },
  snapshot: [
    {
      label: "Today",
      value: "Fri, Jan 1",
      hint: "2027 · ET",
    },
    {
      label: "Heat",
      value: "20-14",
      hint: "5th in East · Lost 114-109 at Oklahoma City · Next: Sat 7:00 PM ET at Pelicans",
    },
    {
      label: "Giannis",
      value: "27 PTS / 13 REB / 8 AST",
      hint: "Thursday at Oklahoma City · Next: Saturday at New Orleans",
    },
    {
      label: "Canes",
      value: "31-6-3",
      hint: "Won 5-3 at Detroit · Next: Sat 7:00 PM ET vs Predators",
    }
  ] satisfies SnapshotChip[],
  watchList: [
    {
      time: "12:00 PM",
      sport: "CFB",
      title: "CFP Quarterfinal, Cotton Bowl: Iowa vs Notre Dame",
      detail: "TNT",
    },
    {
      time: "2:00 PM",
      sport: "NHL",
      title: "Panthers at Predators",
      detail: "ESPN+",
    },
    {
      time: "4:00 PM",
      sport: "CFB",
      title: "CFP Quarterfinal, Peach Bowl: BYU vs Georgia",
      detail: "ABC/ESPN",
    },
    {
      time: "5:00 PM",
      sport: "NBA",
      title: "Spurs at Wizards",
      detail: "NBA TV",
    },
    {
      time: "7:30 PM",
      sport: "NBA",
      title: "Magic at Pistons",
      detail: "TV not listed",
    },
    {
      time: "7:30 PM",
      sport: "NBA",
      title: "Clippers at Raptors",
      detail: "League Pass",
    },
    {
      time: "8:00 PM",
      sport: "NBA",
      title: "76ers at Bucks",
      detail: "League Pass",
    },
    {
      time: "8:00 PM",
      sport: "CFB",
      title: "CFP Quarterfinal, Rose Bowl: Texas vs Wake Forest",
      detail: "ESPN",
    },
    {
      time: "8:30 PM",
      sport: "NBA",
      title: "Mavericks at Rockets",
      detail: "NBA TV",
    },
    {
      time: "9:30 PM",
      sport: "NBA",
      title: "Celtics at Jazz",
      detail: "League Pass",
    }
  ] satisfies WatchItem[],
  heat: {
    record: "20-14",
    eastRank: "5th in the East",
    gb: "5.5 GB of Boston",
    last10: "4-6",
    streak: "L5",
    home: "13-5",
    road: "7-9",
    homeWinStreak: 0,
    ppg: 116.8,
    ppgRank: "3rd in NBA",
    oppPpg: 117.4,
    vsEast: "13-7",
    lastGame: {
      headline: "Thunder 114, Heat 109",
      when: "Thursday, Dec 31 at Oklahoma City",
      recap: "Shai Gilgeous-Alexander scored 40 points, including 14 in the fourth quarter, and Oklahoma City held on to beat Miami 114-109. It was his second straight 40-point game, and he made 14 of 16 free throws. Jared McCain scored 24, and Kenrich Williams added 14 while going 4-of-4 from three. Giannis Antetokounmpo led Miami with 27 points, 13 rebounds and 8 assists. Bam Adebayo scored 18, and Ryan Conwell came off the bench for 17. Miami led 87-86 after three quarters. McCain hit back-to-back threes to make it 110-104 with 2:02 left. Klay Thompson hit a three and Davion Mitchell made two free throws to cut it to 110-109. Gilgeous-Alexander answered with a floater, and Miami was called for a five-second violation on the inbound. Miami shot 37-of-75 from the field and 15-of-33 from three, with 40 rebounds, 24 assists and 16 turnovers. Oklahoma City shot 37-of-84 and 18-of-39 from three, with 37 rebounds and 10 turnovers. The Heat have lost five straight.",
      voice: "Tough one in OKC. Giannis dropped 27, 13 and 8, Bam had 18, and Conwell popped for 17 off the bench, but SGA scored 40 again and the Thunder won 114-109. Miami led after three, then couldn't finish it. That's five losses in a row. Next up: Saturday at New Orleans, 7:00 PM ET.",
      links: [
        {
          label: "Read the recap",
          href: "https://www.espn.com/nba/recap?gameId=401910233",
        },
        {
          label: "Box score",
          href: "https://www.espn.com/nba/boxscore/_/gameId/401910233",
        },
        {
          label: "Bam Adebayo alley-oop",
          href: "https://www.espn.com/video/clip/_/id/50934109/bam-adebayo-elevates-alley-oop-dunk",
        },
        {
          label: "Ryan Conwell three",
          href: "https://www.espn.com/video/clip/_/id/50934790/ryan-conwell-drains-3-pointer-vs-oklahoma-city-thunder",
        },
        {
          label: "Klay Thompson three",
          href: "https://www.espn.com/video/clip/_/id/50935114/klay-thompson-buries-trey-vs-oklahoma-city-thunder",
        }
      ] satisfies LinkRef[],
    },
    recentGames: [
      {
        date: "Thu, Dec 31",
        opponent: "at Thunder",
        result: "L",
        score: "109-114",
        note: "Giannis 27 PTS, 13 REB, 8 AST; Adebayo 18; Conwell 17; Mitchell 12 & 7 AST; Gilgeous-Alexander 40",
      },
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
      }
    ] satisfies HeatGame[],
    players: [
      {
        name: "Giannis Antetokounmpo",
        gp: 32,
        ppg: 26.7,
        rpg: 12.3,
        apg: 5.2,
        fgPct: 58.3,
        featured: true,
      },
      {
        name: "Bam Adebayo",
        gp: 34,
        ppg: 19.3,
        rpg: 8.4,
        apg: 3.4,
        fgPct: 51.1,
      },
      {
        name: "Davion Mitchell",
        gp: 33,
        ppg: 14.6,
        rpg: 2.6,
        apg: 8.5,
        fgPct: 49.6,
      },
      {
        name: "Klay Thompson",
        gp: 33,
        ppg: 13.7,
        rpg: 1.9,
        apg: 2.0,
        fgPct: 41.5,
      },
      {
        name: "Pelle Larsson",
        gp: 30,
        ppg: 10.9,
        rpg: 3.1,
        apg: 2.8,
        fgPct: 50.5,
      },
      {
        name: "Ryan Conwell",
        gp: 32,
        ppg: 8.2,
        rpg: 1.7,
        apg: 1.5,
        fgPct: 39.8,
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
        name: "Bobby Portis",
        gp: 33,
        ppg: 7.1,
        rpg: 5.1,
        apg: 1.1,
        fgPct: 37.4,
      }
    ] satisfies PlayerAverage[],
    injuries: [
      {
        player: "Tim Hardaway Jr.",
        status: "QUESTIONABLE",
        detail: "Day-to-day, illness; listed out for Thursday at Oklahoma City and did not play",
      }
    ],
    injuryNote: "ESPN's NBA injury report Friday morning lists one Miami player: Tim Hardaway Jr., day-to-day with an illness. He was listed out Thursday at Oklahoma City and did not play.",
    upcoming: [
      {
        date: "Sat, Jan 2",
        time: "7:00 PM",
        opponent: "at New Orleans Pelicans (8-28)",
        tv: "League Pass / GCSEN",
        featured: true,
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
        opponent: "at Brooklyn Nets (13-21)",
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
        opponent: "vs New Orleans Pelicans (8-28)",
        tv: "GCSEN",
      },
      {
        date: "Tue, Jan 12",
        time: "7:30 PM",
        opponent: "vs Brooklyn Nets (13-21)",
        tv: "DAZN (YES)",
      }
    ] satisfies UpcomingGame[],
    news: [
      {
        text: "Miami is off Friday. The next game is Saturday at New Orleans, 7:00 PM ET. The Pelicans are 8-28 and have lost 10 straight.",
      },
      {
        text: "Shai Gilgeous-Alexander scored 40 for the second straight game. Jared McCain added 24, including back-to-back threes that made it 110-104 late.",
        links: [
          {
            label: "Heat-Thunder recap",
            href: "https://www.espn.com/nba/recap?gameId=401910233",
          }
        ],
      },
      {
        text: "Ryan Conwell scored 17 off the bench on 6-of-8 shooting, including 4-of-6 from three. Pelle Larsson and Myron Gardner scored 11 each, and Davion Mitchell had 12 points and 7 assists.",
      },
      {
        text: "Tim Hardaway Jr. is day-to-day with an illness. He did not play Thursday.",
      },
      {
        text: "Miami has lost five straight. The Heat are scoring 116.8 points per game, 3rd in the NBA behind Houston (117.2) and the Lakers (116.9), and allowing 117.4.",
      },
      {
        text: "Quarter scores at Oklahoma City: Miami 24, 30, 33, 22; Oklahoma City 23, 33, 30, 28. Miami shot 49% from the field and 45% from three, but Oklahoma City shot 18-of-39 from deep.",
      }
    ] satisfies NewsItem[],
    eastContext: "Heat are 5th in the East at 20-14, 5.5 games behind the 25-8 Celtics. Philadelphia is 2nd at 22-12. Atlanta is 3rd and Detroit is 4th, both 20-13. Miami's last 10: 4-6. Streak: L5. Boston plays at Utah tonight, 9:30 PM ET.",
  },
  giannis: {
    name: "Giannis Antetokounmpo",
    teamLine: "Miami Heat · No. 7",
    nextGame: "Saturday at New Orleans, 7:00 PM ET",
    averages: {
      ppg: 26.7,
      ppgRank: "through 32 games",
      rpg: 12.3,
      rpgRank: "through 32 games",
      apg: 5.2,
      fgPct: 58.3,
      tpPct: 31.9,
      ftPct: 60.5,
      spg: 1.0,
      bpg: 1.3,
      doubleDoubles: 22,
      tripleDoubles: 3,
      games: 32,
    },
    lastFive: [
      {
        date: "Thu, Dec 31",
        opp: "at OKC",
        result: "L",
        pts: 27,
        reb: 13,
        ast: 8,
        fg: "8-18",
      },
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
      }
    ] satisfies GiannisGame[],
    notes: [
      {
        text: "Thursday at Oklahoma City: 27 points, 13 rebounds, 8 assists, 8-of-18 shooting, 1-of-2 from three, 10-of-16 from the line, 1 block, 5 turnovers, 33 minutes.",
        links: [
          {
            label: "Heat-Thunder recap",
            href: "https://www.espn.com/nba/recap?gameId=401910233",
          },
          {
            label: "Box score",
            href: "https://www.espn.com/nba/boxscore/_/gameId/401910233",
          }
        ],
      },
      {
        text: "Over his last five games he is averaging 23.0 points, 9.6 rebounds and 4.2 assists. The Heat went 0-5 in that stretch.",
      },
      {
        text: "He has 11 games with 30 or more points this season, plus 22 double-doubles and 3 triple-doubles.",
      },
      {
        text: "Season line through 32 games: 26.7 PPG, 12.3 RPG, 5.2 APG, 58.3% from the field.",
      },
      {
        text: "Next game: Saturday at New Orleans, 7:00 PM ET. Miami is off Friday.",
      }
    ] satisfies NewsItem[],
  },
  nba: {
    east: [
      { rank: 1, team: "Celtics", record: "25-8", gb: "-", streak: "W13", last10: "10-0" },
      { rank: 2, team: "76ers", record: "22-12", gb: "3.5", streak: "L1", last10: "4-6" },
      { rank: 3, team: "Hawks", record: "20-13", gb: "5", streak: "W2", last10: "6-4" },
      { rank: 4, team: "Pistons", record: "20-13", gb: "5", streak: "W3", last10: "5-5" },
      { rank: 5, team: "Heat", record: "20-14", gb: "5.5", streak: "L5", last10: "4-6", heat: true },
      { rank: 6, team: "Magic", record: "18-15", gb: "7", streak: "W1", last10: "6-4" },
      { rank: 7, team: "Knicks", record: "17-17", gb: "8.5", streak: "L1", last10: "4-6" },
      { rank: 8, team: "Cavaliers", record: "16-18", gb: "9.5", streak: "W1", last10: "6-4" },
      { rank: 9, team: "Pacers", record: "15-19", gb: "10.5", streak: "L1", last10: "6-4" },
      { rank: 10, team: "Hornets", record: "14-19", gb: "11", streak: "L1", last10: "8-2" },
      { rank: 11, team: "Raptors", record: "14-19", gb: "11", streak: "W2", last10: "4-6" },
      { rank: 12, team: "Bulls", record: "13-20", gb: "12", streak: "L3", last10: "4-6" },
      { rank: 13, team: "Nets", record: "13-21", gb: "12.5", streak: "W1", last10: "5-5" },
      { rank: 14, team: "Wizards", record: "12-22", gb: "13.5", streak: "L2", last10: "3-7" },
      { rank: 15, team: "Bucks", record: "5-30", gb: "21", streak: "L12", last10: "0-10", bucks: true }
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: "Spurs", record: "30-6", gb: "-", streak: "W7", last10: "9-1" },
      { rank: 2, team: "Lakers", record: "26-8", gb: "3", streak: "W3", last10: "8-2" },
      { rank: 3, team: "Rockets", record: "22-11", gb: "6.5", streak: "L3", last10: "4-6" },
      { rank: 4, team: "Mavericks", record: "20-11", gb: "7.5", streak: "W5", last10: "8-2" },
      { rank: 5, team: "Timberwolves", record: "22-13", gb: "7.5", streak: "L1", last10: "4-6" },
      { rank: 6, team: "Grizzlies", record: "22-13", gb: "7.5", streak: "L2", last10: "6-4" },
      { rank: 7, team: "Nuggets", record: "19-13", gb: "9", streak: "W1", last10: "7-3" },
      { rank: 8, team: "Thunder", record: "20-14", gb: "9", streak: "W5", last10: "8-2" },
      { rank: 9, team: "Trail Blazers", record: "18-15", gb: "10.5", streak: "W1", last10: "3-7" },
      { rank: 10, team: "Suns", record: "18-16", gb: "11", streak: "W3", last10: "8-2" },
      { rank: 11, team: "Warriors", record: "17-17", gb: "12", streak: "W1", last10: "3-7" },
      { rank: 12, team: "Jazz", record: "9-25", gb: "20", streak: "L1", last10: "3-7" },
      { rank: 13, team: "Pelicans", record: "8-28", gb: "22", streak: "L10", last10: "0-10" },
      { rank: 14, team: "Clippers", record: "6-27", gb: "22.5", streak: "L4", last10: "1-9" },
      { rank: 15, team: "Kings", record: "4-28", gb: "24", streak: "L6", last10: "2-8" }
    ] satisfies StandingRow[],
    saturdayScores: [
      { matchup: "Heat at Thunder", final: "OKC 114, MIA 109", star: "Shai Gilgeous-Alexander 40 PTS, 7 AST; Giannis Antetokounmpo 27 PTS, 13 REB, 8 AST" },
      { matchup: "Spurs at Hornets", final: "SA 115, CHA 93", star: "Victor Wembanyama 31 PTS, 13 REB, 4 BLK; Stephon Castle 28 PTS, 14 AST" },
      { matchup: "Bucks at Hawks", final: "ATL 128, MIL 111", star: "Nickeil Alexander-Walker 32 PTS, 9 AST; Kel'el Ware 29 PTS, 13 REB" },
      { matchup: "Clippers at Cavaliers", final: "CLE 135, LAC 123", star: "Donovan Mitchell 42 PTS, 9 AST; Darius Garland 23 PTS" },
      { matchup: "Magic at Pacers", final: "ORL 135, IND 110", star: "Desmond Bane 22 PTS; Nikola Vucevic 13 PTS, 9 REB" },
      { matchup: "Nuggets at Timberwolves", final: "DEN 123, MIN 114", star: "Jamal Murray 32 PTS, 8 AST; Nikola Jokic 19 PTS, 10 REB" },
      { matchup: "Nets at Kings", final: "BKN 129, SAC 105", star: "Trey Murphy III 23 PTS; Zach LaVine 29 PTS" },
      { matchup: "Lakers at Pelicans", final: "LAL 116, NO 111", star: "Luka Doncic 36 PTS, 8 REB, 11 AST; Austin Reaves 33 PTS" },
      { matchup: "Knicks at Suns", final: "PHX 121, NY 102", star: "Devin Booker 37 PTS, 6 REB, 9 AST; Karl-Anthony Towns 24 PTS, 20 REB" }
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: "Donovan Mitchell scored a season-high 42 points with 9 assists as Cleveland beat the Clippers 135-123.",
        links: [
          { label: "Cavaliers-Clippers recap", href: "https://www.espn.com/nba/recap?gameId=401910228" }
        ],
      },
      {
        text: "Luka Doncic had 36 points, 8 rebounds and 11 assists, and Austin Reaves scored 33, as the Lakers held off New Orleans 116-111. The Pelicans have lost 10 straight.",
        links: [
          { label: "Lakers-Pelicans highlights", href: "https://www.espn.com/video/clip/_/id/50935193/game-highlights" },
          { label: "Lakers-Pelicans recap", href: "https://www.espn.com/nba/recap?gameId=401910232" }
        ],
      },
      {
        text: "Devin Booker scored 37 points with 9 assists as Phoenix beat New York 121-102.",
        links: [
          { label: "Knicks-Suns highlights", href: "https://www.espn.com/video/clip/_/id/50935493/game-highlights" },
          { label: "Knicks-Suns recap", href: "https://www.espn.com/nba/recap?gameId=401910234" }
        ],
      },
      {
        text: "Victor Wembanyama scored 31 points with 13 rebounds and 4 blocks as San Antonio beat Charlotte 115-93 for its seventh straight win.",
        links: [
          { label: "Wembanyama jam", href: "https://www.espn.com/video/clip/_/id/50931167/victor-wembanyama-elevates-jam" },
          { label: "Spurs-Hornets recap", href: "https://www.espn.com/nba/recap?gameId=401910226" }
        ],
      },
      {
        text: "Jamal Murray scored 32 as Denver beat Minnesota 123-114. Atlanta beat Milwaukee 128-111, sending the Bucks to their 12th straight loss. Brooklyn beat Sacramento 129-105, and Orlando beat Indiana 135-110.",
        links: [
          { label: "Nuggets-Timberwolves highlights", href: "https://www.espn.com/video/clip/_/id/50933291/game-highlights" }
        ],
      },
      {
        text: "Oklahoma City beat Miami 114-109 behind Shai Gilgeous-Alexander's 40 points. Giannis had 27 points, 13 rebounds and 8 assists.",
        links: [
          { label: "Heat-Thunder recap", href: "https://www.espn.com/nba/recap?gameId=401910233" },
          { label: "Bam Adebayo alley-oop", href: "https://www.espn.com/video/clip/_/id/50934109/bam-adebayo-elevates-alley-oop-dunk" }
        ],
      }
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: "Donovan Mitchell", team: "CLE", value: 42, unit: "PTS", note: "Season high, plus 9 AST, in a 135-123 win vs the Clippers" },
      { name: "Shai Gilgeous-Alexander", team: "OKC", value: 40, unit: "PTS", note: "Second straight 40-point game, plus 7 AST, in a 114-109 win vs Miami" },
      { name: "Devin Booker", team: "PHX", value: 37, unit: "PTS", note: "Plus 6 REB and 9 AST in a 121-102 win vs New York" },
      { name: "Luka Doncic", team: "LAL", value: 36, unit: "PTS", note: "Plus 8 REB and 11 AST in a 116-111 win at New Orleans" },
      { name: "Austin Reaves", team: "LAL", value: 33, unit: "PTS", note: "Plus 8 AST in a 116-111 win at New Orleans" }
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: "Luka Doncic", team: "LAL", value: 36.1, unit: "PPG", note: "36 PTS, 8 REB, 11 AST Thursday at New Orleans" },
      { name: "Victor Wembanyama", team: "SA", value: 31.6, unit: "PPG", note: "31 PTS, 13 REB, 4 BLK Thursday at Charlotte" },
      { name: "Shai Gilgeous-Alexander", team: "OKC", value: 31.3, unit: "PPG", note: "40 PTS, 7 AST Thursday vs Miami" },
      { name: "Cooper Flagg", team: "DAL", value: 28.0, unit: "PPG", note: "Listed doubtful, arm, for Friday at Houston" },
      { name: "Stephen Curry", team: "GS", value: 28.4, unit: "PPG", note: "Day-to-day, knee; last played Sunday: 23 PTS vs Minnesota" }
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: "Giannis Antetokounmpo",
        team: "MIA",
        ppg: 26.7,
        rpg: 12.3,
        apg: 5.2,
        latest: "Thu: 27 PTS, 13 REB, 8 AST in a 114-109 loss at Oklahoma City. Next: Saturday at New Orleans, 7:00 PM ET.",
        featured: true,
      },
      {
        name: "Luka Doncic",
        team: "LAL",
        ppg: 36.1,
        rpg: 6.4,
        apg: 8.0,
        latest: "Thu: 36 PTS, 8 REB, 11 AST in a 116-111 win at New Orleans.",
      },
      {
        name: "Stephen Curry",
        team: "GS",
        ppg: 28.4,
        rpg: 4.1,
        apg: 3.9,
        latest: "Day-to-day with a knee injury. Steve Kerr said a return Saturday vs Brooklyn is a possibility. Last played Sunday: 23 PTS, 8 REB, 4 AST vs Minnesota.",
      },
      {
        name: "Shai Gilgeous-Alexander",
        team: "OKC",
        ppg: 31.3,
        rpg: 4.0,
        apg: 5.3,
        latest: "Thu: 40 PTS, 2 REB, 7 AST in a 114-109 win vs Miami, his second straight 40-point game.",
      },
      {
        name: "Jayson Tatum",
        team: "BOS",
        ppg: 27.0,
        rpg: 7.3,
        apg: 7.0,
        latest: "Wed: 24 PTS, 6 REB, 10 AST in a 115-100 win at Chicago. Listed questionable Friday at Utah because of rest. Boston plays at Utah tonight, 9:30 PM ET.",
      },
      {
        name: "Victor Wembanyama",
        team: "SA",
        ppg: 31.6,
        rpg: 12.6,
        apg: 2.8,
        latest: "Thu: 31 PTS, 13 REB, 3 AST, 4 BLK in a 115-93 win at Charlotte. Spurs play at Washington today, 5:00 PM ET.",
      },
      {
        name: "LeBron James",
        team: "PHI",
        ppg: 18.0,
        rpg: 6.8,
        apg: 6.7,
        latest: "Last played Tuesday: 16 PTS, 10 REB, 11 AST in a 128-85 win at Sacramento. He sat out Wednesday at Phoenix. He is not on ESPN's Friday morning injury report. 76ers play at Milwaukee tonight, 8:00 PM ET.",
      },
      {
        name: "Nikola Jokic",
        team: "DEN",
        ppg: 23.4,
        rpg: 9.9,
        apg: 8.8,
        latest: "Thu: 19 PTS, 10 REB, 3 AST in a 123-114 win at Minnesota.",
      },
      {
        name: "Jalen Brunson",
        team: "NY",
        ppg: 25.6,
        rpg: 3.0,
        apg: 6.1,
        latest: "Thu: 24 PTS, 2 REB, 6 AST in a 121-102 loss at Phoenix.",
      }
    ] satisfies StarWatchRow[],
    injuries: [
      { player: "Tim Hardaway Jr. (MIA)", status: "QUESTIONABLE", detail: "Day-to-day, illness; did not play Thursday at Oklahoma City" },
      { player: "Stephen Curry (GS)", status: "QUESTIONABLE", detail: "Day-to-day, knee; Steve Kerr said a return Saturday vs Brooklyn is a possibility" },
      { player: "Brandin Podziemski (GS)", status: "OUT", detail: "Oblique strain; expected to miss at least two weeks" },
      { player: "Cooper Flagg (DAL)", status: "QUESTIONABLE", detail: "Arm; listed doubtful for Friday at Houston" },
      { player: "Jayson Tatum (BOS)", status: "QUESTIONABLE", detail: "Rest; questionable for Friday at Utah" },
      { player: "Anthony Edwards (MIN)", status: "OUT", detail: "Right knee; aiming for a mid-to-late January return" },
      { player: "Chet Holmgren (OKC)", status: "OUT", detail: "Knee; was out Thursday vs Miami" },
      { player: "Kyrie Irving (DAL)", status: "OUT", detail: "Knee; ruled out for Friday at Houston" },
      { player: "Scottie Barnes (TOR)", status: "OUT", detail: "Right knee strain; resumed on-court work and will be re-evaluated in one week" }
    ] satisfies InjuryRow[],
    todayGames: [
      { time: "5:00 PM", matchup: "Spurs at Wizards · NBA TV" },
      { time: "7:30 PM", matchup: "Magic at Pistons · TV not listed" },
      { time: "7:30 PM", matchup: "Clippers at Raptors · League Pass" },
      { time: "8:00 PM", matchup: "76ers at Bucks · League Pass" },
      { time: "8:30 PM", matchup: "Mavericks at Rockets · NBA TV" },
      { time: "9:30 PM", matchup: "Celtics at Jazz · League Pass" }
    ],
  },
  cfb: {
    games: [
      {
        round: "ReliaQuest Bowl (Thu)",
        final: "Nebraska 22, Florida 18",
        story: "Anthony Colandrea threw a 35-yard touchdown to Quinn Clark with 1:16 left, and Nebraska recovered a late fumble to beat No. 18 Florida",
      },
      {
        round: "Sun Bowl (Thu)",
        final: "UCLA 30, SMU 0",
        story: "No. 15 UCLA shut out SMU and set a school record with 11 wins",
      },
      {
        round: "Las Vegas Bowl (Thu)",
        final: "Ole Miss 35, USC 24",
        story: "Trinidad Chambliss passed for 345 yards and 3 TDs as No. 24 Ole Miss beat No. 12 USC",
      },
      {
        round: "Texas Bowl (Thu)",
        final: "Missouri 31, Baylor 28",
        story: "Matt Zollers threw 3 TD passes, and Missouri recovered a late onside kick",
      },
      {
        round: "CFP Quarterfinal, Fiesta Bowl (Wed)",
        final: "Utah 35, Miami 18",
        story: "Utah rallied from a 10-7 halftime deficit to reach the semifinals",
      }
    ] satisfies CfbGame[],
    quarterfinals: [
      "Utah beat Miami 35-18 (Dec 30)",
      "Iowa vs Notre Dame (Jan 1, 12:00 PM ET, TNT, Cotton Bowl)",
      "BYU vs Georgia (Jan 1, 4:00 PM ET, ABC/ESPN, Peach Bowl)",
      "Texas vs Wake Forest (Jan 1, 8:00 PM ET, ESPN, Rose Bowl)"
    ],
    byes: "Three CFP quarterfinals are today. Utah already reached the semifinals by beating Miami 35-18 and plays the winner of Iowa vs Notre Dame in the Jan. 15 Sugar Bowl. Saturday bowls: Citrus Bowl, Oklahoma vs Wisconsin, 12:00 PM ET; First Responder Bowl, Memphis vs Louisiana Tech, 3:30 PM ET; Arizona Bowl, Ohio vs North Dakota State, 4:30 PM ET; Liberty Bowl, Iowa State vs LSU, 7:30 PM ET.",
    links: [
      { label: "Nebraska-Florida recap", href: "https://www.espn.com/college-football/recap?gameId=401874429" },
      { label: "UCLA-SMU recap", href: "https://www.espn.com/college-football/recap?gameId=401874396" },
      { label: "Ole Miss-USC recap", href: "https://www.espn.com/college-football/recap?gameId=401874430" },
      { label: "Missouri-Baylor recap", href: "https://www.espn.com/college-football/recap?gameId=401874431" }
    ] satisfies LinkRef[],
  },
  nfl: {
    weekLabel: "Week 17",
    games: [
      {
        date: "Thu, Dec 31",
        matchup: "Ravens at Bengals",
        final: "CIN 37, BAL 30 (OT)",
        note: "Joe Burrow threw for 410 yards and 4 TDs, and Ja'Marr Chase had 12 catches for 185 yards and 3 TDs, as Cincinnati won the AFC North",
      }
    ] satisfies NflGame[],
    notes: [
      {
        text: "Cincinnati beat Baltimore 37-30 in overtime Thursday night to win the AFC North and clinch a playoff berth, its first since 2022. Burrow's overtime touchdown was an 8-yard pass to Andrei Iosivas. Dexter Lawrence sacked Jacoby Brissett on the final two plays.",
        links: [
          { label: "Bengals-Ravens highlights", href: "https://www.espn.com/video/clip/_/id/50935551/bengals-beat-ravens-ot-clinch-afc-north-title" },
          { label: "Bengals-Ravens recap", href: "https://www.espn.com/nfl/recap?gameId=401873156" }
        ],
      },
      {
        text: "No NFL games today. Week 17 continues Saturday: Commanders at Jaguars, 4:30 PM ET, and Chiefs at Chargers, 8:00 PM ET.",
      },
      {
        text: "AFC seeds: Bills 13-2, Broncos 11-4, Jaguars 11-4, Bengals 11-5, Chiefs 10-5, Steelers 8-6-1, Patriots 8-7. NFC seeds: 49ers 13-2, Bears 12-3, Panthers 9-6, Giants 8-6-1, Lions 12-3, Vikings 10-5, Seahawks 10-5.",
      }
    ] satisfies NewsItem[],
    today: [],
    topSeeds: {
      afc: [
        { team: "Bills", record: "13-2" },
        { team: "Broncos", record: "11-4" },
        { team: "Jaguars", record: "11-4" }
      ],
      nfc: [
        { team: "49ers", record: "13-2" },
        { team: "Bears", record: "12-3" },
        { team: "Panthers", record: "9-6" }
      ],
    },
  },
  canes: {
    lastGame: {
      headline: "Hurricanes 5, Red Wings 3",
      when: "Thursday, Dec 31 at Detroit",
      recap: "William Carrier scored the go-ahead goal with 9:57 left in the third, and Carolina beat Detroit 5-3. Logan Stankoven, Sebastian Aho, Jordan Martinook and Jaccob Slavin also scored. Pyotr Kochetkov stopped 26 shots. Carolina led 3-1 after the first period and has won four straight.",
      links: [
        { label: "Read the recap", href: "https://www.espn.com/nhl/recap?gameId=401893036" },
        { label: "Box score", href: "https://www.espn.com/nhl/boxscore/_/gameId/401893036" },
        { label: "Jaccob Slavin goal", href: "https://www.espn.com/video/clip/_/id/50931393/jaccob-slavin-nets-goal-hurricanes" },
        { label: "Logan Stankoven goal", href: "https://www.espn.com/video/clip/_/id/50931453/logan-stankoven-scores-goal-vs-red-wings" }
      ] satisfies LinkRef[],
    },
    record: "31-6-3",
    points: 65,
    standing: "1st in the East with 65 points, and the NHL points leader. Edmonton is next with 62. Carolina has scored 169 goals (4.2 per game).",
    last10: "8-2-0",
    recent: [
      "W 5-3 at Detroit (Dec 31)",
      "W 7-4 at Pittsburgh (Dec 29)",
      "W 6-2 vs Tampa Bay (Dec 28)"
    ],
    leader: {
      name: "Sebastian Aho",
      line: "Scored in Thursday's 5-3 win at Detroit",
    },
    injuries: [
      "ESPN's NHL injury report Friday morning does not list the Carolina Hurricanes"
    ],
    nextGame: "Saturday vs Nashville, 7:00 PM ET",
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
