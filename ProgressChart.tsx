import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export default function ProgressChart({ data }: any) {
    return (
        <div className="bg-white/50 backdrop-blur-xl p-4 rounded-2xl shadow">
            <h2 className="mb-2 font-semibold">Weekly Progress</h2>

            <ResponsiveContainer width="100%" height={200}>
                <LineChart data={data}>
                    <XAxis dataKey="day" />
                    <YAxis />
                    <Tooltip />
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
}