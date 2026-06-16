import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/NavBar';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import ProgressBar from '../components/ProgressBar';
import Timer from '../components/Timer';
import { Role, Difficulty } from '../types';

const MOCK_QUESTIONS = [
  'Explain the difference between props and state in React.',
  'What is the virtual DOM and how does it work?',
  'How does useEffect work and when would you use it?',
  'What is TypeScript and why would you use it over JavaScript?',
  'Explain CSS flexbox and give a real-world use case.',
];

const Practice: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { role, difficulty } = (location.state as {
    role: Role; difficulty: Difficulty
  }) || { role: 'frontend', difficulty: 'medium' };

  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState('');
  const [answers, setAnswers] = useState<string[]>([]);
  const [timerKey, setTimerKey] = useState(0);

  const question = MOCK_QUESTIONS[currentIndex];
  const isLast = currentIndex === MOCK_QUESTIONS.length - 1;

  const handleSubmit = () => {
    if (!answer.trim()) return;
    const updated = [...answers, answer];
    setAnswers(updated);

    if (isLast) {
      navigate('/results', {
        state: { answers: updated, questions: MOCK_QUESTIONS, role, difficulty }
      });
    } else {
      setCurrentIndex(prev => prev + 1);
      setAnswer('');
      setTimerKey(prev => prev + 1);
    }
  };

  const handleTimerExpire = () => {
    handleSubmit();
  };

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="practice-header">
          <div className="practice-meta">
            <Badge label={role} variant="info" />
            <Badge label={difficulty} variant={
              difficulty === 'easy' ? 'success' :
              difficulty === 'medium' ? 'warning' : 'danger'
            } />
          </div>
          <Timer key={timerKey} seconds={90} onExpire={handleTimerExpire} />
        </div>

        <ProgressBar current={currentIndex + 1} total={MOCK_QUESTIONS.length} />

        <Card className="question-card">
          <p className="question-label">Question {currentIndex + 1}</p>
          <h2 className="question-text">{question}</h2>
        </Card>

        <div className="answer-wrap">
          <textarea
            className="answer-box"
            placeholder="Type your answer here..."
            value={answer}
            onChange={e => setAnswer(e.target.value)}
            rows={6}
          />
          <p className="char-count">{answer.length} characters</p>
        </div>

        <Button
          label={isLast ? 'Finish & see results' : 'Submit & next question'}
          onClick={handleSubmit}
          disabled={!answer.trim()}
          fullWidth
        />
      </div>
    </>
  );
};

export default Practice;