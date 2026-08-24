import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './TypeformLanding.css';
import { fields, thankYouScreen, welcomeScreen } from './formConfig';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const emptyAnswer = (field) => {
  switch (field.type) {
    case 'contact_info':
      return { first_name: '', last_name: '' };
    case 'multiple_choice':
      return { choiceId: null, other: '' };
    default:
      return '';
  }
};

const initialAnswers = () =>
  fields.reduce((acc, field) => {
    acc[field.id] = emptyAnswer(field);
    return acc;
  }, {});

// Returns an error string, or null when the answer satisfies the field.
const validate = (field, answer) => {
  switch (field.type) {
    case 'contact_info': {
      if (!answer.first_name.trim()) return 'Please enter your first name.';
      if (!answer.last_name.trim()) return 'Please enter your last name.';
      return null;
    }
    case 'email': {
      if (!answer.trim()) return 'Please enter your email address.';
      if (!EMAIL_RE.test(answer.trim())) return "Hmm... that email doesn't look right.";
      return null;
    }
    case 'multiple_choice': {
      if (!answer.choiceId) return 'Please make a selection.';
      if (answer.choiceId === 'other' && !answer.other.trim())
        return 'Please tell us a little more.';
      return null;
    }
    case 'yes_no':
      return answer ? null : 'Please make a selection.';
    default:
      return null;
  }
};

const isAnswered = (field, answer) => validate(field, answer) === null;

// Shape the collected answers into a readable submission payload.
const buildSubmission = (answers) =>
  fields.map((field) => {
    const answer = answers[field.id];
    let value = answer;
    if (field.type === 'contact_info') {
      value = `${answer.first_name.trim()} ${answer.last_name.trim()}`.trim();
    } else if (field.type === 'multiple_choice') {
      value =
        answer.choiceId === 'other'
          ? answer.other.trim()
          : (field.choices.find((c) => c.id === answer.choiceId) || {}).label;
    } else if (typeof answer === 'string') {
      value = answer.trim();
    }
    return { id: field.id, question: field.title, type: field.type, value };
  });

function ProgressBar({ value }) {
  return (
    <div className="tf-progress" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)}>
      <div className="tf-progress-fill" style={{ transform: `scaleX(${value})` }} />
    </div>
  );
}

function SubmitButton({ children, onClick }) {
  return (
    <div className="tf-submit-row">
      <button type="button" className="tf-btn" onClick={onClick}>
        {children}
      </button>
      <span className="tf-hint">
        press <kbd>Enter ↵</kbd>
      </span>
    </div>
  );
}

function WelcomeScreen({ onStart }) {
  return (
    <div className="tf-card tf-card--center">
      <h1 className="tf-title tf-title--welcome">{welcomeScreen.title}</h1>
      <p className="tf-desc">{welcomeScreen.description}</p>
      <div className="tf-submit-row tf-submit-row--center">
        <button type="button" className="tf-btn tf-btn--lg" onClick={onStart}>
          {welcomeScreen.buttonText}
        </button>
        <span className="tf-hint">
          press <kbd>Enter ↵</kbd>
        </span>
      </div>
      <p className="tf-meta">{welcomeScreen.timeToComplete}</p>
    </div>
  );
}

function ThankYouScreen() {
  return (
    <div className="tf-card tf-card--center">
      <h1 className="tf-title tf-title--welcome">{thankYouScreen.title}</h1>
      {thankYouScreen.description.map((paragraph) => (
        <p className="tf-desc" key={paragraph.slice(0, 24)}>
          {paragraph}
        </p>
      ))}
    </div>
  );
}

function Question({ field, index, answer, error, onChange, onChooseAndAdvance, onSubmit }) {
  const firstInputRef = useRef(null);

  useEffect(() => {
    if (firstInputRef.current) firstInputRef.current.focus();
  }, [field.id]);

  // Typeform advances on its own a beat after a choice is picked.
  const choose = (choiceId) => onChooseAndAdvance({ ...answer, choiceId });

  return (
    <div className="tf-card">
      <div className="tf-qnum">
        <span>{index + 1}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>

      <h2 className="tf-title">
        {field.title}
        {field.required && <span className="tf-required" title="Required">*</span>}
      </h2>

      {field.type === 'contact_info' && (
        <div className="tf-subfields">
          {field.subfields.map((sub, i) => (
            <label className="tf-subfield" key={sub.key}>
              <span className="tf-sublabel">{sub.title}</span>
              <input
                ref={i === 0 ? firstInputRef : null}
                className="tf-input"
                type="text"
                autoComplete={sub.key === 'first_name' ? 'given-name' : 'family-name'}
                value={answer[sub.key]}
                onChange={(e) => onChange({ ...answer, [sub.key]: e.target.value })}
              />
            </label>
          ))}
        </div>
      )}

      {field.type === 'email' && (
        <input
          ref={firstInputRef}
          className="tf-input tf-input--wide"
          type="email"
          autoComplete="email"
          placeholder="name@example.com"
          value={answer}
          onChange={(e) => onChange(e.target.value)}
        />
      )}

      {field.type === 'multiple_choice' && (
        <div className="tf-choices">
          {field.choices.map((choice, i) => (
            <button
              type="button"
              key={choice.id}
              className={`tf-choice${answer.choiceId === choice.id ? ' is-selected' : ''}`}
              onClick={() => choose(choice.id)}
            >
              <span className="tf-key">{LETTERS[i]}</span>
              <span className="tf-choice-label">{choice.label}</span>
              {answer.choiceId === choice.id && <span className="tf-check">✓</span>}
            </button>
          ))}

          {field.allowOther && (
            <div className={`tf-choice tf-choice--other${answer.choiceId === 'other' ? ' is-selected' : ''}`}>
              <span className="tf-key">{LETTERS[field.choices.length]}</span>
              <input
                className="tf-other-input"
                type="text"
                placeholder="Other"
                value={answer.other}
                onChange={(e) => onChange({ ...answer, choiceId: 'other', other: e.target.value })}
                onFocus={() => onChange({ ...answer, choiceId: 'other' })}
              />
            </div>
          )}
        </div>
      )}

      {field.type === 'yes_no' && (
        <div className="tf-choices tf-choices--compact">
          {['Yes', 'No'].map((label, i) => (
            <button
              type="button"
              key={label}
              className={`tf-choice${answer === label ? ' is-selected' : ''}`}
              onClick={() => onChooseAndAdvance(label)}
            >
              <span className="tf-key">{LETTERS[i === 0 ? 24 : 13]}</span>
              <span className="tf-choice-label">{label}</span>
              {answer === label && <span className="tf-check">✓</span>}
            </button>
          ))}
        </div>
      )}

      {error && <p className="tf-error">{error}</p>}

      {(field.type === 'contact_info' || field.type === 'email' || field.allowOther) && (
        <SubmitButton onClick={onSubmit}>OK</SubmitButton>
      )}
    </div>
  );
}

