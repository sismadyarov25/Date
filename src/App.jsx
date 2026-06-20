import { useState, useCallback, useEffect, useRef } from 'react'

/* ───────── floating hearts background ───────── */
function FloatingHearts() {
  const hearts = ['💕', '💗', '🌸', '✨', '💖', '🩷', '🤍', '♡']
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {Array.from({ length: 18 }).map((_, i) => (
        <span
          key={i}
          className="floating-heart"
          style={{
            left: `${Math.random() * 100}%`,
            '--duration': `${10 + Math.random() * 12}s`,
            '--delay': `${Math.random() * 8}s`,
            '--size': `${14 + Math.random() * 18}px`,
          }}
        >
          {hearts[i % hearts.length]}
        </span>
      ))}
    </div>
  )
}

/* ───────── confetti burst ───────── */
function Confetti({ show }) {
  if (!show) return null
  const pieces = ['🎉', '💕', '✨', '🩷', '💗', '🌸', '🎊', '💖', '♡', '🤍']
  return (
    <>
      {Array.from({ length: 40 }).map((_, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            '--fall-duration': `${2 + Math.random() * 3}s`,
            '--fall-delay': `${Math.random() * 0.8}s`,
            '--confetti-size': `${16 + Math.random() * 20}px`,
          }}
        >
          {pieces[i % pieces.length]}
        </span>
      ))}
    </>
  )
}

