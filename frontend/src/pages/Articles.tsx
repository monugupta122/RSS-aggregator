import { useState, useEffect } from "react";
import { Card, Row, Col, Input, Button, Select, message } from "antd";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useApi } from "@/hooks/useApi";
import useDebounce from "@/hooks/useDebounce";
import ArticleList from "@/components/ArticleList";
import Charts from "@/components/Charts";
import axiosInstance from "@/services/axios-instance";

export default function Articles() {
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const debouncedSearchTerm = useDebounce(q, 300);

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["articles", debouncedSearchTerm, category],
    queryFn: async ({ pageParam = 1 }) => {
      const api = useApi("getArticles");
      const response = await axiosInstance(
        `${api.url}?page=${pageParam}&q=${debouncedSearchTerm}&category=${category}`,
        { method: api.method }
      );
      return response.data;
    },
    getNextPageParam: (lastPage, allPages) => {
      const totalPages = Math.ceil(lastPage.total / lastPage.limit);
      return allPages.length < totalPages ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
  });

  const articles = data?.pages.flatMap((page) => page.data) || [];

  useEffect(() => {
    if (isError) {
      message.error(
        `Failed to load articles: ${error.message || "Unknown error"}`
      );
    }
  }, [isError, error]);

  return (
    <Row gutter={16}>
      <Col span={16}>
        <Card title="Articles">
          <div style={{ marginBottom: 12, display: "flex", gap: 8 }}>
            <Input
              placeholder="Search title/excerpt"
              allowClear
              onChange={(e) => setQ(e.target.value)}
              style={{ width: 200 }}
            />
            <Select
              placeholder="Filter by category"
              allowClear
              style={{ width: 150 }}
              onChange={(value) => setCategory(value || "")}
            >
              <Select.Option value="general">General</Select.Option>
              <Select.Option value="tech">Tech</Select.Option>
              <Select.Option value="sports">Sports</Select.Option>
              <Select.Option value="community">Community</Select.Option>
              <Select.Option value="">Other</Select.Option>
            </Select>
            <Button
              onClick={() => {
                setQ("");
                setCategory("");
              }}
            >
              Clear
            </Button>
          </div>
          <ArticleList articles={articles} isLoading={isLoading} />
          {hasNextPage && (
            <div style={{ textAlign: "center", marginTop: 16 }}>
              <Button
                onClick={() => fetchNextPage()}
                loading={isFetchingNextPage}
                disabled={isFetchingNextPage}
              >
                {isFetchingNextPage ? "Loading.." : "Load More"}
              </Button>
            </div>
          )}
          {!hasNextPage && articles.length > 0 && (
            <div style={{ textAlign: "center", marginTop: 16 }}>
              No more articles
            </div>
          )}
        </Card>
      </Col>
      <Col span={8}>
        <Card title="Stats">
          <Charts />
        </Card>
      </Col>
    </Row>
  );
}