export default function TypeformLanding({ onSubmit }) {
  // step 0 = welcome, 1..fields.length = questions, last = thank-you
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState(initialAnswers);
  const [error, setError] = useState(null);
  const [direction, setDirection] = useState('down');
  const [autoAdvance, setAutoAdvance] = useState(false);

  const lastStep = fields.length + 1;
  const field = step > 0 && step <= fields.length ? fields[step - 1] : null;

  const progress = useMemo(
    () => fields.filter((f) => isAnswered(f, answers[f.id])).length / fields.length,
    [answers]
  );

  const goTo = useCallback((next, dir) => {
    setDirection(dir);
    setError(null);
    setAutoAdvance(false);
    setStep(next);
  }, []);

  const submitStep = useCallback(() => {
    if (step === 0) return goTo(1, 'down');
    if (step > fields.length) return undefined;

    const current = fields[step - 1];
    const message = validate(current, answers[current.id]);
    if (message) return setError(message);

    if (step === fields.length) {
      const payload = buildSubmission(answers);
      if (onSubmit) onSubmit(payload);
      else console.log('Form submission', payload);
    }
    return goTo(step + 1, 'down');
  }, [answers, goTo, onSubmit, step]);

  const goBack = useCallback(() => {
    if (step > 0 && step <= fields.length) goTo(step - 1, 'up');
  }, [goTo, step]);

  const setAnswer = useCallback(
    (value) => {
      setError(null);
      setAnswers((prev) => ({ ...prev, [field.id]: value }));
    },
    [field]
  );

  // Picking a choice records the answer and asks for an advance. The advance runs
  // from an effect so it sees the committed answer rather than a stale closure.
  const chooseAndAdvance = useCallback(
    (value) => {
      setAnswer(value);
      setAutoAdvance(true);
    },
    [setAnswer]
  );

  useEffect(() => {
    if (!autoAdvance) return undefined;
    const timer = window.setTimeout(() => {
      setAutoAdvance(false);
      submitStep();
    }, 350);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, submitStep]);

  // Enter submits; letter keys pick a choice on choice-based questions.
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        submitStep();
        return;
      }
      if (!field || event.metaKey || event.ctrlKey || event.altKey) return;

      const target = event.target;
      const typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA');
      if (typing) return;

      const key = event.key.toUpperCase();
      if (field.type === 'multiple_choice') {
        const index = LETTERS.indexOf(key);
        const choice = field.choices[index];
        if (choice) {
          event.preventDefault();
          chooseAndAdvance({ ...answers[field.id], choiceId: choice.id });
        }
      } else if (field.type === 'yes_no' && (key === 'Y' || key === 'N')) {
        event.preventDefault();
        chooseAndAdvance(key === 'Y' ? 'Yes' : 'No');
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [answers, chooseAndAdvance, field, submitStep]);

  return (
    <div className="tf-root">
      {step > 0 && step <= fields.length && <ProgressBar value={progress} />}

      <main className="tf-stage">
        <div className={`tf-anim tf-anim--${direction}`} key={step}>
          {step === 0 && <WelcomeScreen onStart={submitStep} />}
          {field && (
            <Question
              field={field}
              index={step - 1}
              answer={answers[field.id]}
              error={error}
              onChange={setAnswer}
              onChooseAndAdvance={chooseAndAdvance}
              onSubmit={submitStep}
            />
          )}
          {step === lastStep && <ThankYouScreen />}
        </div>
      </main>

      {step > 0 && step <= fields.length && (
        <nav className="tf-nav" aria-label="Question navigation">
          <button type="button" className="tf-nav-btn" onClick={goBack} disabled={step === 1} aria-label="Previous question">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="tf-nav-btn" onClick={submitStep} aria-label="Next question">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </nav>
      )}

      <a className="tf-brand" href="https://www.typeform.com/" target="_blank" rel="noreferrer">
        Powered by <strong>Typeform</strong>
      </a>
    </div>
  );
}
