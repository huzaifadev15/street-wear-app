import { useLoaderData } from "react-router";
import { authenticate } from "../shopify.server";

// TEMPORARY DEBUG ROUTE — remove before shipping to production.
export const loader = async ({ request }) => {
  const { session } = await authenticate.admin(request);

  return {
    shop: session.shop,
    accessToken: session.accessToken,
  };
};

export default function DebugToken() {
  const { shop, accessToken } = useLoaderData();

  return (
    <s-page heading="Debug: Admin access token">
      <s-section heading="Session">
        <s-paragraph>
          <s-text>Shop: </s-text>
          <s-text>{shop}</s-text>
        </s-paragraph>
        <s-paragraph>
          <s-text>Access token: </s-text>
        </s-paragraph>
        <s-box
          padding="base"
          borderWidth="base"
          borderRadius="base"
          background="subdued"
        >
          <pre style={{ margin: 0, whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
            <code>{accessToken}</code>
          </pre>
        </s-box>
      </s-section>
    </s-page>
  );
}
