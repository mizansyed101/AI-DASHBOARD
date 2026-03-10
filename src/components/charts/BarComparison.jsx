import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';
import ChartWrapper from './ChartWrapper';

export default function BarComparison({ title, data, xKey = 'name', bars = [], sourceNote, layout = "horizontal" }) {
    const isHorizontalLayout = layout === "vertical"; // Recharts uses "vertical" layout to mean horizontal bars

    return (
        <ChartWrapper title={title} sourceNote={sourceNote}>
            <BarChart
                data={data}
                layout={isHorizontalLayout ? "vertical" : "horizontal"}
                margin={{ top: 5, right: 30, left: isHorizontalLayout ? 60 : 0, bottom: 5 }}
            >
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" horizontal={!isHorizontalLayout} vertical={isHorizontalLayout} />

                {isHorizontalLayout ? (
                    <>
                        <XAxis type="number" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis dataKey={xKey} type="category" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                    </>
                ) : (
                    <>
                        <XAxis dataKey={xKey} stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                        <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} dx={-10} tickFormatter={(val) => val >= 1000 ? `${(val / 1000).toFixed(1)}k` : val} />
                    </>
                )}

                <Tooltip
                    cursor={{ fill: 'var(--bg-elevated)', opacity: 0.4 }}
                    contentStyle={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-strong)', borderRadius: '4px', color: 'var(--text-primary)', boxShadow: 'var(--shadow-lg)' }}
                    itemStyle={{ color: 'var(--text-primary)' }}
                />
                <Legend wrapperStyle={{ paddingTop: '20px' }} />

                {bars.map((bar, i) => (
                    <Bar
                        key={bar.key}
                        dataKey={bar.key}
                        name={bar.name || bar.key}
                        fill={bar.color || `var(--accent-primary)`}
                        radius={[4, 4, 4, 4]}
                        isAnimationActive={true}
                        animationDuration={1000}
                        animationEasing="ease-in-out"
                    />
                ))}
            </BarChart>
        </ChartWrapper>
    );
}
