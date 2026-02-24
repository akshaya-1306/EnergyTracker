import { EnergyEntry } from '../lib/supabase';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface EnergyChartProps {
  entries: EnergyEntry[];
}

export default function EnergyChart({ entries }: EnergyChartProps) {
  if (entries.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
        <p className="text-gray-400 text-lg">No entries yet. Start tracking your energy!</p>
      </div>
    );
  }

  const sortedEntries = [...entries].sort(
    (a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime()
  );

  const maxEnergy = 10;
  const avgEnergy = entries.reduce((sum, e) => sum + e.energy_level, 0) / entries.length;

  const trend = entries.length >= 2
    ? entries[entries.length - 1].energy_level - entries[0].energy_level
    : 0;

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) return 'Today';
    if (date.toDateString() === yesterday.toDateString()) return 'Yesterday';
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const getEnergyColor = (level: number) => {
    if (level <= 3) return 'bg-blue-500';
    if (level <= 5) return 'bg-yellow-500';
    if (level <= 7) return 'bg-green-500';
    return 'bg-orange-500';
  };

  const getTrendIcon = () => {
    if (trend > 1) return <TrendingUp className="w-5 h-5" />;
    if (trend < -1) return <TrendingDown className="w-5 h-5" />;
    return <Minus className="w-5 h-5" />;
  };

  const getTrendColor = () => {
    if (trend > 1) return 'text-green-500';
    if (trend < -1) return 'text-red-500';
    return 'text-gray-500';
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-4xl w-full">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-bold text-gray-800">Your Energy Patterns</h3>
        <div className={`flex items-center gap-2 ${getTrendColor()}`}>
          {getTrendIcon()}
          <span className="font-semibold">
            {trend > 0 ? '+' : ''}{trend.toFixed(1)} trend
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-4">
          <div className="text-blue-600 text-sm font-medium mb-1">Average Energy</div>
          <div className="text-3xl font-bold text-blue-700">{avgEnergy.toFixed(1)}</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-4">
          <div className="text-green-600 text-sm font-medium mb-1">Peak Energy</div>
          <div className="text-3xl font-bold text-green-700">
            {Math.max(...entries.map(e => e.energy_level))}
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-4">
          <div className="text-orange-600 text-sm font-medium mb-1">Total Entries</div>
          <div className="text-3xl font-bold text-orange-700">{entries.length}</div>
        </div>
      </div>

      <div className="relative h-64 mb-8">
        <div className="absolute inset-0 flex items-end justify-between gap-2">
          {sortedEntries.slice(-20).map((entry, index) => {
            const height = (entry.energy_level / maxEnergy) * 100;
            return (
              <div key={entry.id} className="flex-1 flex flex-col items-center group">
                <div
                  className={`w-full ${getEnergyColor(entry.energy_level)} rounded-t-lg transition-all duration-300 hover:opacity-80 cursor-pointer relative`}
                  style={{ height: `${height}%` }}
                >
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                    {entry.energy_level} - {entry.mood}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto">
        {sortedEntries.slice().reverse().map((entry, index, arr) => {
          const prevEntry = arr[index + 1];
          const showDate = !prevEntry || formatDate(entry.created_at) !== formatDate(prevEntry.created_at);

          return (
            <div key={entry.id}>
              {showDate && (
                <div className="text-sm font-semibold text-gray-500 mb-2 mt-4 first:mt-0">
                  {formatDate(entry.created_at)}
                </div>
              )}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <div className={`w-12 h-12 ${getEnergyColor(entry.energy_level)} rounded-xl flex items-center justify-center text-white font-bold text-lg`}>
                  {entry.energy_level}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-gray-800">{entry.mood}</span>
                    <span className="text-sm text-gray-400">{formatTime(entry.created_at)}</span>
                  </div>
                  {entry.note && (
                    <p className="text-sm text-gray-600">{entry.note}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
