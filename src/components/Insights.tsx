import { EnergyEntry } from '../lib/supabase';
import { Brain, Clock, Calendar, Lightbulb } from 'lucide-react';

interface InsightsProps {
  entries: EnergyEntry[];
}

export default function Insights({ entries }: InsightsProps) {
  if (entries.length < 3) {
    return null;
  }

  const getTimeOfDay = (dateString: string) => {
    const hour = new Date(dateString).getHours();
    if (hour < 12) return 'morning';
    if (hour < 17) return 'afternoon';
    return 'evening';
  };

  const energyByTimeOfDay = entries.reduce((acc, entry) => {
    const timeOfDay = getTimeOfDay(entry.created_at);
    if (!acc[timeOfDay]) acc[timeOfDay] = [];
    acc[timeOfDay].push(entry.energy_level);
    return acc;
  }, {} as Record<string, number[]>);

  const avgByTimeOfDay = Object.entries(energyByTimeOfDay).map(([time, levels]) => ({
    time,
    avg: levels.reduce((sum, l) => sum + l, 0) / levels.length,
  }));

  const bestTime = avgByTimeOfDay.sort((a, b) => b.avg - a.avg)[0];

  const recentTrend = entries.slice(-5);
  const isIncreasing = recentTrend.length >= 2 &&
    recentTrend[recentTrend.length - 1].energy_level > recentTrend[0].energy_level;

  const moodCounts = entries.reduce((acc, entry) => {
    acc[entry.mood] = (acc[entry.mood] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const mostCommonMood = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];

  const daysTracked = new Set(entries.map(e => new Date(e.created_at).toDateString())).size;

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl w-full">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center">
          <Brain className="w-6 h-6 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-gray-800">Insights</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-5 h-5 text-blue-600" />
            <h4 className="font-semibold text-blue-800">Best Time of Day</h4>
          </div>
          <p className="text-3xl font-bold text-blue-700 mb-1 capitalize">{bestTime?.time}</p>
          <p className="text-sm text-blue-600">
            Average energy: {bestTime?.avg.toFixed(1)}/10
          </p>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Calendar className="w-5 h-5 text-green-600" />
            <h4 className="font-semibold text-green-800">Tracking Streak</h4>
          </div>
          <p className="text-3xl font-bold text-green-700 mb-1">{daysTracked} days</p>
          <p className="text-sm text-green-600">
            {entries.length} total entries
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="w-5 h-5 text-purple-600" />
            <h4 className="font-semibold text-purple-800">Common Mood</h4>
          </div>
          <p className="text-3xl font-bold text-purple-700 mb-1">{mostCommonMood[0]}</p>
          <p className="text-sm text-purple-600">
            {mostCommonMood[1]} times ({((mostCommonMood[1] / entries.length) * 100).toFixed(0)}%)
          </p>
        </div>

        <div className={`bg-gradient-to-br ${isIncreasing ? 'from-orange-50 to-orange-100' : 'from-gray-50 to-gray-100'} rounded-2xl p-6`}>
          <div className="flex items-center gap-2 mb-2">
            <Brain className={`w-5 h-5 ${isIncreasing ? 'text-orange-600' : 'text-gray-600'}`} />
            <h4 className={`font-semibold ${isIncreasing ? 'text-orange-800' : 'text-gray-800'}`}>Recent Trend</h4>
          </div>
          <p className={`text-3xl font-bold mb-1 ${isIncreasing ? 'text-orange-700' : 'text-gray-700'}`}>
            {isIncreasing ? '📈 Rising' : '📊 Stable'}
          </p>
          <p className={`text-sm ${isIncreasing ? 'text-orange-600' : 'text-gray-600'}`}>
            Based on last 5 entries
          </p>
        </div>
      </div>
    </div>
  );
}
