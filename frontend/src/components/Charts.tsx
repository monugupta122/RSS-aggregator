import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useRESTQuery } from "@/hooks/useRESTQuery";
import { useApi } from "@/hooks/useApi";

export default function Charts() {
  const { isLoading, data, isError } = useRESTQuery(
    ["articles-summary"],
    useApi("getArticlesSummary")
  );

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load article.</p>;

  const bySource = data?.data?.bySource || [];

  return (
    <div style={{ height: 240 }}>
      <ResponsiveContainer>
        <BarChart
          data={bySource.map((b: any) => ({ name: b._id, count: b.count }))}
        >
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="count" fill="#004c94ff" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
