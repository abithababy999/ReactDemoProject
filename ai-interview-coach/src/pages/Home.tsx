import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/NavBar';
import Card from '../components/Card';
import Button from '../components/Button';
import Badge from '../components/Badge';
import { Role, Difficulty } from '../types';
import {
  FiCode, FiServer, FiCheckSquare, FiLayers
} from 'react-icons/fi';

const roles: { value: Role; label: string; icon: React.ReactNode; desc: string }[] = [
  { value: 'frontend', label: 'Frontend', icon: <FiCode size={24} />, desc: 'React, CSS, TypeScript' },
  { value: 'backend',  label: 'Backend',  icon: <FiServer size={24} />, desc: 'Node, APIs, Databases' },
  { value: 'qa',       label: 'QA Engineer', icon: <FiCheckSquare size={24} />, desc: 'Testing, Playwright, Jest' },
  { value: 'fullstack',label: 'Full Stack',  icon: <FiLayers size={24} />, desc: 'End-to-end development' },
];

const difficulties: Difficulty[] = ['easy', 'medium', 'hard'];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState<Role | null>(null);
  const [selectedDiff, setSelectedDiff] = useState<Difficulty>('medium');

  const handleStart = () => {
    if (!selectedRole) return;
    navigate('/practice', {
      state: { role: selectedRole, difficulty: selectedDiff }
    });
  };

  return (
    <>
      <Navbar />
      <div className="page">
        <div className="hero">
          <h1>Ace your next interview</h1>
          <p className="hero__sub">
            AI-powered practice sessions tailored to your role. Get real feedback, improve fast.
          </p>
        </div>

        <section>
          <h2 className="section-title">Select your role</h2>
          <div className="role-grid">
            {roles.map(r => (
              <Card
                key={r.value}
                className={`role-card ${selectedRole === r.value ? 'role-card--active' : ''}`}
              >
                <button
                  className="role-card__btn"
                  onClick={() => setSelectedRole(r.value)}
                >
                  <span className="role-card__icon">{r.icon}</span>
                  <span className="role-card__label">{r.label}</span>
                  <span className="role-card__desc">{r.desc}</span>
                </button>
              </Card>
            ))}
          </div>
        </section>

        <section style={{ marginTop: '2rem' }}>
          <h2 className="section-title">Difficulty</h2>
          <div className="diff-row">
            {difficulties.map(d => (
              <button
                key={d}
                className={`diff-btn ${selectedDiff === d ? 'diff-btn--active' : ''}`}
                onClick={() => setSelectedDiff(d)}
              >
                {d.charAt(0).toUpperCase() + d.slice(1)}
              </button>
            ))}
          </div>
        </section>

        <div style={{ marginTop: '2.5rem' }}>
          <Button
            label={selectedRole ? `Start ${selectedRole} interview` : 'Select a role to start'}
            onClick={handleStart}
            disabled={!selectedRole}
            fullWidth
          />
        </div>
      </div>
    </>
  );
};

export default Home;