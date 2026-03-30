import { redirect } from "next/navigation";
import { siteConfig } from "@/config";

export default function Home() {
  redirect(siteConfig.defaultRoute);
}
