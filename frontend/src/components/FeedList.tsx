import { useState } from "react";
import { List, Button } from "antd";
import { useApi } from "@/hooks/useApi";
import { useRESTMutation } from "@/hooks/useRESTMutation";
import ConfirmDialog from "@/components/ConfirmDialog";
type ActionType = "delete" | "fetch" | null;

export default function FeedList({
  feeds,
  onChanged,
}: {
  feeds: any[];
  onChanged: () => void;
}) {
  const [actionContext, setActionContext] = useState<{
    feed: any;
    action: ActionType;
  }>({ feed: null, action: null });

  const { isPending: isDeletePending, mutate: deleteFeed } = useRESTMutation(
    ["delete-feed", actionContext.feed?._id],
    useApi("deleteFeed", { id: actionContext.feed?._id })
  );

  const { isPending: isFetchPending, mutate: fetchFeedArticles } =
    useRESTMutation(
      ["fetch-feed-articles", actionContext.feed?._id],
      useApi("fetchFeedArticles", { id: actionContext.feed?._id })
    );

  const isActionInProgress = isDeletePending || isFetchPending;

  return (
    <>
      <List
        dataSource={feeds}
        renderItem={(f) => (
          <List.Item
            actions={[
              <Button
                key="fetch"
                disabled={isActionInProgress}
                loading={isFetchPending && actionContext.feed?._id === f._id}
                onClick={() => {
                  setActionContext({ feed: f, action: "fetch" });
                  fetchFeedArticles(undefined, {
                    onSuccess: () => {
                      onChanged();
                      setActionContext({ feed: null, action: null });
                    },
                    onError: () => {
                      setActionContext({ feed: null, action: null });
                    },
                  });
                }}
              >
                Fetch
              </Button>,
              <Button
                key="delete"
                danger
                disabled={isActionInProgress}
                loading={isDeletePending && actionContext.feed?._id === f._id}
                onClick={() => {
                  setActionContext({ feed: f, action: "delete" });
                }}
              >
                Delete
              </Button>,
            ]}
          >
            <List.Item.Meta title={f.name} description={f.url} />
          </List.Item>
        )}
      />

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={actionContext.action === "delete"}
        onClose={() => setActionContext({ feed: null, action: null })}
        onConfirm={() => {
          deleteFeed(undefined, {
            onSuccess: () => {
              onChanged();
            },
            onSettled: () => {
              setActionContext({ feed: null, action: null });
            },
          });
        }}
        variant="danger"
        confirmButtonText="Delete"
        title="Are you sure?"
        message={
          <div className="mt-2 text-slate-500">
            Do you really want to delete feed{" "}
            <strong>{actionContext.feed?.name}</strong>? <br />
            This process cannot be undone.
          </div>
        }
      />
    </>
  );
}
