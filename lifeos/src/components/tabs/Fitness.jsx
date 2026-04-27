import { useState } from 'react';
import { callClaude } from '../../utils/callClaude';
import { useStorage } from '../../hooks/useStorage';
import { Section, AskBox } from '../shared/UI';
import StatGrid from '../shared/StatGrid';
import Card from '../shared/Card';

const workoutDef = [
  { day: 'Mon', type: 'Push', done: true,  exercises: 'Bench, OHP, Triceps'    },
  { day: 'Tue', type: 'Pull', done: true,  exercises: 'Rows, Pullups, Biceps'  },
  { day: 'Wed', type: 'Legs', done: false, exercises: 'Squat, Lunges, Calves'  },
  { day: 'Thu', type: 'Rest', done: true,  exercises: 'Active Recovery'         },
  { day: 'Fri', type: 'Push', done: false, exercises: 'Bench, OHP, Triceps'    },
  { day: 'Sat', type: 'Pull', done: false, exercises: 'Rows, Pullups, Biceps'  },
  { day: 'Sun', type: 'Rest', done: false, exercises: 'Rest Day'               },
];

const typeColor = (type) => {
  if (type === 'Push') return { bg: '#E6F1FB', c: '#185FA5' };
  if (type === 'Pull') return { bg: '#FAEEDA', c: '#854F0B' };
  if (type === 'Legs') return { bg: '#EAF3DE', c: '#3B6D11' };
  return { bg: 'var(--color-background-secondary)', c: 'var(--color-text-secondary)' };
};

export default function Fitness() {
  const [workouts, setWorkouts]         = useStorage('workouts', workoutDef);
  const [fitnessQ, setFitnessQ]         = useState('');
  const [fitnessResult, setFitnessResult] = useStorage('fitnessResult', '');
  const [fitnessLoading, setFitnessLoading] = useState(false);

  const toggleWorkout = (i) => {
    const u = [...workouts];
    u[i] = { ...u[i], done: !u[i].done };
    setWorkouts(u);
  };

  const askFitness = async () => {
    setFitnessLoading(true);
    setFitnessResult('');
    const done = workouts.filter(w => w.done && w.type !== 'Rest').length;
    const r = await callClaude(
      `Fitness coach. User completed ${done} workouts this week (push/pull/legs split). Question: "${fitnessQ}". Practical advice on training, nutrition, recovery for a busy person.`
    );
    setFitnessResult(r);
    setFitnessLoading(false);
  };

  return (
    <div>
      <StatGrid stats={[
        { label: 'Workouts done', val: `${workouts.filter(w => w.done && w.type !== 'Rest').length} / 5` },
        { label: 'Rest days',     val: `${workouts.filter(w => w.done && w.type === 'Rest').length}` },
        { label: 'Days logged',   val: `${workouts.filter(w => w.done).length} / 7` },
      ]} />

      <Section title="This week — tap to log">
        {workouts.map((w, i) => {
          const tc = typeColor(w.type);
          return (
            <Card
              key={i}
              style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', marginBottom: 8, opacity: w.type === 'Rest' ? 0.7 : 1 }}
              onClick={() => toggleWorkout(i)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: w.done ? tc.bg : 'var(--color-background-secondary)', border: `1.5px solid ${w.done ? tc.c : 'var(--color-border-tertiary)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, color: tc.c, fontWeight: 500, flexShrink: 0 }}>
                  {w.done ? '✓' : ''}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 500 }}>{w.day}</div>
                  <div style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>{w.exercises}</div>
                </div>
              </div>
              <span style={{ fontSize: 12, padding: '4px 12px', borderRadius: 20, background: tc.bg, color: tc.c, fontWeight: 500 }}>{w.type}</span>
            </Card>
          );
        })}
      </Section>

      <Section title="Ask your fitness coach">
        <AskBox
          value={fitnessQ}
          onChange={setFitnessQ}
          placeholder="Help me build muscle, what should I eat today, recovery tips..."
          loading={fitnessLoading}
          result={fitnessResult}
          onAsk={askFitness}
        />
      </Section>
    </div>
  );
}
