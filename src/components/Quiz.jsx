import { useEffect, useState } from 'react'
import { supabase } from '../supabaseClient'

const LETTERS = ['A', 'B', 'C', 'D']

function Quiz({ initialAnswers, onFinish }) {
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [failed, setFailed] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState({})
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  // Soruları sunucudan çek, daha önce verilmiş cevapları yerleştir
  useEffect(() => {
    async function load() {
      const { data, error: loadError } = await supabase
        .from('questions')
        .select('id, text, options')
        .order('position')

      if (loadError || !data) {
        setFailed(true)
        setLoading(false)
        return
      }

      const saved = {}
      data.forEach((q, i) => {
        const a = initialAnswers.find((x) => x.question_id === q.id)
        if (a) {
          saved[i] = {
            selected: a.selected_index,
            checked: true,
            isCorrect: a.is_correct,
            message: a.message,
          }
        }
      })

      setQuestions(data)
      setAnswers(saved)
      const firstOpen = data.findIndex((_, i) => !saved[i])
      setCurrent(firstOpen === -1 ? data.length - 1 : firstOpen)
      setLoading(false)
    }
    load()
  }, [])

  if (loading) {
    return (
      <div className="card">
        <p className="subtitle">Sorular yükleniyor...</p>
      </div>
    )
  }

  if (failed) {
    return (
      <div className="card">
        <p className="error">Sorular yüklenemedi. Sayfayı yenileyip tekrar dene.</p>
      </div>
    )
  }

  const question = questions[current]
  const answer = answers[current] ?? { selected: null, checked: false }
  const total = questions.length
  const isLast = current === total - 1

  function selectOption(index) {
    if (answer.checked) return
    setAnswers({ ...answers, [current]: { selected: index, checked: false } })
  }

  // Cevabı sunucuya gönder, doğru mu yanlış mı ve mesajı geri al
  async function checkAnswer() {
    setBusy(true)
    setError('')
    const { data, error: checkError } = await supabase.rpc('check_answer', {
      p_question_id: question.id,
      p_selected: answer.selected,
    })
    setBusy(false)

    if (checkError) {
      setError('Cevap kontrol edilemedi, tekrar dene.')
      return
    }
    setAnswers({
      ...answers,
      [current]: {
        selected: data.selected_index,
        checked: true,
        isCorrect: data.is_correct,
        message: data.message,
      },
    })
  }

  async function goNext() {
    if (!isLast) {
      setCurrent(current + 1)
      return
    }
    setBusy(true)
    setError('')
    const { data, error: finishError } = await supabase.rpc('finish_quiz')
    setBusy(false)

    if (finishError) {
      setError('Sonuç kaydedilemedi, tekrar dene.')
      return
    }
    onFinish(data.score, data.total)
  }

  return (
    <div className="card quiz">
      <div className="progress-info">
        {current + 1}/{total}
      </div>
      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{ width: `${((current + 1) / total) * 100}%` }}
        />
      </div>

      <h2 className="question">{question.text}</h2>

      <div className="options">
        {question.options.map((option, index) => {
          let className = 'option'
          if (answer.selected === index) {
            if (!answer.checked) className += ' selected'
            else className += answer.isCorrect ? ' correct' : ' wrong'
          }
          return (
            <button
              key={index}
              className={className}
              onClick={() => selectOption(index)}
              disabled={answer.checked}
            >
              <span className="letter">{LETTERS[index]}</span>
              {option.text}
            </button>
          )
        })}
      </div>

      {answer.checked && (
        <div className={`message ${answer.isCorrect ? 'message-correct' : 'message-wrong'}`}>
          {answer.message}
        </div>
      )}

      {error && <p className="error">{error}</p>}

      <div className="actions">
        {!answer.checked && (
          <button
            className="button"
            onClick={checkAnswer}
            disabled={answer.selected === null || busy}
          >
            {busy ? 'Kontrol ediliyor...' : 'Cevabı kontrol et'}
          </button>
        )}
        {answer.checked && (
          <button className="button" onClick={goNext} disabled={busy}>
            {isLast ? 'Sonuçları Gör' : 'Sonraki soru'}
          </button>
        )}
        {current > 0 && (
          <button
            className="button button-secondary"
            onClick={() => setCurrent(current - 1)}
          >
            Önceki soru
          </button>
        )}
      </div>
    </div>
  )
}

export default Quiz