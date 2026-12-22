import { useMemo, useState } from 'react'
import { Links } from './components/Links'
import {
  dashboard,
  tabs,
  type InjuryRow,
  type StandingRow,
  type TabId,
} from './data/dashboardData'

const favicon = `${import.meta.env.BASE_URL}favicon.svg`

function show(tab: TabId, section: TabId | 'watch') {
  if (tab === 'all') return true
  if (section === 'watch') return tab === 'nba' || tab === 'heat'
  return tab === section
}

function StandingsTable({
  title,
  rows,
}: {
  title: string
  rows: readonly StandingRow[]
}) {
  return (
    <div>
      <h3>{title}</h3>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Team</th>
              <th className="num">W-L</th>
              <th className="num">GB</th>
              <th className="num">Strk</th>
              <th className="num">L10</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr
                key={row.team}
                className={row.heat ? 'heat-row' : row.bucks ? 'bucks-row' : undefined}
              >
                <td>{row.rank}</td>
                <td>
                  {row.heat ? '★ ' : ''}
                  {row.team}
                </td>
                <td className="num">{row.record}</td>
                <td className="num">{row.gb}</td>
                <td className="num">{row.streak}</td>
                <td className="num">{row.last10}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function App() {
  const [tab, setTab] = useState<TabId>('all')
  const [scorerMode, setScorerMode] = useState<'lastNight' | 'season'>('lastNight')
  const scorers =
    scorerMode === 'lastNight'
      ? dashboard.nba.lastNightScorers
      : dashboard.nba.seasonLeaders
  const scorerMax = useMemo(
    () => Math.max(...scorers.map((row) => row.value)),
    [scorers],
  )
  const giannisMax = {
    pts: Math.max(...dashboard.giannis.lastFive.map((g) => g.pts)),
    reb: Math.max(...dashboard.giannis.lastFive.map((g) => g.reb)),
    ast: Math.max(...dashboard.giannis.lastFive.map((g) => g.ast)),
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-row">
          <div className="brand">
            <img src={favicon} alt="" width={46} height={46} />
            <div>
              <h1>{dashboard.meta.appName}</h1>
              <p>{dashboard.meta.subtitle}</p>
            </div>
          </div>
          <div className="date-pill">{dashboard.meta.dateLabel}</div>
        </div>
        <nav className="tabs" aria-label="Dashboard sections">
          {tabs.map((item) => (
            <button
              key={item.id}
              className="tab"
              type="button"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </header>

      <section className="hero">
        <p className="greeting">{dashboard.meta.greeting}</p>
        <div className="snapshot">
          {dashboard.snapshot.map((chip) => (
            <article className="snap-card" key={chip.label}>
              <div className="kicker">{chip.label}</div>
              <strong>{chip.value}</strong>
              <span>{chip.hint}</span>
            </article>
          ))}
        </div>
      </section>

      {show(tab, 'watch') || tab === 'all' ? (
        <section className="section">
          <div className="section-head">
            <div>
              <div className="section-kicker">Lock in</div>
              <h2>Today&apos;s Watch List</h2>
            </div>
            <div className="muted">{dashboard.meta.timezoneNote}</div>
          </div>
          <div className="watch-grid">
            {dashboard.watchList.map((item) => (
              <article
                className={`watch-item${'featured' in item && item.featured ? ' featured' : ''}`}
                key={`${item.time}-${item.title}`}
              >
                <div className="time">
                  {item.time} · {item.sport}
                </div>
                <strong>{item.title}</strong>
                <div className="muted">{item.detail}</div>
              </article>
            ))}
          </div>
        </section>
      ) : null}

      {show(tab, 'heat') ? (
        <>
          <section className="section">
            <div className="section-head">
              <div>
                <div className="section-kicker">Favorite team</div>
                <h2>Miami Heat Deep Dive</h2>
              </div>
            </div>
            <article className="card heat-card">
              <p className="recap-title">
                Last game: {dashboard.heat.lastGame.headline}
              </p>
              <div className="muted">{dashboard.heat.lastGame.when}</div>
              <p>{dashboard.heat.lastGame.voice}</p>
              <Links links={dashboard.heat.lastGame.links} />
            </article>

            <h3>Last 5 games</h3>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Opponent</th>
                    <th>Result</th>
                    <th>Top Heat performers</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard.heat.recentGames.map((game) => (
                    <tr key={game.date}>
                      <td>{game.date}</td>
                      <td>{game.opponent}</td>
                      <td className={game.result === 'W' ? 'win' : 'loss'}>
                        {game.result} {game.score}
                      </td>
                      <td>{game.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Heat player season averages</h3>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Player</th>
                    <th className="num">GP</th>
                    <th className="num">PPG</th>
                    <th className="num">RPG</th>
                    <th className="num">APG</th>
                    <th className="num">FG%</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard.heat.players.map((player) => (
                    <tr
                      key={player.name}
                      className={player.featured ? 'featured-row' : undefined}
                    >
                      <td>{player.name}</td>
                      <td className="num">{player.gp}</td>
                      <td className="num">{player.ppg.toFixed(1)}</td>
                      <td className="num">{player.rpg.toFixed(1)}</td>
                      <td className="num">{player.apg.toFixed(1)}</td>
                      <td className="num">{player.fgPct.toFixed(1)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Team numbers</h3>
            <div className="stat-grid">
              <div className="stat-tile">
                <strong>{dashboard.heat.record}</strong>
                <div className="tile-label">Record</div>
              </div>
              <div className="stat-tile">
                <strong>{dashboard.heat.eastRank.split(' ')[0]}</strong>
                <div className="tile-label">in the East</div>
              </div>
              <div className="stat-tile">
                <strong>{dashboard.heat.last10}</strong>
                <div className="tile-label">Last 10</div>
              </div>
              <div className="stat-tile">
                <strong>{dashboard.heat.homeWinStreak}</strong>
                <div className="tile-label">Home wins in a row</div>
              </div>
            </div>
            <ul className="plain-list">
              <li>
                Scoring {dashboard.heat.ppg} PPG ({dashboard.heat.ppgRank}); allowing{' '}
                {dashboard.heat.oppPpg} PPG.
              </li>
              <li>
                Home {dashboard.heat.home}, road {dashboard.heat.road}. Streak:{' '}
                {dashboard.heat.streak}. {dashboard.heat.gb}.
              </li>
              <li>{dashboard.heat.vsEast} vs Eastern Conference teams.</li>
              <li>{dashboard.heat.eastContext}</li>
            </ul>

            <h3>Heat injury report</h3>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Player</th>
                    <th>Status</th>
                    <th>Details</th>
                  </tr>
                </thead>
                <tbody>
                  {(dashboard.heat.injuries as readonly InjuryRow[]).map((row) => (
                    <tr key={row.player}>
                      <td>{row.player}</td>
                      <td>
                        <span className={`pill ${row.status}`}>{row.status}</span>
                      </td>
                      <td>{row.detail}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="muted">{dashboard.heat.injuryNote}</p>

            <h3>Next 6 games (ET)</h3>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Opponent</th>
                    <th>TV</th>
                  </tr>
                </thead>
                <tbody>
                  {dashboard.heat.upcoming.map((game) => (
                    <tr
                      key={`${game.date}-${game.opponent}`}
                      className={game.featured ? 'featured-row' : undefined}
                    >
                      <td>{game.date}</td>
                      <td>{game.time}</td>
                      <td>
                        {game.opponent}
                        {game.note ? ` · ${game.note}` : ''}
                      </td>
                      <td>{game.tv}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3>Heat news</h3>
            <ul className="news-list">
              {dashboard.heat.news.map((item) => (
                <li key={item.text}>
                  {item.text}
                  <Links links={item.links} />
                </li>
              ))}
            </ul>
          </section>

          <section className="section">
            <div className="section-head">
              <div>
                <div className="section-kicker">Favorite player</div>
                <h2>Giannis Antetokounmpo</h2>
              </div>
              <div className="muted">
                {dashboard.giannis.teamLine} · {dashboard.giannis.nextGame}
              </div>
            </div>
            <article className="card giannis-card">
              <div className="stat-grid">
                <div className="stat-tile">
                  <strong>{dashboard.giannis.averages.ppg.toFixed(1)}</strong>
                  <div className="tile-label">
                    PPG · {dashboard.giannis.averages.ppgRank}
                  </div>
                </div>
                <div className="stat-tile">
                  <strong>{dashboard.giannis.averages.rpg.toFixed(1)}</strong>
                  <div className="tile-label">
                    RPG · {dashboard.giannis.averages.rpgRank}
                  </div>
                </div>
                <div className="stat-tile">
                  <strong>{dashboard.giannis.averages.apg.toFixed(1)}</strong>
                  <div className="tile-label">APG</div>
                </div>
                <div className="stat-tile">
                  <strong>{dashboard.giannis.averages.fgPct}%</strong>
                  <div className="tile-label">Field goals</div>
                </div>
              </div>
              <p>
                Also: {dashboard.giannis.averages.tpPct}% from three,{' '}
                {dashboard.giannis.averages.ftPct}% free throws,{' '}
                {dashboard.giannis.averages.spg.toFixed(1)} steals and{' '}
                {dashboard.giannis.averages.bpg.toFixed(1)} blocks per game,{' '}
                {dashboard.giannis.averages.doubleDoubles} double-doubles and{' '}
                {dashboard.giannis.averages.tripleDoubles} triple-doubles in{' '}
                {dashboard.giannis.averages.games} games. Bucket getter, no cap.
              </p>
            </article>

            <h3>Last 5 game lines</h3>
            <div className="giannis-games">
              {dashboard.giannis.lastFive.map((game) => (
                <article className="g-game" key={game.date}>
                  <header>
                    <strong>
                      {game.date} · {game.opp}
                    </strong>
                    <span className={game.result === 'W' ? 'win' : 'loss'}>
                      {game.result} · {game.fg} FG
                    </span>
                  </header>
                  <div className="bars">
                    {(
                      [
                        ['PTS', game.pts, giannisMax.pts, 'pts'],
                        ['REB', game.reb, giannisMax.reb, 'reb'],
                        ['AST', game.ast, giannisMax.ast, 'ast'],
                      ] as const
                    ).map(([label, value, max, kind]) => (
                      <div className="bar-row" key={label}>
                        <span>{label}</span>
                        <div className="bar-track">
                          <div
                            className={`bar-fill ${kind}`}
                            style={{ width: `${(value / max) * 100}%` }}
                          />
                        </div>
                        <span className="num">{value}</span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <h3>Storylines</h3>
            <ul className="news-list">
              {dashboard.giannis.notes.map((item) => (
                <li key={item.text}>
                  {item.text}
                  <Links links={item.links} />
                </li>
              ))}
            </ul>
          </section>
        </>
      ) : null}

      {show(tab, 'nba') || tab === 'heat' ? (
        <section className="section">
          <div className="section-head">
            <div>
              <div className="section-kicker">League board</div>
              <h2>NBA Standings</h2>
            </div>
          </div>
          <div className="standings-grid">
            <StandingsTable title="Eastern Conference" rows={dashboard.nba.east} />
            <StandingsTable title="Western Conference" rows={dashboard.nba.west} />
          </div>
        </section>
      ) : null}

      {show(tab, 'nba') ? (
        <section className="section">
          <div className="section-head">
            <div>
              <div className="section-kicker">Around the league</div>
              <h2>NBA Roundup</h2>
            </div>
          </div>

          <div className="card">
            <div className="section-head">
              <h3 style={{ margin: 0 }}>Scorers</h3>
              <div className="toggle" role="group" aria-label="Scorer view">
                <button
                  type="button"
                  aria-pressed={scorerMode === 'lastNight'}
                  onClick={() => setScorerMode('lastNight')}
                >
                  Last Night
                </button>
                <button
                  type="button"
                  aria-pressed={scorerMode === 'season'}
                  onClick={() => setScorerMode('season')}
                >
                  Season Leaders
                </button>
              </div>
            </div>
            <div className="scorer-list">
              {scorers.map((row) => (
                <div className="scorer" key={row.name}>
                  <div>
                    <strong>
                      {row.name} · {row.team}
                    </strong>
                    <div className="muted">{row.note}</div>
                  </div>
                  <div className="num">
                    {Number.isInteger(row.value) && scorerMode === 'lastNight'
                      ? row.value
                      : row.value.toFixed(1)}{' '}
                    {row.unit}
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{ width: `${(row.value / scorerMax) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <h3>Sunday night scores</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Matchup</th>
                  <th>Final</th>
                  <th>Star line</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.nba.saturdayScores.map((game) => (
                  <tr key={game.final}>
                    <td>{game.matchup}</td>
                    <td>
                      <strong>
                        {game.final}
                        {'overtime' in game && game.overtime ? ' (OT)' : ''}
                      </strong>
                    </td>
                    <td>{game.star}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="news-list">
            {dashboard.nba.saturdayNotes.map((item) => (
              <li key={item.text}>
                {item.text}
                <Links links={item.links} />
              </li>
            ))}
          </ul>

          <h3>Star Watch</h3>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Star</th>
                  <th>Team</th>
                  <th className="num">PPG</th>
                  <th className="num">RPG</th>
                  <th className="num">APG</th>
                  <th>Latest / next</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.nba.starWatch.map((star) => (
                  <tr
                    key={star.name}
                    className={star.featured ? 'featured-row' : undefined}
                  >
                    <td>{star.name}</td>
                    <td>{star.team}</td>
                    <td className="num">{star.ppg.toFixed(1)}</td>
                    <td className="num">
                      {star.rpg == null ? '—' : star.rpg.toFixed(1)}
                    </td>
                    <td className="num">
                      {star.apg == null ? '—' : star.apg.toFixed(1)}
                    </td>
                    <td>{star.latest}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="split-grid">
            <div>
              <h3>Key NBA injuries</h3>
              <ul className="plain-list">
                {dashboard.nba.injuries.map((row) => (
                  <li key={row.player}>
                    {row.player}:{' '}
                    <span className={`pill ${row.status}`}>{row.status}</span>{' '}
                    {row.detail}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Today&apos;s NBA games (ET)</h3>
              <div className="game-grid">
                {dashboard.nba.todayGames.map((game) => (
                  <div
                    className={`game-chip${'featured' in game && game.featured ? ' featured' : ''}`}
                    key={`${game.time}-${game.matchup}`}
                  >
                    <span>{game.time}</span>
                    <strong>
                      {game.matchup}
                      {'featured' in game && game.featured ? ' ★' : ''}
                    </strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {show(tab, 'cfb') ? (
        <section className="section">
          <div className="section-head">
            <div>
              <div className="section-kicker">Playoff weekend</div>
              <h2>College Football</h2>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Game</th>
                  <th>Final</th>
                  <th>What happened</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.cfb.games.map((game) => (
                  <tr key={game.final}>
                    <td>{game.round}</td>
                    <td>
                      <strong>{game.final}</strong>
                    </td>
                    <td>{game.story}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <h3>CFP quarterfinals</h3>
          <div className="seed-row">
            {dashboard.cfb.quarterfinals.map((game) => (
              <div className="seed" key={game}>
                {game}
              </div>
            ))}
          </div>
          <p className="muted">{dashboard.cfb.byes}</p>
          <Links links={dashboard.cfb.links} />
        </section>
      ) : null}

      {show(tab, 'nfl') ? (
        <section className="section">
          <div className="section-head">
            <div>
              <div className="section-kicker">{dashboard.nfl.weekLabel}</div>
              <h2>NFL</h2>
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Matchup</th>
                  <th>Final</th>
                  <th>Note</th>
                </tr>
              </thead>
              <tbody>
                {dashboard.nfl.games.map((game) => (
                  <tr key={game.final}>
                    <td>{game.date}</td>
                    <td>{game.matchup}</td>
                    <td>
                      <strong>{game.final}</strong>
                    </td>
                    <td>{game.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <ul className="news-list">
            {dashboard.nfl.notes.map((item) => (
              <li key={item.text}>
                {item.text}
                <Links links={item.links} />
              </li>
            ))}
          </ul>
          <div className="split-grid">
            <div>
              <h3>Today&apos;s slate (ET)</h3>
              <div className="game-grid">
                {dashboard.nfl.today.map((game) => (
                  <div className="game-chip" key={game.time}>
                    <span>{game.time}</span>
                    <strong>{game.detail}</strong>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3>Top seeds</h3>
              <p className="muted">AFC</p>
              <div className="seed-row">
                {dashboard.nfl.topSeeds.afc.map((seed) => (
                  <div className="seed" key={seed.team}>
                    {seed.team} {seed.record}
                  </div>
                ))}
              </div>
              <p className="muted">NFC</p>
              <div className="seed-row">
                {dashboard.nfl.topSeeds.nfc.map((seed) => (
                  <div className="seed" key={seed.team}>
                    {seed.team} {seed.record}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ) : null}

      {show(tab, 'canes') ? (
        <section className="section">
          <div className="section-head">
            <div>
              <div className="section-kicker">NHL</div>
              <h2>Carolina Hurricanes</h2>
            </div>
          </div>
          <article className="card canes-card">
            <p className="recap-title">{dashboard.canes.lastGame.headline}</p>
            <div className="muted">{dashboard.canes.lastGame.when}</div>
            <p>
              {dashboard.canes.lastGame.recap} Clutch finish, no cap — Gostisbehere
              iced it with 12.9 seconds left.
            </p>
            <Links links={dashboard.canes.lastGame.links} />
          </article>
          <div className="stat-grid" style={{ marginTop: 12 }}>
            <div className="stat-tile">
              <strong>{dashboard.canes.record}</strong>
              <div className="tile-label">Record</div>
            </div>
            <div className="stat-tile">
              <strong>{dashboard.canes.points}</strong>
              <div className="tile-label">Points</div>
            </div>
            <div className="stat-tile">
              <strong>{dashboard.canes.last10}</strong>
              <div className="tile-label">Last 10</div>
            </div>
            <div className="stat-tile">
              <strong>1st</strong>
              <div className="tile-label">in the East</div>
            </div>
          </div>
          <ul className="plain-list">
            <li>{dashboard.canes.standing}.</li>
            {dashboard.canes.recent.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              Team leader: {dashboard.canes.leader.name}, {dashboard.canes.leader.line}.
            </li>
            {dashboard.canes.injuries.map((line) => (
              <li key={line}>{line}</li>
            ))}
            <li>
              <strong>Next game:</strong> {dashboard.canes.nextGame}
            </li>
          </ul>
        </section>
      ) : null}

      <footer className="footer">
        {dashboard.meta.sourceNote} Have a great day, Parks.
      </footer>
    </div>
  )
}
