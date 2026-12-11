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
import type { LeadEvolutionPoint } from "@/lib/sheets/types";

interface LeadsEvolutionChartProps {
  data: LeadEvolutionPoint[];
}

export function LeadsEvolutionChart({ data }: LeadsEvolutionChartProps) {
  if (data.length === 0) {
    return (
      <p className="py-8 text-center text-sm text-neutral-500">
        No hay puntos para el gráfico con los filtros actuales.
      </p>
    );
  }

  return (
    <div className="h-80 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 16, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={brand.grayBorder} />
          <XAxis
            dataKey="label"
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
            dataKey="total_leads"
            name="Total leads"
            stroke="#0f766e"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="interesados"
            name="Interesados"
            stroke="#7c3aed"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="depositos_confirmados"
            name="Depósitos confirmados"
            stroke="#d97706"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}