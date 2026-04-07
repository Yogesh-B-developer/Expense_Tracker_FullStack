import React from 'react';

const COLORS = [
  '#6366f1', '#10b981', '#f59e0b', '#ef4444',
  '#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316',
];

const CategoryChart = ({ categoryBreakdown }) => {
  if (!categoryBreakdown || Object.keys(categoryBreakdown).length === 0) {
    return (
      <div className="category-chart">
        <h3>Spending by Category</h3>
        <div className="empty-chart">No category data yet.</div>
      </div>
    );
  }

  const entries = Object.entries(categoryBreakdown).sort(([, a], [, b]) => b - a);
  const total   = entries.reduce((sum, [, val]) => sum + parseFloat(val), 0);

  // Build donut chart segments
  let cumulative = 0;
  const segments = entries.map(([cat, val], i) => {
    const pct    = (parseFloat(val) / total) * 100;
    const offset = 25 - cumulative;
    cumulative  += pct;
    return { cat, val: parseFloat(val), pct, offset, color: COLORS[i % COLORS.length] };
  });

  return (
    <div className="category-chart">
      <h3>Spending by Category</h3>

      {/* SVG Donut Chart */}
      <div className="donut-wrapper">
        <svg viewBox="0 0 42 42" className="donut-svg">
          {segments.map((seg, i) => (
            <circle
              key={i}
              cx="21" cy="21" r="15.9155"
              fill="transparent"
              stroke={seg.color}
              strokeWidth="4"
              strokeDasharray={`${seg.pct} ${100 - seg.pct}`}
              strokeDashoffset={seg.offset}
            />
          ))}
        </svg>
        <div className="donut-center">
          <span className="donut-total">
            ₹{total.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </span>
          <span className="donut-label">Total</span>
        </div>
      </div>

      {/* Legend */}
      <div className="chart-legend">
        {segments.map((seg, i) => (
          <div key={i} className="legend-item">
            <span className="legend-dot" style={{ background: seg.color }} />
            <span className="legend-name">{seg.cat}</span>
            <span className="legend-amount">
              ₹{seg.val.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
            <span className="legend-pct">{seg.pct.toFixed(1)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoryChart;
