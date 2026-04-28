import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const CPUChart = ({ data, hasDays = false }) => {
  return (
    <ResponsiveContainer width="100%" height={300}>
      {
        data?.length > 0 ?
          <LineChart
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
            <Line
              type="monotone"
              dataKey="cpu"
              stroke="#F76CAF"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
          :
          <div className="no-data-container">
            <label className="no-data">No Data</label>
          </div>
      }
    </ResponsiveContainer>
  );
};

export default CPUChart;
