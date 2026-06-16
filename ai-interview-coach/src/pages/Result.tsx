import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/NavBar';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { FiCheckCircle, FiRotateCcw } from 'react-icons/fi';
import { Role, Difficulty } from '../types';

const Results: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { answers, questions, role, difficulty } = (location.state as {
    answers: string[];
    questions: string[];
    role: Role;
    difficulty: Difficulty;
  }) || { answers: [], questions: [], role: 'frontend', difficulty: 'medium' };

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="results-hero">
          <FiCheckCircle size={48} className="results-icon" />
          <h1>Session complete</h1>
          <p>{answers.length} questions answered · {role} · {difficulty}</p>
        </div>

        <div style={{ marginTop: '2rem' }}>
          {questions.map((q, i) => (
            <Card key={i} className="result-card">
              <div className="result-card__header">
                <Badge label={`Q${i + 1}`} variant="neutral" />
                <p className="result-card__question">{q}</p>
              </div>
              <div className="result-card__answer">
                <p className="answer-label">Your answer</p>
                <p className="answer-text">{answers[i] || '—'}</p>
              </div>
              <div className="feedback-placeholder">
                AI feedback will appear here on Day 4
              </div>
            </Card>
          ))}
        </div>

        <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem' }}>
          <Button label="Practice again" onClick={() => navigate('/')} fullWidth />
          <Button label="Retry same session" onClick={() => navigate('/practice', {
            state: { role, difficulty }
          })} variant="secondary" fullWidth />
        </div>
      </div>
    </>
  );
};

export default Results;