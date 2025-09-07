const apiConfig = {
  getFeeds: { endpoint: "/feeds", method: "GET" },
  getFeed: { endpoint: "/feeds/:id", method: "GET" },
  newFeed: { endpoint: "/feeds", method: "POST" },
  fetchFeedArticles: { endpoint: "/feeds/:id/fetch", method: "POST" },
  deleteFeed: { endpoint: "/feeds/:id", method: "DELETE" },

  getArticles: { endpoint: "/articles", method: "GET" },
  getArticle: { endpoint: "/articles/:id", method: "GET" },
  getArticlesSummary: { endpoint: "/articles/stats/summary", method: "GET" },
};

export const useApi = (
  action: keyof typeof apiConfig,
  params?: Record<string, string>
): ApiConfig => {
  const { endpoint, method } = apiConfig[action];

  const resolvedEndpoint = params
    ? Object.keys(params).reduce(
        (url, param) => url.replace(`:${param}`, params[param]),
        endpoint
      )
    : endpoint;

  return { url: resolvedEndpoint, method };
};
