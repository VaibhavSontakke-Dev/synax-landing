import { Activity, Building2, CalendarDays, CircleAlert, ClipboardCheck, Cpu, FileText, FolderKanban, Hash, Headphones, IndianRupee, Laptop, ListChecks, MapPin, MessageSquare, PackagePlus, Pencil, PlugZap, Plus, Save, Search, ShieldAlert, ShieldCheck, StickyNote, Store, Table2, Tablet, Tags, ToggleRight, Undo2, User, UserCheck, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { hrefFor } from "../../../_data/products";
import { FeaturePage } from "../shared/feature-page";
import { RegisterBoard } from "./register-board";
import { CodeBuilder } from "./code-builder";
import { WarrantyBoard } from "./warranty-board";
import { AssignDesk } from "./assign-desk";
import { MaintenanceLog } from "./maintenance-log";
import { HistoryLine } from "./history-line";
import { ReturnsDesk } from "./returns-desk";
import { AssetView } from "./problem-views";

/** Asset Management feature pages (/products/asset-management/…). Words: "FeaturePage.<featureKey>". */
function AssetFeature({ featureKey, hero, icons, next }: { featureKey: string; hero: React.ReactNode; icons: LucideIcon[]; next: string[] }) {
  return (
    <FeaturePage
      featureKey={featureKey}
      product="assets"
      hero={hero}
      views={[0, 1, 2, 3].map((i) => (
        <AssetView key={i} page={featureKey} index={i} />
      ))}
      moduleIcons={icons}
      nextHrefs={next.map((s) => `${hrefFor("assets")}/${s}`)}
    />
  );
}

export function AssetRegisterPage() {
  return <AssetFeature featureKey="assetRegister" hero={<RegisterBoard />} icons={[Laptop, Tablet, Users, Search, ListChecks, Plus]} next={["asset-details", "warranty", "assignment"]} />;
}

export function AssetDetailsPage() {
  return <AssetFeature featureKey="assetDetails" hero={<CodeBuilder />} icons={[Hash, Tags, MapPin, Cpu, Building2, PlugZap]} next={["warranty", "register", "assignment"]} />;
}

export function AssetWarrantyPage() {
  return <AssetFeature featureKey="assetWarranty" hero={<WarrantyBoard />} icons={[CalendarDays, ShieldCheck, ShieldAlert, Table2, Pencil, StickyNote]} next={["maintenance", "register", "assignment"]} />;
}

export function AssetAssignmentPage() {
  return <AssetFeature featureKey="assetAssign" hero={<AssignDesk />} icons={[User, FolderKanban, Laptop, Headphones, ToggleRight, MessageSquare]} next={["register", "maintenance", "asset-details"]} />;
}

export function AssetMaintenancePage() {
  return <AssetFeature featureKey="assetMaintenance" hero={<MaintenanceLog />} icons={[CalendarDays, Store, IndianRupee, FileText, Activity, Save]} next={["warranty", "register", "assignment"]} />;
}

export function AssetReturnsPage() {
  return <AssetFeature featureKey="assetReturns" hero={<ReturnsDesk />} icons={[Undo2, CalendarDays, ClipboardCheck, MessageSquare, CircleAlert, Laptop]} next={["history", "assignment", "register"]} />;
}

export function AssetHistoryPage() {
  return <AssetFeature featureKey="assetHistory" hero={<HistoryLine />} icons={[PackagePlus, UserCheck, Activity, User, FileText, Search]} next={["returns", "register", "assignment"]} />;
}
