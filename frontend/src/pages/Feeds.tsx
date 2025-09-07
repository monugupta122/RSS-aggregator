import { Row, Col, Card } from "antd";
import { useRESTQuery } from "@/hooks/useRESTQuery";
import { useApi } from "@/hooks/useApi";
import FeedForm from "@/components/FeedForm";
import FeedList from "@/components/FeedList";

export default function Feeds() {
  const { isLoading, data, isError, refetch } = useRESTQuery(
    ["feeds"],
    useApi("getFeeds")
  );

  return (
    <Row gutter={16}>
      <Col span={8}>
        <Card title="Add Feed">
          <FeedForm onAdded={refetch} />
        </Card>
      </Col>
      <Col span={16}>
        <Card title="Feeds">
          <FeedList feeds={data?.data || []} onChanged={refetch} />
        </Card>
      </Col>
    </Row>
  );
}
