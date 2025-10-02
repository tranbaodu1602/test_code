import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { currentWeekData, compareWeekData } from "../data/mockData";

export default function RevenueChart({ compareMode }) {
  const data = !compareMode
    ? currentWeekData.daily.map((d) => ({
        day: d.day,
        POS: d.posRevenue,
        Eatclub: d.eatclubRevenue,
        Labour: d.labourCost,
      }))
    : compareWeekData.daily.map((d) => ({
        day: d.day,
        POS: d.posRevenue.current,
        POS_prev: d.posRevenue.previous,
        Eatclub: d.eatclubRevenue.current,
        Eatclub_prev: d.eatclubRevenue.previous,
        Labour: d.labourCost.current,
        Labour_prev: d.labourCost.previous,
      }));

  return (
    <ResponsiveContainer width="95%" height={400}>
      <BarChart
        data={data}
        margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid strokeDasharray="3 3" stroke="#d6d6d6" />
        <XAxis dataKey="day" />
        <YAxis />
        <Tooltip />
        <Legend />

        {/* Current Week */}
        <Bar
          dataKey="POS"
          stackId="a"
          fill="#000000"
          name="POS (Current)"
          radius={[0, 0, 6, 6]}
        />
        <Bar
          dataKey="Eatclub"
          stackId="a"
          fill="#3b82f6"
          name="Eatclub (Current)"
          radius={[6, 6, 0, 0]}
        />
        <Bar
          dataKey="Labour"
          fill="#f97316"
          name="Labour (Current)"
          radius={6}
        />

        {/* Previous Week */}
        {compareMode && (
          <>
            <Bar
              dataKey="POS_prev"
              stackId="b"
              fill="#9ca3af"
              name="POS (Previous)"
              radius={[0, 0, 6, 6]}
            />
            <Bar
              dataKey="Eatclub_prev"
              stackId="b"
              fill="#cbd5e1"
              name="Eatclub (Previous)"
              radius={[6, 6, 0, 0]}
            />
            <Bar
              dataKey="Labour_prev"
              fill="#fca5a5"
              name="Labour (Previous)"
              radius={6}
            />
          </>
        )}
      </BarChart>
    </ResponsiveContainer>
  );
}
