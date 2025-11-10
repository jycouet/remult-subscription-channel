import { SubscriptionChannel } from "remult";

// Defined in code that is shared between the frontend and the backend
export const statusChange = new SubscriptionChannel<{ superInfo: string }>(
  "statusChange"
);
