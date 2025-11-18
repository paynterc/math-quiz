import React, { useState, useEffect } from "react";
import "./MathQuizApp.css"

export default function MathQuizApp() {
  const [numQuestions, setNumQuestions] = useState(10);
  const [timePerQuestion, setTimePerQuestion] = useState(5);
  const [minTable, setMinTable] = useState(3);
  const [maxTable, setMaxTable] = useState(9);

  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [answer, setAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!started || finished) return;
    if (timeLeft === 0) {
      nextQuestion(false);
      return;
    }
    const t = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(t);
  }, [timeLeft, started, finished]);

  function startQuiz() {
    const q = [];
    for (let i = 0; i < numQuestions; i++) {
      const a = Math.floor(Math.random() * (maxTable - minTable + 1)) + minTable;
      const b = Math.floor(Math.random() * (maxTable - minTable + 1)) + minTable;
      q.push({ a, b, correct: a * b });
    }
    setQuestions(q.sort(() => Math.random() - 0.5));
    setCurrent(0);
    setScore(0);
    setAnswer("");
    setFinished(false);
    setStarted(true);
    setTimeLeft(timePerQuestion);
  }
  
  
  function resetQuiz() {
    const q = [];
    setCurrent(0);
    setScore(0);
    setAnswer("");
    setFinished(false);
    setStarted(false);
  }

  function submitAnswer() {
    const isCorrect = parseInt(answer) === questions[current].correct;
    nextQuestion(isCorrect);
  }

  function nextQuestion(correct) {
  	setQuestions((prev) => {
	const copy = [...prev];
	copy[current].userAnswer = answer;
	return copy;
	});
  
    if (correct) setScore((s) => s + 1);
    setAnswer("");
    if (current + 1 >= questions.length) {
      setFinished(true);
      setStarted(false);
      return;
    }
    setCurrent((c) => c + 1);
    setTimeLeft(timePerQuestion);
  }

  if (!started && !finished) {
    return (
<div className="quiz-setup-container">
  <h1>Math Quiz Setup</h1>

  <label>
    # Questions
    <input  value={numQuestions} onChange={(e) => setNumQuestions(+e.target.value)} />
  </label>

  <label>
    Time Per Question (seconds)
    <input value={timePerQuestion} onChange={(e) => setTimePerQuestion(+e.target.value)} />
  </label>

  <label>
    Min Table
    <input  value={minTable} onChange={(e) => setMinTable(+e.target.value)} />
  </label>

  <label>
    Max Table
    <input  value={maxTable} onChange={(e) => setMaxTable(+e.target.value)} />
  </label>

  <button onClick={startQuiz} className="quiz-setup-button">Start</button>
</div>
    );
  }

  if (finished) {
  	const percent = Math.round((score / questions.length) * 100);
    return (
      <div className="quiz-summary-container">
        <h1 className="text-2xl font-bold">Quiz Finished</h1>
        <p className="text-lg">Score: {score} / {questions.length}</p>
      <h1 className={`text-4xl font-bold ${percent >= 70 ? 'text-green' : 'text-red'}`}>
		  {percent}% Correct
		</h1>

        <div className="space-y-2 text-left">
{questions.map((q, i) => {
const userAnswer = q.userAnswer;
const correct = userAnswer == q.correct;
return (
<div
  key={i}
  className={`quiz-row ${correct ? 'bg-green-200' : 'bg-red-200'}`}
>
  <div className="quiz-question">{q.a} × {q.b}</div>
  <div>Your answer: {userAnswer}</div>
  <div>Correct answer: {q.correct}</div>
</div>

);
})}
</div>
        
        <button onClick={startQuiz} className="quiz-restart-button">Restart</button>
        <button onClick={resetQuiz} className="quiz-restart-button">Quiz Settings</button>
      </div>
    );
  }

  const q = questions[current];

  return (
<div className="quiz-question-container">
  <h1 className="text-xl font-bold">Question {current + 1} / {questions.length}</h1>

  <div className="quiz-question">{q.a} × {q.b}</div>

  <div className="text-lg">Time Left: {timeLeft}s</div>

  <input
    className="quiz-answer-input"
    type="number"
    value={answer}
    onChange={(e) => setAnswer(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && submitAnswer()}
  />

  <button
    onClick={submitAnswer}
    className="quiz-answer-button"
  >
    Submit
  </button>
</div>

  );
}
