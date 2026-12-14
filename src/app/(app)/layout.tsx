import { AppShell } from "@/components/layout/app-shell";

export default function AppGroupLayout(props: LayoutProps<"/">) {
  return <AppShell>{props.children}</AppShell>;
}
