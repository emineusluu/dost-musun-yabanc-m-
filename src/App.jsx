import { useEffect, useRef, useState } from 'react'
import { supabase } from './supabaseClient'
import Quiz from './components/Quiz'
import Leaderboard from './components/Leaderboard'

function App() {
  const [screen, setScreen] = useState('loading')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [status, setStatus] = useState(null)
  const [result, setResult] = useState({ score: 0, total: 0 })
  const started = useRef(false)

  useEffect(() => {
    if (started.current) return
    started.current = true
    startUp()
  }, [])

  // Açılışta: anonim giriş yap, sunucudan durumumu öğren
  async function startUp() {
    try {
      const { data: sessionData } = await supabase.auth.getSession()
      if (!sessionData.session) {
        const { error: signInError } = await supabase.auth.signInAnonymously()
        if (signInError) throw signInError
      }
      const { data, error: statusError } = await supabase.rpc('get_my_status')
      if (statusError) throw statusError

      setStatus(data)
      if (!data.has_player) {
        setScreen('username')
      } else {
        setUsername(data.username)
        if (data.finished) {
          setResult({ score: data.score, total: data.total })
          setScreen('result')
        } else {
          setScreen('ready')
        }
      }
    } catch (e) {
      console.error(e)
      setScreen('error')
    }
  }

  async function handleConfirm() {
    const cleaned = username.trim()
    if (cleaned.length < 3) {
      setError('Kullanıcı adı en az 3 karakter olmalı.')
      return
    }
    setBusy(true)
    setError('')
    const { data, error: claimError } = await supabase.rpc('claim_username', {
      p_username: cleaned,
    })
    setBusy(false)

    if (claimError) {
      if (claimError.message.includes('username_taken')) {
        setError('Bu kullanıcı adı alınmış, başka bir tane dene.')
      } else if (claimError.message.includes('invalid_username')) {
        setError('Kullanıcı adı 3 ile 20 karakter arasında olmalı.')
      } else {
        setError('Bir şeyler ters gitti, tekrar dener misin?')
      }
      return
    }
    setUsername(data)
    setScreen('ready')
  }

  const resuming = (status?.answers?.length ?? 0) > 0

  return (
    <div className="app">
      <h1 className="title">Dost Musun Yabancı mı?</h1>

      {screen === 'loading' && (
        <div className="card">
          <p className="subtitle">Yükleniyor...</p>
        </div>
      )}

      {screen === 'error' && (
        <div className="card">
          <p className="error">Bağlantı kurulamadı. Sayfayı yenileyip tekrar dene.</p>
        </div>
      )}

      {screen === 'username' && (
        <div className="card">
          <p className="subtitle">Beni gerçekten tanıyor musun?</p>
          <input
            className="input"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="Kullanıcı adını giriniz, kendi adınız olursa sevinirim!!!!"
            maxLength={20}
          />
          <button className="button" onClick={handleConfirm} disabled={busy}>
            {busy ? 'Kontrol ediliyor...' : 'Onayla'}
          </button>
          {error && <p className="error">{error}</p>}
        </div>
      )}

      {screen === 'ready' && (
        <div className="card">
          <p className="subtitle">Hoş geldin, {username}!</p>
          <p className="big-text">
            {resuming ? 'Kaldığın yerden devam ediyoruz' : 'Hazırsanız başlıyoruz'}
          </p>
          <button className="button" onClick={() => setScreen('quiz')}>
            {resuming ? 'Devam et' : 'Başla'}
          </button>
        </div>
      )}

      {screen === 'quiz' && (
        <Quiz
          initialAnswers={status?.answers ?? []}
          onFinish={(score, total) => {
            setResult({ score, total })
            setScreen('result')
          }}
        />
      )}

      {screen === 'result' && (
        <div className="card">
          <p className="subtitle">{username}, testi bitirdin! Test bir kez çözülebiliyor, işte sonucun:</p>
          <p className="big-text">
            {result.score} / {result.total}
          </p>
          <button className="button" onClick={() => setScreen('leaderboard')}>
            Sıralamayı gör
          </button>
        </div>
      )}

      {screen === 'leaderboard' && (
        <Leaderboard username={username} onBack={() => setScreen('result')} />
      )}
    </div>
  )
}

export default App