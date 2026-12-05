import { pageMeta } from "@/lib/seo";
import CrmApp from "./CrmApp";

export const metadata = pageMeta({ title: "RK CRM", description: "Private admin area.", path: "/admin", noindex: true });

export default function AdminPage() {
  return <CrmApp />;
}
