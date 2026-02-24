# Energy Tracker

A beautiful, modern web application for tracking your energy levels throughout the day and discovering patterns to optimize your productivity.

## Features

- **Intuitive Energy Tracking**: Quick and easy interface to log your energy levels (1-10) with mood indicators
- **Visual Pattern Analysis**: Beautiful charts and visualizations showing your energy patterns over time
- **Smart Insights**: Automatic analysis of your data to identify:
  - Best time of day for high energy
  - Tracking streaks
  - Common mood patterns
  - Energy trends
- **Real-time Updates**: Instant data synchronization with Supabase
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Beautiful gradients, smooth animations, and intuitive interactions

## Tech Stack

- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Database**: Supabase (PostgreSQL)
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/energy-tracker.git
cd energy-tracker
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. Run the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

## Database Schema

The application uses a single table:

```sql
energy_entries (
  id: uuid (primary key)
  energy_level: integer (1-10)
  note: text
  mood: text
  created_at: timestamptz
)
```

## Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