/* ───────── step wrapper for transitions ───────── */
function StepWrapper({ children, stepKey }) {
  const [animClass, setAnimClass] = useState('step-enter')

  useEffect(() => {
    setAnimClass('step-enter')
  }, [stepKey])

  return (
    <div key={stepKey} className={`${animClass} w-full flex flex-col items-center`}>
      {children}
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   STEP 1 — Главный вопрос
   ═══════════════════════════════════════════════════ */
function Step1({ onYes }) {
  const noRef = useRef(null)
  const containerRef = useRef(null)
  const [noCount, setNoCount] = useState(0)

  const teasePhrases = [
    'Нет 😢',
    'Ты уверена? 🥺',
    'Серьёзно?? 😭',
    'Подумай ещё! 💔',
    'Неееет 😩',
    'Ну пожааалуйста? 🥹',
    'Не делай так 😿',
    'Я заплачу 🥲',
    'Последний шанс! 💕',
    'Поймай меня! 🏃‍♀️',
  ]

  const moveNoButton = useCallback(() => {
    const btn = noRef.current
    const container = containerRef.current
    if (!btn || !container) return

    const vw = window.innerWidth
    const vh = window.innerHeight
    const btnRect = btn.getBoundingClientRect()

    // Keep inside viewport with some padding
    const maxX = vw - btnRect.width - 20
    const maxY = vh - btnRect.height - 20
    const newX = 20 + Math.random() * (maxX - 20)
    const newY = 20 + Math.random() * (maxY - 20)

    btn.style.position = 'fixed'
    btn.style.left = `${newX}px`
    btn.style.top = `${newY}px`
    btn.style.zIndex = '50'
    btn.style.transition = 'none'

    setNoCount((c) => c + 1)
  }, [])

  return (
    <div ref={containerRef} className="flex flex-col items-center text-center px-6 py-8 max-w-md mx-auto">
      {/* cute image */}
      <div className="bounce-animation mb-6">
        <div className="text-7xl sm:text-8xl">🐶</div>
      </div>

      <h1
        className="text-3xl sm:text-4xl font-bold text-rose-600 mb-3"
        style={{ fontFamily: 'var(--font-script)' }}
      >
        Пойдёшь со мной гулять? 🌸
      </h1>
      <p className="text-rose-400 text-base sm:text-lg mb-10 font-light">
        Это очень важный вопрос...
      </p>

      {/* buttons */}
      <div className="flex flex-col sm:flex-row gap-4 items-center w-full sm:w-auto">
        <button
          id="yes-button"
          onClick={onYes}
          className="pulse-glow w-full sm:w-auto px-10 py-4 rounded-2xl bg-gradient-to-r from-rose-400 to-pink-400
                     text-white font-semibold text-lg tracking-wide
                     hover:from-rose-500 hover:to-pink-500 hover:scale-105
                     active:scale-95 transition-all duration-300 cursor-pointer
                     shadow-lg shadow-rose-200/50"
        >
          ДА ❤️
        </button>

        <button
          ref={noRef}
          id="no-button"
          onMouseEnter={moveNoButton}
          onTouchStart={(e) => {
            e.preventDefault()
            moveNoButton()
          }}
          className="w-full sm:w-auto px-8 py-3 rounded-2xl bg-gray-100 text-gray-400
                     font-medium text-sm border border-gray-200
                     hover:bg-gray-200 transition-all duration-200 cursor-pointer"
        >
          {teasePhrases[Math.min(noCount, teasePhrases.length - 1)]}
        </button>
      </div>

      {noCount > 2 && (
        <p className="mt-6 text-xs text-rose-300 animate-pulse">
          От этого не сбежишь... просто скажи ДА! 💕
        </p>
      )}
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   STEP 2 — Реакция
   ═══════════════════════════════════════════════════ */
function Step2({ onNext }) {
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 4000)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <Confetti show={showConfetti} />
      <div className="flex flex-col items-center text-center px-6 py-8 max-w-md mx-auto">
        <div className="heartbeat mb-6">
          <div className="text-7xl sm:text-8xl">😳</div>
        </div>

        <h1
          className="text-3xl sm:text-4xl font-bold text-rose-600 mb-3"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Подожди, ты правда сказала ДА?!
        </h1>
        <p className="text-rose-400 text-base sm:text-lg mb-4 font-light">
          Я на самом деле не думал, что ты согласишься...
        </p>

        <div className="text-5xl mb-8 bounce-animation">🥹💕</div>

        <p className="text-rose-300 text-sm mb-8 max-w-xs">
          Ладно-ладно, дай мне собраться. Нам нужно кое-что спланировать!
        </p>

        <button
          id="next-step-button"
          onClick={onNext}
          className="px-10 py-4 rounded-2xl bg-gradient-to-r from-rose-400 to-pink-400
                     text-white font-semibold text-lg tracking-wide
                     hover:from-rose-500 hover:to-pink-500 hover:scale-105
                     active:scale-95 transition-all duration-300 cursor-pointer
                     shadow-lg shadow-rose-200/50"
        >
          Дальше ➡️
        </button>
      </div>
    </>
  )
}

/* ═══════════════════════════════════════════════════
   STEP 3 — Выбор даты и времени
   ═══════════════════════════════════════════════════ */
function Step3({ onNext }) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')

  const timeSlots = [
    '11:00 ☀️',
    '12:00 🌤️',
    '13:00 🍽️',
    '14:00 🌸',
    '17:00 🌅',
    '18:00 🌇',
    '19:00 🌙',
    '20:00 ✨',
    '21:00 🌟',
  ]

  const canProceed = date && time

  return (
    <div className="flex flex-col items-center text-center px-6 py-8 max-w-md mx-auto w-full">
      <div className="bounce-animation mb-6">
        <div className="text-6xl sm:text-7xl">📅</div>
      </div>

      <h1
        className="text-3xl sm:text-4xl font-bold text-rose-600 mb-2"
        style={{ fontFamily: 'var(--font-script)' }}
      >
        Когда ты свободна? 📅
      </h1>
      <p className="text-rose-400 text-base mb-8 font-light">
        Выбери день и время ✨
      </p>

      {/* Date picker */}
      <div className="w-full max-w-xs mb-5">
        <label className="block text-left text-sm font-medium text-rose-400 mb-2">
          Выбери дату 🗓️
        </label>
        <div className="relative">
          <input
            id="date-picker"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            className="w-full px-5 py-3.5 rounded-2xl border-2 border-rose-200
                       bg-white/70 backdrop-blur-sm text-rose-600
                       focus:border-rose-400 focus:outline-none focus:ring-4 focus:ring-rose-100
                       transition-all duration-300 text-base font-medium
                       placeholder:text-rose-300"
          />
        </div>
      </div>

      {/* Time selector */}
      <div className="w-full max-w-xs mb-8">
        <label className="block text-left text-sm font-medium text-rose-400 mb-2">
          Выбери время ⏰
        </label>
        <div className="grid grid-cols-3 gap-2">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              onClick={() => setTime(slot)}
              className={`px-2 py-2.5 rounded-xl text-xs sm:text-sm font-medium
                transition-all duration-300 cursor-pointer border-2
                ${
                  time === slot
                    ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white border-transparent shadow-lg shadow-rose-200/40 scale-105'
                    : 'bg-white/60 text-rose-500 border-rose-100 hover:border-rose-300 hover:bg-white/80'
                }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <button
        id="set-date-button"
        onClick={() => canProceed && onNext({ date, time })}
        disabled={!canProceed}
        className={`px-10 py-4 rounded-2xl font-semibold text-lg tracking-wide
                   transition-all duration-300 cursor-pointer
                   ${
                     canProceed
                       ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:from-rose-500 hover:to-pink-500 hover:scale-105 active:scale-95 shadow-lg shadow-rose-200/50'
                       : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                   }`}
      >
        Договорились! 💕
      </button>
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   STEP 4 — Выбор еды
   ═══════════════════════════════════════════════════ */
const foodOptions = [
  { emoji: '🍕', label: 'Пицца' },
  { emoji: '🍣', label: 'Суши' },
  { emoji: '🍔', label: 'Бургеры' },
  { emoji: '🍝', label: 'Паста' },
  { emoji: '🌮', label: 'Тако' },
  { emoji: '🍜', label: 'Рамен' },
]

function Step4({ onNext }) {
  const [selected, setSelected] = useState(null)

  return (
    <div className="flex flex-col items-center text-center px-6 py-8 max-w-lg mx-auto w-full">
      <div className="bounce-animation mb-4">
        <div className="text-6xl sm:text-7xl">🍽️</div>
      </div>

      <h1
        className="text-3xl sm:text-4xl font-bold text-rose-600 mb-1"
        style={{ fontFamily: 'var(--font-script)' }}
      >
        Что будем есть? 🍕🍣🍔
      </h1>
      <p className="text-rose-400 text-base mb-8 font-light">Выбери настроение</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 w-full max-w-sm mb-8">
        {foodOptions.map((food) => {
          const isSelected = selected === food.label
          return (
            <button
              key={food.label}
              id={`food-${food.label.toLowerCase()}`}
              onClick={() => setSelected(food.label)}
              className={`flex flex-col items-center justify-center p-5 sm:p-6 rounded-2xl
                transition-all duration-300 cursor-pointer border-2
                ${
                  isSelected
                    ? 'card-selected border-rose-400 bg-gradient-to-br from-rose-50 to-pink-50 scale-105'
                    : 'border-rose-100 bg-white/50 backdrop-blur-sm hover:border-rose-300 hover:bg-white/70 hover:scale-102'
                }`}
            >
              <span className={`text-4xl sm:text-5xl mb-2 transition-transform duration-300 ${isSelected ? 'scale-110' : ''}`}>
                {food.emoji}
              </span>
              <span className={`text-sm font-semibold transition-colors duration-300 ${isSelected ? 'text-rose-600' : 'text-rose-400'}`}>
                {food.label}
              </span>
              {isSelected && (
                <span className="text-xs text-rose-400 mt-1">Выбрано ✓</span>
              )}
            </button>
          )
        })}
      </div>

      <button
        id="confirm-food-button"
        onClick={() => selected && onNext(selected)}
        disabled={!selected}
        className={`px-10 py-4 rounded-2xl font-semibold text-lg tracking-wide
                   transition-all duration-300 cursor-pointer
                   ${
                     selected
                       ? 'bg-gradient-to-r from-rose-400 to-pink-400 text-white hover:from-rose-500 hover:to-pink-500 hover:scale-105 active:scale-95 shadow-lg shadow-rose-200/50'
                       : 'bg-gray-100 text-gray-300 cursor-not-allowed'
                   }`}
      >
        Выглядит вкусно! 🤤
      </button>
    </div>
  )
}

/* ═══════════════════════════════════════════════════
   STEP 5 — Финальное любовное письмо
   ═══════════════════════════════════════════════════ */
function Step5({ dateInfo, food }) {
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setShowConfetti(false), 5000)
    return () => clearTimeout(t)
  }, [])

  // Format date nicely in Russian
  const formattedDate = dateInfo?.date
    ? new Date(dateInfo.date + 'T00:00:00').toLocaleDateString('ru-RU', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      })
    : 'скоро'

  return (
    <>
      <Confetti show={showConfetti} />
      <div className="flex flex-col items-center text-center px-6 py-8 max-w-md mx-auto w-full">
        <div className="heartbeat mb-4">
          <div className="text-6xl sm:text-7xl">💌</div>
        </div>

        <h1
          className="shimmer-text text-3xl sm:text-4xl font-bold mb-6"
          style={{ fontFamily: 'var(--font-script)' }}
        >
          Хорошо, что не сказала нет.
        </h1>

        {/* Love letter card */}
        <div className="letter-reveal w-full max-w-sm">
          <div
            className="relative bg-white/70 backdrop-blur-md rounded-3xl p-8 sm:p-10
                        border-2 border-rose-100 shadow-xl shadow-rose-100/30"
          >
            {/* Decorative stamp */}
            <div className="absolute -top-4 -right-3 text-3xl rotate-12">💕</div>

            <p className="text-rose-500 text-sm font-medium mb-4 text-left">Привет! 👋</p>

            <p className="text-rose-600 text-base leading-relaxed text-left mb-4">
              Будь готова, я заеду за тобой 🚗
            </p>

            <div className="bg-rose-50/80 rounded-2xl p-4 mb-4 text-left space-y-1.5">
              <p className="text-rose-500 text-sm">
                📅 <span className="font-semibold">{formattedDate}</span>
              </p>
              <p className="text-rose-500 text-sm">
                ⏰ <span className="font-semibold">{dateInfo?.time || 'скоро'}</span>
              </p>
              <p className="text-rose-500 text-sm">
                🍽️ <span className="font-semibold">{food || 'Что-нибудь вкусное'}</span>
              </p>
            </div>

            <p className="text-rose-400 text-sm italic text-left mb-2">
              P.S. Сделал тебе сайт на обеде, ничего такого. ✨
            </p>

            <div className="text-right mt-4">
              <p
                className="text-rose-500 text-lg font-semibold"
                style={{ fontFamily: 'var(--font-script)' }}
              >
                До встречи! 🤗
              </p>
            </div>
          </div>
        </div>

        {/* Cute footer */}
        <div className="mt-10 flex flex-col items-center gap-2">
          <div className="flex gap-1 text-lg">
            <span className="bounce-animation" style={{ animationDelay: '0s' }}>💗</span>
            <span className="bounce-animation" style={{ animationDelay: '0.2s' }}>🩷</span>
            <span className="bounce-animation" style={{ animationDelay: '0.4s' }}>💕</span>
          </div>
          <p className="text-rose-300 text-xs font-light tracking-widest uppercase">
            Спасибо, что согласилась! 🥹
          </p>
        </div>
      </div>
    </>
  )
}

/* ═══════════════════════════════════════════════════
   APP — управляет всеми шагами
   ═══════════════════════════════════════════════════ */
export default function App() {
  const [step, setStep] = useState(1)
  const [transitioning, setTransitioning] = useState(false)
  const [dateInfo, setDateInfo] = useState(null)
  const [food, setFood] = useState(null)

  const goToStep = useCallback(
    (next, data) => {
      setTransitioning(true)
      setTimeout(() => {
        if (data?.date) setDateInfo(data)
        if (typeof data === 'string') setFood(data)
        setStep(next)
        setTransitioning(false)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }, 400)
    },
    [],
  )

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <FloatingHearts />

      {/* Progress indicator */}
      {step > 1 && step < 5 && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 flex gap-2">
          {[1, 2, 3, 4, 5].map((s) => (
            <div
              key={s}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                s <= step
                  ? 'w-8 bg-gradient-to-r from-rose-400 to-pink-400'
                  : 'w-4 bg-rose-200/40'
              }`}
            />
          ))}
        </div>
      )}

      {/* Main content */}
      <main
        className={`relative z-10 w-full flex items-center justify-center min-h-screen py-10 px-4
          transition-opacity duration-400 ${transitioning ? 'opacity-0' : 'opacity-100'}`}
      >
        {step === 1 && (
          <StepWrapper stepKey="step1">
            <Step1 onYes={() => goToStep(2)} />
          </StepWrapper>
        )}
        {step === 2 && (
          <StepWrapper stepKey="step2">
            <Step2 onNext={() => goToStep(3)} />
          </StepWrapper>
        )}
        {step === 3 && (
          <StepWrapper stepKey="step3">
            <Step3 onNext={(data) => goToStep(4, data)} />
          </StepWrapper>
        )}
        {step === 4 && (
          <StepWrapper stepKey="step4">
            <Step4 onNext={(data) => goToStep(5, data)} />
          </StepWrapper>
        )}
        {step === 5 && (
          <StepWrapper stepKey="step5">
            <Step5 dateInfo={dateInfo} food={food} />
          </StepWrapper>
        )}
      </main>
    </div>
  )
}
