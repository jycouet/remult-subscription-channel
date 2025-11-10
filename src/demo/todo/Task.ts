import { Entity, Fields } from "remult";
import { statusChange } from "../SubscriptionChannel/sub";

@Entity<Task>("tasks", {
  allowApiCrud: true,
  saved: async (e) => {
    if (e.completed) {
      statusChange.publish({
        superInfo: "Task completed: " + e.title,
      });
    }
  },
})
export class Task {
  @Fields.id()
  id = "";

  @Fields.string<Task>({
    validate: (item) => item.title.length > 2 || "Too short",
  })
  title = "";

  @Fields.boolean()
  completed = false;

  @Fields.createdAt()
  createdAt?: Date;
}
