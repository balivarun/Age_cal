import { useState } from 'react'
import './App.css'

interface AgeResult {
  years: number
  months: number
  days: number
}

function App() {
  const [dateOfBirth, setDateOfBirth] = useState('')
  const [ageResult, setAgeResult] = useState<AgeResult | null>(null)
  const [isCalculated, setIsCalculated] = useState(false)

  const calculateAge = () => {
    if (!dateOfBirth) return

    const today = new Date()
    const birthDate = new Date(dateOfBirth)

    if (birthDate > today) {
      alert('Birth date cannot be in the future!')
      return
    }

    let years = today.getFullYear() - birthDate.getFullYear()
    let months = today.getMonth() - birthDate.getMonth()
    let days = today.getDate() - birthDate.getDate()

    if (days < 0) {
      months--
      const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0)
      days += lastMonth.getDate()
    }

    if (months < 0) {
      years--
      months += 12
    }

    setAgeResult({ years, months, days })
    setIsCalculated(true)
  }

  const resetCalculator = () => {
    setDateOfBirth('')
    setAgeResult(null)
    setIsCalculated(false)
  }

  return (
    <div className="app">
      <div className="container">
        <div className="header">
          <div className="icon">🎂</div>
          <h1>Age Calculator</h1>
          <p>Calculate your exact age in years, months, and days</p>
        </div>

        <div className="calculator-card">
          <div className="input-section">
            <label htmlFor="dob">Enter Your Date of Birth</label>
            <input
              id="dob"
              type="date"
              value={dateOfBirth}
              onChange={(e) => setDateOfBirth(e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className="date-input"
            />

            <div className="button-group">
              <button
                onClick={calculateAge}
                className="calculate-btn"
                disabled={!dateOfBirth}
              >
                Calculate Age
              </button>

              {isCalculated && (
                <button
                  onClick={resetCalculator}
                  className="reset-btn"
                >
                  Reset
                </button>
              )}
            </div>
          </div>

          {ageResult && (
            <div className="result-section">
              <h2>Your Age</h2>
              <div className="age-display">
                <div className="age-item years">
                  <span className="number">{ageResult.years}</span>
                  <span className="label">Year{ageResult.years !== 1 ? 's' : ''}</span>
                </div>
                <div className="age-item months">
                  <span className="number">{ageResult.months}</span>
                  <span className="label">Month{ageResult.months !== 1 ? 's' : ''}</span>
                </div>
                <div className="age-item days">
                  <span className="number">{ageResult.days}</span>
                  <span className="label">Day{ageResult.days !== 1 ? 's' : ''}</span>
                </div>
              </div>

              <div className="summary">
                <p>You have lived for approximately:</p>
                <div className="stats">
                  <div className="stat">
                    <strong>{ageResult.years * 12 + ageResult.months}</strong> total months
                  </div>
                  <div className="stat">
                    <strong>{Math.floor((new Date().getTime() - new Date(dateOfBirth).getTime()) / (1000 * 60 * 60 * 24))}</strong> total days
                  </div>
                  <div className="stat">
                    <strong>{Math.floor((new Date().getTime() - new Date(dateOfBirth).getTime()) / (1000 * 60 * 60))}</strong> total hours
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App