import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const rankData = [
  { time: '17:30', avgRank: 3.18, servicePeriod: 1 },
  { time: '17:45', avgRank: 2.77, servicePeriod: 1 },
  { time: '18:00', avgRank: 2.5, servicePeriod: 1 },
  { time: '18:15', avgRank: 2.8, servicePeriod: 1 },
  { time: '20:45', avgRank: 1.46, servicePeriod: 2 },
  { time: '21:00', avgRank: 2.2, servicePeriod: 2 },
  { time: '21:15', avgRank: 3.1, servicePeriod: 2 },
  { time: '21:30', avgRank: 3.9, servicePeriod: 2 },
];

const partySizeData = [
  { day: 'Sun', avgPartySize: 2.1 },
  { day: 'Mon', avgPartySize: 2.4 },
  { day: 'Tue', avgPartySize: 2.0 },
  { day: 'Wed', avgPartySize: 2.3 },
  { day: 'Thu', avgPartySize: 2.5 },
  { day: 'Fri', avgPartySize: 2.8 },
  { day: 'Sat', avgPartySize: 2.9 },
];

const advanceBookingData = [
  { days: 7, smallParty: 0.27, largeParty: 0.25 },
  { days: 14, smallParty: 0.45, largeParty: 0.42 },
  { days: 30, smallParty: 0.68, largeParty: 0.65 },
  { days: 60, smallParty: 0.78, largeParty: 0.75 },
  { days: 100, smallParty: 0.85, largeParty: 0.86 },
];

const insights = [
  '20:45 is the most popular time slot, typically one of the first to get booked (avg rank 1.46)',
  'Weekend reservations skew larger, with Saturday parties averaging 2.9 people',
  'About 27% of small parties (1-2 people) book within a week of their dining date',
  'Large parties book further ahead: 86% have booked within 100 days out',
];

const AXIS = '#9ba3b0';
const GRID = 'rgba(255, 255, 255, 0.08)';
const GREEN = '#34d399';
const BLUE = '#60a5fa';

const tooltipStyle = {
  backgroundColor: '#101216',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 8,
  color: '#f4f2ee',
  fontSize: 13,
};

const ChartCard: React.FC<{ title: string; note?: string; children: React.ReactNode }> = ({
  title,
  note,
  children,
}) => (
  <section className="bg-panel border border-edge rounded-xl p-6">
    <h2 className="font-mono text-accent mb-5">{title}</h2>
    <div className="h-[340px] w-full">{children}</div>
    {note && <p className="mt-4 text-sm text-mist">{note}</p>}
  </section>
);

const ReservationAnalyzer: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 space-y-6">
      <header className="mb-10">
        <p className="font-mono text-sm text-mist mb-2">
          <span className="text-accent">~</span>/demos <span className="text-gray-600">$</span> python
          analyze_reservations.py
        </p>
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">Reservation Analyzer</h1>
        <p className="text-mist max-w-2xl">
          Interactive charts over a restaurant reservation dataset, originally analyzed in Python
          with Pandas and rebuilt here with Recharts.
        </p>
      </header>

      <ChartCard
        title="Time slot popularity"
        note="Lower rank means the slot was booked earlier (more popular). Service period 1: 17:30-18:15, period 2: 20:45-21:30."
      >
        <ResponsiveContainer>
          <LineChart data={rankData} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
            <XAxis dataKey="time" stroke={AXIS} tick={{ fill: AXIS, fontSize: 12 }} />
            <YAxis stroke={AXIS} tick={{ fill: AXIS, fontSize: 12 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ color: AXIS }} />
            <Line
              type="monotone"
              dataKey="avgRank"
              stroke={GREEN}
              strokeWidth={2}
              dot={{ fill: GREEN, r: 3 }}
              name="Average booking rank"
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard title="Average party size by day">
        <ResponsiveContainer>
          <BarChart data={partySizeData} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
            <XAxis dataKey="day" stroke={AXIS} tick={{ fill: AXIS, fontSize: 12 }} />
            <YAxis stroke={AXIS} tick={{ fill: AXIS, fontSize: 12 }} />
            <Tooltip contentStyle={tooltipStyle} cursor={{ fill: 'rgba(255,255,255,0.04)' }} />
            <Legend wrapperStyle={{ color: AXIS }} />
            <Bar dataKey="avgPartySize" fill={GREEN} radius={[4, 4, 0, 0]} name="Average party size" />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      <ChartCard
        title="Advance booking patterns"
        note="Fraction of reservations made within X days of the dining date, split by party size."
      >
        <ResponsiveContainer>
          <LineChart data={advanceBookingData} margin={{ top: 8, right: 16, bottom: 4, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={GRID} />
            <XAxis dataKey="days" stroke={AXIS} tick={{ fill: AXIS, fontSize: 12 }} />
            <YAxis stroke={AXIS} tick={{ fill: AXIS, fontSize: 12 }} />
            <Tooltip contentStyle={tooltipStyle} />
            <Legend wrapperStyle={{ color: AXIS }} />
            <Line
              type="monotone"
              dataKey="smallParty"
              stroke={GREEN}
              strokeWidth={2}
              dot={{ fill: GREEN, r: 3 }}
              name="Parties of 1-2"
            />
            <Line
              type="monotone"
              dataKey="largeParty"
              stroke={BLUE}
              strokeWidth={2}
              dot={{ fill: BLUE, r: 3 }}
              name="Parties of 3-4"
            />
          </LineChart>
        </ResponsiveContainer>
      </ChartCard>

      <section className="bg-panel border border-edge rounded-xl p-6">
        <h2 className="font-mono text-accent mb-4">Key insights</h2>
        <ul className="space-y-3">
          {insights.map((line) => (
            <li key={line} className="flex gap-3 text-sm text-gray-300 leading-relaxed">
              <span className="text-accent shrink-0 mt-0.5">→</span>
              {line}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
};

export default ReservationAnalyzer;
