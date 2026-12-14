"use client";

import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { brand } from "@/lib/brand";
import type { HistoricoGa4Row } from "@/lib/sheets/types";

interface Ga4TimeSeriesChartProps {
  data: HistoricoGa4Row[];
}

export function Ga4TimeSeriesChart({ data }: Ga4TimeSeriesChartProps) {
  if (data.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-neutral-500">
        Aún no hay registros diarios de GA4.
      </p>
    );
  }

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 8, right: 16, left: 0, bottom: 0 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke={brand.grayBorder} />
          <XAxis
            dataKey="date_display"
            tick={{ fontSize: 11, fill: brand.gray }}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fontSize: 11, fill: brand.gray }}
            allowDecimals={false}
          />
          <Tooltip
            contentStyle={{
              borderRadius: 8,
              borderColor: brand.grayBorder,
              fontSize: 12,
            }}
          />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Line
            type="monotone"
            dataKey="totalUsers"
            name="Usuarios"
            stroke="#0284c7"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="engagedSessions"
            name="Sesiones con engagement"
            stroke="#0f766e"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="custom_metric"
            name="Usuarios que hacen click en «Pedir Cita»"
            stroke="#9333ea"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}