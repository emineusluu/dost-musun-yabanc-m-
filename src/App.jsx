import Quiz from './components/Quiz'
import { questions } from './data/questions'

import { useState } from 'react'

function App() {
  const [screen, setScreen] = useState('username')
  const [username, setUsername] = useState('')
  const [error, setError] = useState('')
  const [score, setScore] = useState(0)

  function handleConfirm() {
    const cleaned = username.trim()

    if (cleaned.length < 3) {
      setError('Kullanıcı adı en az 3 karakter olmalı.')
      return
    }

    setUsername(cleaned)
    setError('')
    setScreen('ready')
  }

  return (
    <div className="app">
      <h1 className="title">Dost Musun Yabancı mı?</h1>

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
          <button className="button" onClick={handleConfirm}>
            Onayla
          </button>
          {error && <p className="error">{error}</p>}
        </div>
      )}

      {screen === 'ready' && (
        <div className="card">
          <p className="subtitle">Hoş geldin, {username}!</p>
          <p className="big-text">Hazırsanız başlıyoruz</p>
          <button className="button" onClick={() => setScreen('quiz')}>
            Başla
          </button>
        </div>
      )}

            {screen === 'quiz' && (
        <Quiz
          onFinish={(finalScore) => {
            setScore(finalScore)
            setScreen('result')
          }}
        />
      )}

      {screen === 'result' && (
        <div className="card">
          <p className="subtitle">{username}, testi bitirdin!</p>
          <p className="big-text">
            {score} / {questions.length}
          </p>
        </div>
      )}
    </div>
  )
}

export default App