import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

const IncomingMessageChart = ({ data, topics, hasDays = false }) => {

  const COLORS = ["#A7C7E7", "#72AEE6", "#3B8EDB", "#1E6FDB", "#1559A3", "#0D3F73"];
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
                  <text x={x} y={y + 5} dy={3} textAnchor="end" fontSize={9} fill="#666">
                    {payload.value}
                  </text>
                )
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
                const color = COLORS[(index + 1) % COLORS.length];
                return (
                  <Line
                    type="monotone"
                    dataKey={it}
                    stroke={color}
                    strokeWidth={2}
                    dot={false}
                  />
                )
              })
            }

          </LineChart> :
          <div className="no-data-container">
            <label className="no-data">No Data</label>
          </div>}
    </ResponsiveContainer>
  );
};

export default IncomingMessageChart;
