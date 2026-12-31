import { Filter, FolderKanban, Gauge, KanbanSquare, List, SquarePen } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { OneTask } from "./one-task";
import { TaskBoard } from "./task-board";
import { WorkView } from "./problem-views";

/** HRMS → Work management (/products/hrms/work-management). Words: "FeaturePage.work". */
export function WorkPage() {
  return (
    <FeaturePage
      featureKey="work"
      product="hrms"
      hero={<TaskBoard />}
      views={[0, 1, 2, 3].map((i) => (
        <WorkView key={i} index={i} />
      ))}
      tryIt={<OneTask />}
      moduleIcons={[KanbanSquare, List, SquarePen, FolderKanban, Filter, Gauge]}
      nextHrefs={[`${hrefFor("hrms")}/attendance-leave`, `${hrefFor("hrms")}/performance-exit`, `${hrefFor("hrms")}/hr-reports`]}
    />
  );
}
