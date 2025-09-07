import { Button, Form, Input, Select } from "antd";
import { useForm, Controller } from "react-hook-form";
import { useApi } from "@/hooks/useApi";
import { useRESTMutation } from "@/hooks/useRESTMutation";

type FeedFormValues = {
  name: string;
  url: string;
  type: "rss" | "rssapp";
  category: string;
};

export default function FeedForm({ onAdded }: { onAdded: () => void }) {
  const {
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<FeedFormValues>({
    defaultValues: {
      type: "rss",
      category: "general",
    },
  });

  const { isPending, mutate: addFeed } = useRESTMutation(
    ["add-feed"],
    useApi("newFeed")
  );

  const onSubmit = (values: FeedFormValues) => {
    addFeed(values, {
      onSuccess: () => {
        reset();
        onAdded();
      },
    });
  };

  return (
    <Form
      onFinish={handleSubmit(onSubmit)}
      layout="vertical"
      className="space-y-4"
    >
      <Form.Item
        label="Name"
        validateStatus={errors.name ? "error" : ""}
        help={errors.name?.message}
      >
        <Controller
          name="name"
          control={control}
          rules={{ required: "Name is required" }}
          render={({ field }) => <Input {...field} placeholder="Feed name" />}
        />
      </Form.Item>

      <Form.Item
        label="Feed URL"
        validateStatus={errors.url ? "error" : ""}
        help={errors.url?.message}
      >
        <Controller
          name="url"
          control={control}
          rules={{
            required: "Feed URL is required",
            pattern: {
              value: /^https?:\/\/.+/,
              message: "Invalid URL format",
            },
          }}
          render={({ field }) => (
            <Input {...field} placeholder="https://example.com/rss" />
          )}
        />
      </Form.Item>

      <Form.Item label="Type">
        <Controller
          name="type"
          control={control}
          render={({ field }) => (
            <Select {...field}>
              <Select.Option value="rss">RSS/XML</Select.Option>
              <Select.Option value="rssapp">RSS.app (JSON API)</Select.Option>
            </Select>
          )}
        />
      </Form.Item>

      <Form.Item label="Category">
        <Controller
          name="category"
          control={control}
          render={({ field }) => (
            <Select {...field}>
              <Select.Option value="general">General</Select.Option>
              <Select.Option value="tech">Tech</Select.Option>
              <Select.Option value="sports">Sports</Select.Option>
              <Select.Option value="community">Community</Select.Option>
            </Select>
          )}
        />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit" loading={isPending} block>
          Add Feed
        </Button>
      </Form.Item>
    </Form>
  );
}
