import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const OutgoingAndMemoryChart = ({ data, topics, hasDays = false }) => {

  const COLORS = ["#FF6B6B", "#4C33FF", "#2196F3"]

  return (
    <ResponsiveContainer width="100%" height={300}>
      {
        data?.length > 0 ?
          <AreaChart
            data={data}
            margin={{ top: 10, right: 20, left: 0, bottom: 10 }}

          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
            <XAxis dataKey="name"
              tick={(props) => {
                const { x, y, payload } = props;
                return (
                  <text x={x} y={y + 5} dy={3} textAnchor="end" fontSize={8} fill="#666">
                    {payload.value}
                  </text>
                );
              }} />
            <YAxis
              tick={(props) => {
                const { x, y, payload } = props;
                return (
                  <text x={x} y={y} dy={3} textAnchor="end" fontSize={8} fill="#666">
                    {payload.value}
                  </text>
                );
              }} />
            <Tooltip
              labelFormatter={(label, props) => {
                return hasDays ? (props[0]?.payload?.toolTipData ?? label) : label;
              }}
            />
            {
              topics?.map((it, index) => {
                const color = COLORS[index % COLORS.length];
                return (
                  <Area
                    type="monotone"
                    dataKey={it}
                    stroke={it === 'memory' ? '#420493' : color}
                    fill={it === 'memory' ? '#420493' : color}
                    fillOpacity={0.3}
                    dot={false}
                  />
                )
              })
            }

          </AreaChart>
          :
          <div className="no-data-container">
            <label className="no-data">No Data</label>
          </div>
      }
    </ResponsiveContainer>
  );
};

export default OutgoingAndMemoryChart;
