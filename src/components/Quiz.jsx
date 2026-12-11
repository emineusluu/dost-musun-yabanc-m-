import { useState } from 'react'
import { questions } from '../data/questions'

const LETTERS = ['A', 'B', 'C', 'D']

function Quiz({ onFinish }) {
  // Şu an kaçıncı sorudayız (0'dan başlar)
  const [current, setCurrent] = useState(0)
  // Verilen cevaplar: { 0: { selected: 2, checked: true }, 1: {...} }
  const [answers, setAnswers] = useState({})

  const question = questions[current]
  const answer = answers[current] ?? { selected: null, checked: false }
  const total = questions.length
  const isLast = current === total - 1
  const isCorrect = answer.checked && answer.selected === question.correctIndex

  function selectOption(index) {
    setAnswers({ ...answers, [current]: { selected: index, checked: false } })
  }

  function checkAnswer() {
    setAnswers({ ...answers, [current]: { ...answer, checked: true } })
  }

  function goNext() {
    if (isLast) {
      const score = questions.filter(
        (q, i) => answers[i]?.selected === q.correctIndex
      ).length
      onFinish(score)
    } else {
      setCurrent(current + 1)
    }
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
            else className += isCorrect ? ' correct' : ' wrong'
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
        <div className={`message ${isCorrect ? 'message-correct' : 'message-wrong'}`}>
          {question.options[answer.selected].message}
        </div>
      )}

      <div className="actions">
        {!answer.checked && (
          <button
            className="button"
            onClick={checkAnswer}
            disabled={answer.selected === null}
          >
            Cevabı kontrol et
          </button>
        )}
        {answer.checked && (
          <button className="button" onClick={goNext}>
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