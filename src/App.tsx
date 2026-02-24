import { useEffect, useState } from 'react';
import { supabase, EnergyEntry } from './lib/supabase';
import EnergySelector from './components/EnergySelector';
import EnergyChart from './components/EnergyChart';
import Insights from './components/Insights';
import { Activity } from 'lucide-react';

function App() {
  const [entries, setEntries] = useState<EnergyEntry[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchEntries();
  }, []);

  const fetchEntries = async () => {
    try {
      const { data, error } = await supabase
        .from('energy_entries')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setEntries(data || []);
    } catch (error) {
      console.error('Error fetching entries:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddEntry = async (level: number, mood: string, note: string) => {
    setIsSubmitting(true);
    try {
      const { data, error } = await supabase
        .from('energy_entries')
        .insert([{ energy_level: level, mood, note }])
        .select()
        .maybeSingle();

      if (error) throw error;
      if (data) {
        setEntries([data, ...entries]);
      }
    } catch (error) {
      console.error('Error adding entry:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
              <Activity className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-5xl font-bold bg-gradient-to-r from-orange-500 to-pink-600 bg-clip-text text-transparent">
              Energy Tracker
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Discover your energy patterns and optimize your day
          </p>
        </header>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500"></div>
          </div>
        ) : (
          <div className="space-y-8">
            <div className="flex justify-center">
              <EnergySelector onSelect={handleAddEntry} isSubmitting={isSubmitting} />
            </div>

            <Insights entries={entries} />

            <EnergyChart entries={entries} />
          </div>
        )}
      </div>

      <footer className="text-center py-8 text-gray-500 text-sm">
        <p>Track your energy, understand your patterns, optimize your life</p>
      </footer>
    </div>
  );
}

export default App;
