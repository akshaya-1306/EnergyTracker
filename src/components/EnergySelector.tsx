import { useState } from 'react';
import { Zap } from 'lucide-react';

interface EnergySelectorProps {
  onSelect: (level: number, mood: string, note: string) => void;
  isSubmitting: boolean;
}

const moods = [
  { emoji: '😴', label: 'Exhausted', color: 'from-gray-400 to-gray-600' },
  { emoji: '😔', label: 'Low', color: 'from-blue-400 to-blue-600' },
  { emoji: '😐', label: 'Neutral', color: 'from-yellow-400 to-yellow-600' },
  { emoji: '😊', label: 'Good', color: 'from-green-400 to-green-600' },
  { emoji: '🚀', label: 'Energized', color: 'from-orange-400 to-orange-600' },
];

export default function EnergySelector({ onSelect, isSubmitting }: EnergySelectorProps) {
  const [selectedLevel, setSelectedLevel] = useState<number>(5);
  const [selectedMood, setSelectedMood] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [hoveredLevel, setHoveredLevel] = useState<number | null>(null);

  const displayLevel = hoveredLevel ?? selectedLevel;

  const handleSubmit = () => {
    if (selectedMood) {
      onSelect(selectedLevel, selectedMood, note);
      setNote('');
    }
  };

  const getEnergyColor = (level: number) => {
    if (level <= 3) return 'from-blue-400 to-blue-600';
    if (level <= 5) return 'from-yellow-400 to-yellow-600';
    if (level <= 7) return 'from-green-400 to-green-600';
    return 'from-orange-400 to-orange-600';
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-2xl mb-4">
          <Zap className="w-8 h-8 text-white" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">How's Your Energy?</h2>
        <p className="text-gray-500">Track your energy levels throughout the day</p>
      </div>

      <div className="mb-8">
        <div className="flex justify-center mb-4">
          <div
            className={`w-32 h-32 rounded-full bg-gradient-to-br ${getEnergyColor(displayLevel)} flex items-center justify-center text-white text-5xl font-bold shadow-lg transition-all duration-300 transform ${hoveredLevel !== null ? 'scale-110' : 'scale-100'}`}
          >
            {displayLevel}
          </div>
        </div>

        <div className="flex gap-2 mb-6">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((level) => (
            <button
              key={level}
              onClick={() => setSelectedLevel(level)}
              onMouseEnter={() => setHoveredLevel(level)}
              onMouseLeave={() => setHoveredLevel(null)}
              className={`flex-1 h-12 rounded-lg transition-all duration-200 ${
                selectedLevel === level
                  ? `bg-gradient-to-br ${getEnergyColor(level)} text-white shadow-lg scale-105`
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-600'
              }`}
            >
              {level}
            </button>
          ))}
        </div>

        <div className="flex gap-2 mb-6">
          {moods.map((mood) => (
            <button
              key={mood.label}
              onClick={() => setSelectedMood(mood.label)}
              className={`flex-1 p-4 rounded-xl transition-all duration-200 ${
                selectedMood === mood.label
                  ? `bg-gradient-to-br ${mood.color} text-white shadow-lg scale-105`
                  : 'bg-gray-50 hover:bg-gray-100'
              }`}
            >
              <div className="text-2xl mb-1">{mood.emoji}</div>
              <div className="text-xs font-medium">{mood.label}</div>
            </button>
          ))}
        </div>

        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="What's affecting your energy? (optional)"
          className="w-full p-4 rounded-xl bg-gray-50 border-2 border-gray-100 focus:border-orange-300 focus:outline-none resize-none transition-colors"
          rows={3}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={!selectedMood || isSubmitting}
        className={`w-full py-4 rounded-xl font-semibold text-white transition-all duration-200 ${
          !selectedMood || isSubmitting
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-gradient-to-r from-orange-400 to-pink-500 hover:shadow-lg hover:scale-105'
        }`}
      >
        {isSubmitting ? 'Recording...' : 'Record Energy Level'}
      </button>
    </div>
  );
}
