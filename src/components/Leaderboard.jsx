import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

const MEDALS = ['🥇', '🥈', '🥉']

function Leaderboard({ username, onBack }) {
  const [rows, setRows] = useState(null)
  const [failed, setFailed] = useState(false)

  async function load() {
    const { data, error } = await supabase
      .from('players')
      .select('username, score, finished_at')
      .not('finished_at', 'is', null)
      .order('score', { ascending: false })
      .order('finished_at', { ascending: true })

    if (error) {
      setFailed(true)
    } else {
      setRows(data)
      setFailed(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div className="card">
      <p className="big-text">Sıralama</p>

      {failed && <p className="error">Sıralama yüklenemedi.</p>}
      {rows === null && !failed && <p className="subtitle">Yükleniyor...</p>}
      {rows && rows.length === 0 && (
        <p className="subtitle">Henüz kimse testi bitirmedi.</p>
      )}

      {rows && rows.length > 0 && (
        <ol className="rank-list">
          {rows.map((row, i) => (
            <li
              key={row.username}
              className={`rank-row rank-${i + 1}${row.username === username ? ' me' : ''}`}
            >
              <span className="rank-pos">{i < 3 ? MEDALS[i] : i + 1}</span>
              <span className="rank-name">{row.username}</span>
              <span className="rank-score">{row.score} doğru</span>
            </li>
          ))}
        </ol>
      )}

      <button className="button" onClick={load}>
        Yenile
      </button>
      <button className="button button-secondary" onClick={onBack}>
        Sonucuma dön
      </button>
    </div>
  )
}

export default Leaderboard