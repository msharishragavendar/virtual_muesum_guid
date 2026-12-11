import { useEffect, useState } from 'react';
import type { DigLanguage } from './MuseumTimeline';

export interface QuizQuestion {
  id: string;
  topic: string;
  tamilTopic: string;
  questionEn: string;
  questionTa: string;
  optionsEn: string[];
  optionsTa: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTa: string;
  exhibitRef: {
    gallery: string;
    exhibitId: string;
  };
}

interface MuseumQuizProps {
  lang: DigLanguage;
}

export function MuseumQuiz({ lang }: MuseumQuizProps) {
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/assets/museum/digital-experience/metadata/museum_quiz_data.json')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (active && Array.isArray(data.questions)) {
          setQuestions(data.questions);
        }
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load quiz data');
      });
    return () => {
      active = false;
    };
  }, []);

  if (error) {
    return <div className="dig-error">Unable to load quiz: {error}</div>;
  }
  if (questions.length === 0) {
    return <div className="dig-loading">Loading Museum Quiz...</div>;
  }

  const isTa = lang === 'ta';

  const handleRestart = () => {
    setIndex(0);
    setSelectedOption(null);
    setScore(0);
    setCompleted(false);
  };

  if (completed) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <div className="dig-panel dig-quiz-summary">
        <span className="dig-badge-gold">
          {isTa ? 'வினாடி வினா நிறைவுற்றது' : 'QUIZ COMPLETE'}
        </span>
        <h3>
          {isTa
            ? `உங்கள் மதிப்பெண்: ${score} / ${questions.length} (${pct}%)`
            : `Your Score: ${score} / ${questions.length} (${pct}%)`}
        </h3>
        <p className="dig-para">
          {pct >= 75
            ? isTa
              ? 'சிறப்பு! அருங்காட்சியகக் கூடங்களின் வரலாறு மற்றும் கலை நுணுக்கங்களை நன்கு அறிந்துள்ளீர்கள்.'
              : 'Excellent work! You have mastered the museum heritage collections across all five galleries.'
            : isTa
            ? 'நன்று! மேலும் பல கலைப்பொருட்கள் மற்றும் வரலாற்றுத் தகவல்களைக் கூடங்களில் கண்டறியுங்கள்.'
            : 'Good effort! Explore the Virtual Museum galleries or Digital Artifact Explorer to review any topic.'}
        </p>
        <button type="button" className="dig-action-btn" onClick={handleRestart}>
          ↺ {isTa ? 'மீண்டும் தொடங்கு' : 'Restart Quiz'}
        </button>
      </div>
    );
  }

  const q = questions[index];
  const answered = selectedOption !== null;
  const options = isTa ? q.optionsTa : q.optionsEn;

  const handlePick = (optIdx: number) => {
    if (answered) return;
    setSelectedOption(optIdx);
    if (optIdx === q.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setCompleted(true);
    } else {
      setIndex((i) => i + 1);
      setSelectedOption(null);
    }
  };

  return (
    <div className="dig-panel">
      <div className="dig-quiz-top">
        <span className="dig-badge-teal">
          {isTa ? q.tamilTopic : q.topic}
        </span>
        <span className="dig-step-count">
          {isTa ? 'வினா' : 'Question'} {index + 1} / {questions.length} •{' '}
          {isTa ? 'மதிப்பெண்' : 'Score'}: {score}
        </span>
      </div>

      <h3 className="dig-quiz-q" lang={isTa ? 'ta' : 'en'}>
        {isTa ? q.questionTa : q.questionEn}
      </h3>
      <p className="dig-quiz-alt" lang={isTa ? 'en' : 'ta'}>
        {isTa ? q.questionEn : q.questionTa}
      </p>

      <div className="dig-quiz-options" role="radiogroup">
        {options.map((opt, idx) => {
          let stateCls = '';
          if (answered) {
            if (idx === q.correctIndex) stateCls = 'correct';
            else if (idx === selectedOption) stateCls = 'wrong';
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={answered}
              className={`dig-quiz-opt ${stateCls}`}
              onClick={() => handlePick(idx)}
              lang={isTa ? 'ta' : 'en'}
            >
              <span className="dig-opt-letter">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>

      {answered && (
        <div
          className={`dig-quiz-feedback ${
            selectedOption === q.correctIndex ? 'ok' : 'err'
          }`}
          role="status"
        >
          <strong>
            {selectedOption === q.correctIndex
              ? isTa
                ? '✓ சரியான பதில்!'
                : '✓ Correct!'
              : isTa
              ? '✕ தவறான பதில்'
              : '✕ Incorrect'}
          </strong>
          <p lang={isTa ? 'ta' : 'en'}>
            {isTa ? q.explanationTa : q.explanationEn}
          </p>
          <p className="dig-quiz-ref">
            {q.exhibitRef.gallery} • <code>{q.exhibitRef.exhibitId}</code>
          </p>
        </div>
      )}

      <footer className="dig-subfooter">
        <button type="button" className="hud-pill-btn" onClick={handleRestart}>
          ↺ {isTa ? 'மறுதொடக்கம்' : 'Restart'}
        </button>
        {answered && (
          <button type="button" className="dig-action-btn" onClick={handleNext}>
            {index + 1 >= questions.length
              ? isTa
                ? 'முடிவைப் பார் →'
                : 'Finish & See Score →'
              : isTa
              ? 'அடுத்த வினா →'
              : 'Next Question →'}
          </button>
        )}
      </footer>
    </div>
  );
}
