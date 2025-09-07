import { Badge, List, Typography } from "antd";
import _ from "lodash";
import { Link } from "react-router-dom";

interface Article {
  _id: string;
  category: string;
  title: string;
  sourceName: string;
  publishedAt: string;
  excerpt: string;
}

interface ArticleListProps {
  articles: Article[];
  isLoading: boolean;
}

export default function ArticleList({ articles, isLoading }: ArticleListProps) {
  return (
    <>
      {isLoading && !articles.length ? (
        <div style={{ textAlign: "center", padding: 16 }}>
          Loading articles...
        </div>
      ) : (
        <List
          itemLayout="vertical"
          dataSource={articles}
          renderItem={(article) => (
            <List.Item>
              <List.Item.Meta
                title={
                  <>
                    <Link to={`/articles/${article._id}`}>{article.title}</Link>
                    <Badge
                      style={{ marginLeft: 8 }}
                      color="gray"
                      count={_.capitalize(article.category)}
                    />
                  </>
                }
                description={`${article.sourceName} — ${new Date(
                  article.publishedAt
                ).toLocaleString()}`}
              />
              <Typography.Paragraph ellipsis={{ rows: 2 }}>
                {article.excerpt}
              </Typography.Paragraph>
            </List.Item>
          )}
        />
      )}
    </>
  );
}
