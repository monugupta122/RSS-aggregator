import { Card } from "antd";
import { useParams } from "react-router-dom";
import { useRESTQuery } from "@/hooks/useRESTQuery";
import { useApi } from "@/hooks/useApi";

export default function ArticleDetail() {
  const { id } = useParams();

  const { isLoading, data, isError } = useRESTQuery(
    ["articles", id],
    useApi("getArticle", { id: id || "" }),
    undefined,
    {
      enabled: !!id,
    }
  );

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Failed to load article.</p>;

  const article = data?.data;

  return (
    <Card title={article?.title}>
      <p>
        <strong>Source:</strong> {article?.sourceName}
      </p>
      <p>
        <strong>Date:</strong> {new Date(article?.publishedAt).toLocaleString()}
      </p>
      <p>{article?.excerpt}</p>
      <div dangerouslySetInnerHTML={{ __html: article?.content }} />
    </Card>
  );
}
