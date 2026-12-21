import { ErpShell } from "../../erp/_components/erp-shell";

/** /contact shares the Synax page frame (design system, header, footer, modals). */
export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <ErpShell>{children}</ErpShell>;
}
