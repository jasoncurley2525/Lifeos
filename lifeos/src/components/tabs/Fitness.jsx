import { useState } from 'react';
import { useStorage } from '../../hooks/useStorage';
import { callClaude } from '../../utils/callClaude';
import { inp, btn, lbl } from '../../utils/styles';
import Spinner from '../shared/Spinner';
import AIBox from '../shared/AIBox';

const workoutDefaults = [
  { day: 'Mon', type: 'Push', done: true,  exercises: 'Bench, OHP, Triceps'   },
  { day: 'Tue', type: 'Pull', done: true,  exercises: 'Rows, Pullups, Biceps' },
  { day: 'Wed', type: 'Legs', done: false, exercises: 'Squat, Lunges, Calves' },
  { day: 'Thu', type: 'Rest', done: true,  exercises: 'Active Recovery'       },
  { day: 'Fri', type: 'Push', done: false, exercises: 'Bench, OHP, Triceps'   },
  { day: 'Sat', type: 'Pull', done: false, exercises: 'Rows, Pullups, Biceps' },
  { day: 'Sun', type: 'Rest', done: false, exercises: 'Rest Day'              },
];

export default function Fitness() {
  const [workouts, setWorkouts] = useStorage('workouts', workoutDefaults);
  const [fitnessQ, setFitnessQ] = useState('');
  const [fitnessResult, setFitnessResult] = useStorage('fitnessResult', '');
  const [fitnessLoading, setFitnessLoading] = useState(false);

  const doneCount = workouts.filter(w => w.done && w.type !== 'Rest').length;
  const daysLogged = workouts.filter(w => w.done).length;

  const toggleWorkout = (i) => {
    const u = [...workouts];
    u[i] = { ...u[i], done: !u[i].done };
    setWorkouts(u);
  };

  const fetchFitness = async () => {
    if (!fitnessQ.trim()) return;
    setFitnessLoading(true);
    setFitnessResult('');
    const r = await callClaude(`You are a fitness coach. User completed ${doneCount} workouts this week (push/pull/legs split). Question: "${fitnessQ}". Give practical advice on training, nutrition, and recovery for a busy person.`);
    setFitnessResult(r);
    setFitnessLoading(false);
  };

  return (
    <div>
      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[
          { label: 'Done this week', val: `${doneCount} workouts` },
          { label: 'Weekly goal',    val: '5 workouts'            },
          { label: 'Days logged',    val: `${daysLogged} days`    },
        ].map((m, i) => (
          <div key={i} className="bg-gray-100 rounded-lg px-3 py-3">
            <div className="text-xs text-gray-500 mb-1">{m.label}</div>
            <div className="text-sm font-medium text-gray-900">{m.val}</div>
          </div>
        ))}
      </div>

      <p className="text-xs text-gray-500 mb-2">Tap to mark complete — saved automatically</p>

      {/* Workout list */}
      {workouts.map((w, i) => (
        <div
          key={i}
          onClick={() => toggleWorkout(i)}
          className={`flex items-center justify-between border rounded-xl px-4 py-2.5 mb-2 cursor-pointer select-none transition-colors ${
            w.type === 'Rest' ? 'opacity-60' : ''
          } ${w.done ? 'bg-green-50 border-green-200' : 'bg-white border-gray-200'}`}
        >
          <div className="flex items-center gap-3">
            <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-medium ${
              w.done ? 'border-green-400 bg-green-100 text-green-700' : 'border-gray-300 text-transparent'
            }`}>
              ✓
            </div>
            <div>
              <div className="font-medium text-sm text-gray-900">{w.day} — {w.type}</div>
              <div className="text-xs text-gray-500">{w.exercises}</div>
            </div>
          </div>
          {w.done && (
            <span className="text-xs text-green-700 bg-green-100 px-2.5 py-0.5 rounded-full">Done</span>
          )}
        </div>
      ))}

      {/* AI coach */}
      <div className="mt-4 border-t border-gray-200 pt-3">
        <label className={lbl}>Ask your AI fitness coach</label>
        <div className="flex gap-2">
          <input
            className={`${inp} flex-1`}
            value={fitnessQ}
            onChange={e => setFitnessQ(e.target.value)}
            placeholder="Help me build muscle, what should I eat today..."
            onKeyDown={e => e.key === 'Enter' && fetchFitness()}
          />
          <button className={btn} onClick={fetchFitness}>Ask</button>
        </div>
        {fitnessLoading && <Spinner />}
        {fitnessResult && <AIBox text={fitnessResult} />}
      </div>
    </div>
  );
}
