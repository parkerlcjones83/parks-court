/**
 * Parks' Court — daily dashboard data.
 *
 * Daily 5:50 AM ET updates should only need to edit this file.
 * Every number, name, date, and link below is from the verified
 * Saturday, January 2, 2027 morning briefing (ESPN).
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
    dateLabel: "Saturday, January 2, 2027",
    dateShort: "Sat, Jan 2, 2027",
    timezoneNote: "All times Eastern (ET)",
    greeting: "Yo Parks, it's game day! The Heat were off Friday, so they're still 20-14 after Thursday's 114-109 loss at Oklahoma City, and the five-game skid is still sitting there. Giannis dropped 27, 13 and 8 in that one. Tonight Miami plays at New Orleans, 7:00 PM ET, and the Canes host Nashville at 7:00 PM ET too. Notre Dame and Georgia punched their CFP semifinal tickets Friday. Let's go!",
    sourceNote: "Scores, stats, schedules, standings, and injuries from ESPN, pulled Saturday morning. The Heat and Giannis did not play Friday. Injury statuses can change before tip.",
  },
  snapshot: [
    {
      label: "Today",
      value: "Sat, Jan 2",
      hint: "2027 · ET",
    },
    {
      label: "Heat",
      value: "20-14",
      hint: "5th in East · Off Friday · Last: lost 114-109 at Oklahoma City · Tonight: 7:00 PM ET at Pelicans",
    },
    {
      label: "Giannis",
      value: "27 PTS / 13 REB / 8 AST",
      hint: "Thursday at Oklahoma City · Tonight: at New Orleans, 7:00 PM ET",
    },
    {
      label: "Canes",
      value: "31-6-3",
      hint: "Off Friday · Last: won 5-3 at Detroit · Tonight: 7:00 PM ET vs Predators",
    }
  ] satisfies SnapshotChip[],
  watchList: [
    {
      time: "12:00 PM",
      sport: "CFB",
      title: "Citrus Bowl: Oklahoma vs Wisconsin",
      detail: "ABC",
    },
    {
      time: "1:00 PM",
      sport: "NBA",
      title: "Cavaliers at Hornets",
      detail: "League Pass",
    },
    {
      time: "4:00 PM",
      sport: "CFB",
      title: "CFP Quarterfinal, Rose Bowl: Texas vs Wake Forest",
      detail: "ABC",
    },
    {
      time: "4:30 PM",
      sport: "NFL",
      title: "Commanders at Jaguars",
      detail: "NBC",
    },
    {
      time: "5:00 PM",
      sport: "NBA",
      title: "Knicks at Nuggets",
      detail: "NBA TV",
    },
    {
      time: "7:00 PM",
      sport: "NBA",
      title: "Heat at Pelicans",
      detail: "League Pass / GCSEN",
      featured: true,
    },
    {
      time: "7:00 PM",
      sport: "NHL",
      title: "Predators at Hurricanes",
      detail: "ESPN+ / CARNHL",
      featured: true,
    },
    {
      time: "7:30 PM",
      sport: "CFB",
      title: "Liberty Bowl: Iowa State vs LSU",
      detail: "ABC",
    },
    {
      time: "8:00 PM",
      sport: "NFL",
      title: "Chiefs at Chargers",
      detail: "Peacock",
    },
    {
      time: "8:30 PM",
      sport: "NBA",
      title: "Nets at Warriors",
      detail: "League Pass",
    },
    {
      time: "10:00 PM",
      sport: "NBA",
      title: "Celtics at Trail Blazers",
      detail: "NBA TV",
    }
  ] satisfies WatchItem[],
  heat: {
    record: "20-14",
    eastRank: "5th in the East",
    gb: "6 GB of Boston",
    last10: "4-6",
    streak: "L5",
    home: "13-5",
    road: "7-9",
    homeWinStreak: 0,
    ppg: 116.8,
    ppgRank: "2nd in NBA, tied with Houston",
    oppPpg: 117.4,
    vsEast: "13-7",
    lastGame: {
      headline: "Thunder 114, Heat 109",
      when: "Thursday, Dec 31 at Oklahoma City",
      recap: "Miami was off Friday. The last game is still Thursday at Oklahoma City. Shai Gilgeous-Alexander scored 40 points, including 14 in the fourth quarter, and Oklahoma City held on to beat Miami 114-109. It was his second straight 40-point game, and he made 14 of 16 free throws. Jared McCain scored 24, and Kenrich Williams added 14 while going 4-of-4 from three. Giannis Antetokounmpo led Miami with 27 points, 13 rebounds and 8 assists. Bam Adebayo scored 18, and Ryan Conwell came off the bench for 17. Miami led 87-86 after three quarters. McCain hit back-to-back threes to make it 110-104 with 2:02 left. Klay Thompson hit a three and Davion Mitchell made two free throws to cut it to 110-109. Gilgeous-Alexander answered with a floater, and Miami was called for a five-second violation on the inbound. Miami shot 37-of-75 from the field and 15-of-33 from three, with 40 rebounds, 24 assists and 16 turnovers. Oklahoma City shot 37-of-84 and 18-of-39 from three, with 37 rebounds and 10 turnovers. The Heat have lost five straight.",
      voice: "No game Friday, so the last one is still OKC. Giannis dropped 27, 13 and 8, Bam had 18, and Conwell popped for 17 off the bench, but SGA scored 40 again and the Thunder won 114-109. Miami led after three, then couldn't finish it. That's five losses in a row. Tonight: at New Orleans, 7:00 PM ET.",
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
        player: "Pelle Larsson",
        status: "PROBABLE",
        detail: "Day-to-day, ankle soreness; listed probable for Saturday at New Orleans",
      },
      {
        player: "Tim Hardaway Jr.",
        status: "QUESTIONABLE",
        detail: "Day-to-day, illness; listed out for Thursday at Oklahoma City and did not play",
      }
    ],
    injuryNote: "ESPN's NBA injury report Saturday morning lists two Miami players: Pelle Larsson, day-to-day with ankle soreness and probable for Saturday at New Orleans, and Tim Hardaway Jr., day-to-day with an illness. Hardaway was listed out Thursday at Oklahoma City and did not play.",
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
        tv: "League Pass / DAZN MEM",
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
        opponent: "at Philadelphia 76ers (23-12)",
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
        text: "Miami was off Friday. Tonight the Heat play at New Orleans, 7:00 PM ET. The Pelicans are 8-28 and have lost 10 straight.",
      },
      {
        text: "Pelle Larsson is day-to-day with ankle soreness and is listed probable for Saturday at New Orleans.",
      },
      {
        text: "Tim Hardaway Jr. is still day-to-day with an illness. He did not play Thursday at Oklahoma City.",
      },
      {
        text: "Shai Gilgeous-Alexander scored 40 for the second straight game Thursday. Jared McCain added 24, including back-to-back threes that made it 110-104 late.",
        links: [
          {
            label: "Heat-Thunder recap",
            href: "https://www.espn.com/nba/recap?gameId=401910233",
          }
        ],
      },
      {
        text: "Ryan Conwell scored 17 off the bench Thursday on 6-of-8 shooting, including 4-of-6 from three. Pelle Larsson and Myron Gardner scored 11 each, and Davion Mitchell had 12 points and 7 assists.",
      },
      {
        text: "Miami has lost five straight. The Heat are scoring 116.8 points per game, tied with Houston for 2nd in the NBA behind the Lakers (116.9), and allowing 117.4.",
      }
    ] satisfies NewsItem[],
    eastContext: "Heat are 5th in the East at 20-14, 6 games behind the 26-8 Celtics. Philadelphia is 2nd at 23-12. Detroit is 3rd at 21-13, and Atlanta is 4th at 20-13. Miami's last 10: 4-6. Streak: L5. Boston won 121-107 at Utah on Friday without Jayson Tatum and has won 14 straight. The Heat play at New Orleans tonight, 7:00 PM ET.",
  },
  giannis: {
    name: "Giannis Antetokounmpo",
    teamLine: "Miami Heat · No. 7",
    nextGame: "Tonight at New Orleans, 7:00 PM ET",
    averages: {
      ppg: 26.7,
      ppgRank: "7th in the NBA, through 32 games",
      rpg: 12.3,
      rpgRank: "4th in the NBA, through 32 games",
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
        text: "Giannis did not play Friday because Miami was off. His last game is still Thursday at Oklahoma City: 27 points, 13 rebounds, 8 assists, 8-of-18 shooting, 1-of-2 from three, 10-of-16 from the line, 1 block, 5 turnovers, 33 minutes.",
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
        text: "Season line through 32 games: 26.7 PPG (7th), 12.3 RPG (4th), 5.2 APG, 58.3% from the field.",
      },
      {
        text: "Next game: tonight at New Orleans, 7:00 PM ET.",
      }
    ] satisfies NewsItem[],
  },
  nba: {
    east: [
      { rank: 1, team: "Celtics", record: "26-8", gb: "-", streak: "W14", last10: "10-0" },
      { rank: 2, team: "76ers", record: "23-12", gb: "3.5", streak: "W1", last10: "5-5" },
      { rank: 3, team: "Pistons", record: "21-13", gb: "5", streak: "W4", last10: "6-4" },
      { rank: 4, team: "Hawks", record: "20-13", gb: "5.5", streak: "W2", last10: "6-4" },
      { rank: 5, team: "Heat", record: "20-14", gb: "6", streak: "L5", last10: "4-6", heat: true },
      { rank: 6, team: "Magic", record: "18-16", gb: "8", streak: "L1", last10: "5-5" },
      { rank: 7, team: "Knicks", record: "17-17", gb: "9", streak: "L1", last10: "4-6" },
      { rank: 8, team: "Cavaliers", record: "16-18", gb: "10", streak: "W1", last10: "6-4" },
      { rank: 9, team: "Raptors", record: "15-19", gb: "11", streak: "W3", last10: "5-5" },
      { rank: 10, team: "Pacers", record: "15-19", gb: "11", streak: "L1", last10: "6-4" },
      { rank: 11, team: "Hornets", record: "14-19", gb: "11.5", streak: "L1", last10: "8-2" },
      { rank: 12, team: "Bulls", record: "13-20", gb: "12.5", streak: "L3", last10: "4-6" },
      { rank: 13, team: "Nets", record: "13-21", gb: "13", streak: "W1", last10: "5-5" },
      { rank: 14, team: "Wizards", record: "12-23", gb: "14.5", streak: "L3", last10: "3-7" },
      { rank: 15, team: "Bucks", record: "5-31", gb: "22", streak: "L13", last10: "0-10", bucks: true }
    ] satisfies StandingRow[],
    west: [
      { rank: 1, team: "Spurs", record: "31-6", gb: "-", streak: "W8", last10: "9-1" },
      { rank: 2, team: "Lakers", record: "26-8", gb: "3.5", streak: "W3", last10: "8-2" },
      { rank: 3, team: "Mavericks", record: "21-11", gb: "7.5", streak: "W6", last10: "9-1" },
      { rank: 4, team: "Rockets", record: "22-12", gb: "7.5", streak: "L4", last10: "3-7" },
      { rank: 5, team: "Timberwolves", record: "22-13", gb: "8", streak: "L1", last10: "4-6" },
      { rank: 6, team: "Grizzlies", record: "22-13", gb: "8", streak: "L2", last10: "6-4" },
      { rank: 7, team: "Nuggets", record: "19-13", gb: "9.5", streak: "W1", last10: "7-3" },
      { rank: 8, team: "Thunder", record: "20-14", gb: "9.5", streak: "W5", last10: "8-2" },
      { rank: 9, team: "Trail Blazers", record: "18-15", gb: "11", streak: "W1", last10: "3-7" },
      { rank: 10, team: "Suns", record: "18-16", gb: "11.5", streak: "W3", last10: "8-2" },
      { rank: 11, team: "Warriors", record: "17-17", gb: "12.5", streak: "W1", last10: "3-7" },
      { rank: 12, team: "Jazz", record: "9-26", gb: "21", streak: "L2", last10: "2-8" },
      { rank: 13, team: "Pelicans", record: "8-28", gb: "22.5", streak: "L10", last10: "0-10" },
      { rank: 14, team: "Clippers", record: "6-28", gb: "23.5", streak: "L5", last10: "1-9" },
      { rank: 15, team: "Kings", record: "4-28", gb: "24.5", streak: "L6", last10: "2-8" }
    ] satisfies StandingRow[],
    saturdayScores: [
      { matchup: "Spurs at Wizards", final: "SA 120, WSH 101", star: "Victor Wembanyama 24 PTS, 10 REB; Dylan Harper 21 PTS, 9 REB, 12 AST" },
      { matchup: "Magic at Pistons", final: "DET 119, ORL 104", star: "Daniss Jenkins 25 PTS; Ausar Thompson 14 PTS, 10 REB, 6 AST" },
      { matchup: "Clippers at Raptors", final: "TOR 130, LAC 95", star: "Collin Murray-Boyles 28 PTS, 9 STL; RJ Barrett 25 PTS" },
      { matchup: "76ers at Bucks", final: "PHI 113, MIL 101", star: "Jaylen Brown 30 PTS; LeBron James 17 PTS, 11 REB, 11 AST; Tyler Herro 35 PTS" },
      { matchup: "Mavericks at Rockets", final: "DAL 114, HOU 104", star: "Santi Aldama 23 PTS off the bench; Marcus Sasser 20 PTS" },
      { matchup: "Celtics at Jazz", final: "BOS 121, UTAH 107", star: "Paul George 33 PTS, 8 REB; Derrick White 28 PTS, 9 REB, 7 AST" }
    ] satisfies ScoreLine[],
    saturdayNotes: [
      {
        text: "Jaylen Brown scored 30, and LeBron James had 17 points, 11 rebounds and 11 assists, as Philadelphia beat Milwaukee 113-101. It was LeBron's second straight triple-double, in his first game as a 42-year-old, and it broke his own record as the oldest player with a triple-double. Tyler Herro scored 35 for the Bucks, who have lost 13 straight.",
        links: [
          { label: "76ers-Bucks highlights", href: "https://www.espn.com/video/clip/_/id/50942691/game-highlights" },
          { label: "LeBron buzzer-beater", href: "https://www.espn.com/video/clip/_/id/50942299/lebron-drills-buzzer-beater-end-first-quarter" },
          { label: "76ers-Bucks recap", href: "https://www.espn.com/nba/recap?gameId=401910238" }
        ],
      },
      {
        text: "Paul George scored 33, and Derrick White had 28 points, 9 rebounds and 7 assists, as Boston beat Utah 121-107 without Jayson Tatum. The Celtics have won 14 straight.",
        links: [
          { label: "Paul George triple", href: "https://www.espn.com/video/clip/_/id/50942760/celtics-beautiful-ball-movement-sets-paul-george-triple" },
          { label: "Celtics-Jazz recap", href: "https://www.espn.com/nba/recap?gameId=401910240" }
        ],
      },
      {
        text: "Dylan Harper scored 21 points and tied a career high with 12 assists, one rebound shy of a triple-double, as San Antonio beat Washington 120-101 for its eighth straight win. Victor Wembanyama had 24 points and 10 rebounds.",
        links: [
          { label: "Spurs-Wizards highlights", href: "https://www.espn.com/video/clip/_/id/50941706/game-highlights" },
          { label: "Wembanyama slam", href: "https://www.espn.com/video/clip/_/id/50941530/victor-wembanyama-rocks-rim-slam-dunk" },
          { label: "Spurs-Wizards recap", href: "https://www.espn.com/nba/recap?gameId=401910235" }
        ],
      },
      {
        text: "Collin Murray-Boyles scored a career-high 28 points with 9 steals as Toronto beat the Clippers 130-95. Santi Aldama scored 23 off the bench as Dallas beat Houston 114-104 without its usual starting five. Daniss Jenkins scored 25 as Detroit beat Orlando 119-104.",
        links: [
          { label: "Murray-Boyles poster", href: "https://www.espn.com/video/clip/_/id/50941905/collin-murray-boyles-throws-poster-brook-lopez" },
          { label: "Raptors-Clippers recap", href: "https://www.espn.com/nba/recap?gameId=401910237" },
          { label: "Mavericks-Rockets recap", href: "https://www.espn.com/nba/recap?gameId=401910239" }
        ],
      },
      {
        text: "Miami was off Friday. The Heat's last game is Thursday's 114-109 loss at Oklahoma City. Giannis had 27 points, 13 rebounds and 8 assists.",
        links: [
          { label: "Heat-Thunder recap", href: "https://www.espn.com/nba/recap?gameId=401910233" }
        ],
      }
    ] satisfies NewsItem[],
    lastNightScorers: [
      { name: "Tyler Herro", team: "MIL", value: 35, unit: "PTS", note: "6-of-9 from three in a 113-101 loss vs Philadelphia" },
      { name: "Paul George", team: "BOS", value: 33, unit: "PTS", note: "Plus 8 REB in a 121-107 win at Utah" },
      { name: "Jaylen Brown", team: "PHI", value: 30, unit: "PTS", note: "In a 113-101 win at Milwaukee" },
      { name: "Tyrese Maxey", team: "PHI", value: 28, unit: "PTS", note: "In a 113-101 win at Milwaukee" },
      { name: "Derrick White", team: "BOS", value: 28, unit: "PTS", note: "Plus 9 REB and 7 AST in a 121-107 win at Utah" },
      { name: "Collin Murray-Boyles", team: "TOR", value: 28, unit: "PTS", note: "Career high, plus 9 STL, in a 130-95 win vs the Clippers" }
    ] satisfies ScorerRow[],
    seasonLeaders: [
      { name: "Luka Doncic", team: "LAL", value: 36.1, unit: "PPG", note: "Last played Thursday: 36 PTS, 8 REB, 11 AST at New Orleans" },
      { name: "Victor Wembanyama", team: "SA", value: 31.7, unit: "PPG", note: "24 PTS, 10 REB Friday at Washington" },
      { name: "Shai Gilgeous-Alexander", team: "OKC", value: 31.3, unit: "PPG", note: "Last played Thursday: 40 PTS, 7 AST vs Miami" },
      { name: "Stephen Curry", team: "GS", value: 28.4, unit: "PPG", note: "Day-to-day, knee; Steve Kerr said Friday that Curry should play Saturday vs Brooklyn" },
      { name: "Cooper Flagg", team: "DAL", value: 28.0, unit: "PPG", note: "Did not play Friday at Houston; arm" }
    ] satisfies ScorerRow[],
    starWatch: [
      {
        name: "Giannis Antetokounmpo",
        team: "MIA",
        ppg: 26.7,
        rpg: 12.3,
        apg: 5.2,
        latest: "Off Friday. Thu: 27 PTS, 13 REB, 8 AST in a 114-109 loss at Oklahoma City. Tonight: at New Orleans, 7:00 PM ET.",
        featured: true,
      },
      {
        name: "Luka Doncic",
        team: "LAL",
        ppg: 36.1,
        rpg: 6.4,
        apg: 8.0,
        latest: "Did not play Friday. Thu: 36 PTS, 8 REB, 11 AST in a 116-111 win at New Orleans. Lakers play at Chicago tonight, 8:00 PM ET.",
      },
      {
        name: "Stephen Curry",
        team: "GS",
        ppg: 28.4,
        rpg: 4.1,
        apg: 3.9,
        latest: "Day-to-day with a knee bruise. Steve Kerr said Friday that Curry should play Saturday vs Brooklyn, 8:30 PM ET.",
      },
      {
        name: "Shai Gilgeous-Alexander",
        team: "OKC",
        ppg: 31.3,
        rpg: 4.0,
        apg: 5.3,
        latest: "Did not play Friday. Thu: 40 PTS, 2 REB, 7 AST in a 114-109 win vs Miami. Thunder host Utah tonight, 8:00 PM ET.",
      },
      {
        name: "Jayson Tatum",
        team: "BOS",
        ppg: 27.4,
        rpg: 6.9,
        apg: 7.0,
        latest: "Rested Friday at Utah. Boston won 121-107 without him. Celtics play at Portland tonight, 10:00 PM ET.",
      },
      {
        name: "Victor Wembanyama",
        team: "SA",
        ppg: 31.7,
        rpg: 12.6,
        apg: 2.9,
        latest: "Fri: 24 PTS, 10 REB in a 120-101 win at Washington.",
      },
      {
        name: "LeBron James",
        team: "PHI",
        ppg: 18.0,
        rpg: 6.8,
        apg: 6.7,
        latest: "Fri: 17 PTS, 11 REB, 11 AST in a 113-101 win at Milwaukee, his second straight triple-double and the oldest triple-double on record.",
      },
      {
        name: "Nikola Jokic",
        team: "DEN",
        ppg: 23.4,
        rpg: 9.9,
        apg: 8.8,
        latest: "Did not play Friday. Thu: 19 PTS, 10 REB, 3 AST in a 123-114 win at Minnesota. Nuggets host the Knicks today, 5:00 PM ET.",
      },
      {
        name: "Jalen Brunson",
        team: "NY",
        ppg: 25.6,
        rpg: 3.0,
        apg: 6.1,
        latest: "Did not play Friday. Thu: 24 PTS, 2 REB, 6 AST in a 121-102 loss at Phoenix. Knicks play at Denver today, 5:00 PM ET.",
      }
    ] satisfies StarWatchRow[],
    injuries: [
      { player: "Pelle Larsson (MIA)", status: "PROBABLE", detail: "Day-to-day, ankle soreness; listed probable for Saturday at New Orleans" },
      { player: "Tim Hardaway Jr. (MIA)", status: "QUESTIONABLE", detail: "Day-to-day, illness; did not play Thursday at Oklahoma City" },
      { player: "Stephen Curry (GS)", status: "QUESTIONABLE", detail: "Day-to-day, knee bruise; Steve Kerr said Friday that Curry should play Saturday vs Brooklyn" },
      { player: "Brandin Podziemski (GS)", status: "OUT", detail: "Oblique strain; expected to miss at least two weeks" },
      { player: "Cooper Flagg (DAL)", status: "QUESTIONABLE", detail: "Arm strain; did not play Friday at Houston" },
      { player: "Jayson Tatum (BOS)", status: "QUESTIONABLE", detail: "Rest; sat out Friday at Utah" },
      { player: "Paul George (BOS)", status: "QUESTIONABLE", detail: "Day-to-day, arm; said his arm feels fine after exiting Friday's win at Utah" },
      { player: "Anthony Edwards (MIN)", status: "OUT", detail: "Right knee; aiming for a mid-to-late January return" },
      { player: "Chet Holmgren (OKC)", status: "OUT", detail: "Knee; was out Thursday vs Miami" },
      { player: "Kyrie Irving (DAL)", status: "OUT", detail: "Knee; did not play Friday at Houston" },
      { player: "Scottie Barnes (TOR)", status: "OUT", detail: "Right knee strain; resumed on-court work and will be re-evaluated in one week" }
    ] satisfies InjuryRow[],
    todayGames: [
      { time: "1:00 PM", matchup: "Cavaliers at Hornets · League Pass" },
      { time: "5:00 PM", matchup: "Knicks at Nuggets · NBA TV" },
      { time: "7:00 PM", matchup: "Timberwolves at Pacers · League Pass" },
      { time: "7:00 PM", matchup: "Heat at Pelicans · League Pass / GCSEN" },
      { time: "7:30 PM", matchup: "Mavericks at Hawks · NBA TV" },
      { time: "8:00 PM", matchup: "Lakers at Bulls · League Pass" },
      { time: "8:00 PM", matchup: "Jazz at Thunder · League Pass" },
      { time: "8:30 PM", matchup: "Nets at Warriors · League Pass" },
      { time: "9:00 PM", matchup: "Kings at Suns · League Pass" },
      { time: "10:00 PM", matchup: "Celtics at Trail Blazers · NBA TV" }
    ],
  },
  cfb: {
    games: [
      {
        round: "CFP Quarterfinal, Cotton Bowl (Fri)",
        final: "Notre Dame 34, Iowa 21",
        story: "CJ Carr threw for 311 yards and 3 TDs as No. 3 Notre Dame pulled away from No. 11 Iowa and advanced to face Utah in the Jan. 15 Sugar Bowl",
      },
      {
        round: "CFP Quarterfinal, Peach Bowl (Fri)",
        final: "Georgia 31, BYU 15",
        story: "Gunner Stockton threw 2 TD passes, and a blocked punt returned for a touchdown helped top-seeded Georgia beat No. 8 BYU and reach the Jan. 14 Orange Bowl",
      },
      {
        round: "CFP Quarterfinal, Fiesta Bowl (Wed)",
        final: "Utah 35, Miami 18",
        story: "Utah rallied from a 10-7 halftime deficit to reach the semifinals",
      },
      {
        round: "ReliaQuest Bowl (Thu)",
        final: "Nebraska 22, Florida 18",
        story: "Anthony Colandrea threw a 35-yard touchdown to Quinn Clark with 1:16 left, and Nebraska recovered a late fumble to beat No. 18 Florida",
      },
      {
        round: "Sun Bowl (Thu)",
        final: "UCLA 30, SMU 0",
        story: "No. 15 UCLA shut out SMU and set a school record with 11 wins",
      }
    ] satisfies CfbGame[],
    quarterfinals: [
      "Utah beat Miami 35-18 (Dec 30)",
      "Notre Dame beat Iowa 34-21 (Jan 1, Cotton Bowl)",
      "Georgia beat BYU 31-15 (Jan 1, Peach Bowl)",
      "Texas vs Wake Forest (Jan 2, 4:00 PM ET, ABC, Rose Bowl)"
    ],
    byes: "Notre Dame plays Utah in the Jan. 15 Sugar Bowl. Georgia advanced to the Jan. 14 Orange Bowl. The last quarterfinal is today: Texas vs Wake Forest, Rose Bowl, 4:00 PM ET on ABC. Other Saturday bowls: Citrus Bowl, Oklahoma vs Wisconsin, 12:00 PM ET; First Responder Bowl, Memphis vs Louisiana Tech, 4:00 PM ET; Arizona Bowl, Ohio vs North Dakota State, 4:30 PM ET; Liberty Bowl, Iowa State vs LSU, 7:30 PM ET.",
    links: [
      { label: "Notre Dame-Iowa story", href: "https://www.espn.com/college-football/story/_/id/50940162/cj-carr-throws-3-tds-notre-dame-beats-iowa-cfp" },
      { label: "Notre Dame Cotton Bowl highlights", href: "https://www.espn.com/video/clip/_/id/50940153/notre-dame-defeats-iowa-advance-cfp-semis" },
      { label: "Georgia-BYU recap", href: "https://www.espn.com/college-football/recap?gameId=401874342" },
      { label: "Georgia Peach Bowl highlights", href: "https://www.espn.com/video/clip/_/id/50941634/georgia-rolls-byu-win-peach-bowl-advance-cfp" }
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
        text: "No NFL games Friday. The last result is still Thursday: Cincinnati beat Baltimore 37-30 in overtime to win the AFC North and clinch a playoff berth.",
        links: [
          { label: "Bengals-Ravens highlights", href: "https://www.espn.com/video/clip/_/id/50935551/bengals-beat-ravens-ot-clinch-afc-north-title" },
          { label: "Bengals-Ravens recap", href: "https://www.espn.com/nfl/recap?gameId=401873156" }
        ],
      },
      {
        text: "Week 17 continues today: Commanders at Jaguars, 4:30 PM ET on NBC, and Chiefs at Chargers, 8:00 PM ET on Peacock.",
      },
      {
        text: "AFC seeds: Bills 13-2, Broncos 11-4, Jaguars 11-4, Bengals 11-5, Chiefs 10-5, Steelers 8-6-1, Patriots 8-7. NFC seeds: 49ers 13-2, Bears 12-3, Panthers 9-6, Giants 8-6-1, Lions 12-3, Vikings 10-5, Seahawks 10-5.",
      }
    ] satisfies NewsItem[],
    today: [
      { time: "4:30 PM", detail: "Commanders at Jaguars · NBC" },
      { time: "8:00 PM", detail: "Chiefs at Chargers · Peacock" }
    ],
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
      recap: "Carolina was off Friday. The last game is still Thursday at Detroit. William Carrier scored the go-ahead goal with 9:57 left in the third, and Carolina beat Detroit 5-3. Logan Stankoven, Sebastian Aho, Jordan Martinook and Jaccob Slavin also scored. Pyotr Kochetkov stopped 26 shots. Carolina led 3-1 after the first period and has won four straight.",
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
      "ESPN's NHL injury report Saturday morning does not list the Carolina Hurricanes"
    ],
    nextGame: "Tonight vs Nashville, 7:00 PM ET",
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
