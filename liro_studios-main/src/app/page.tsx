import HomeMain from "@/pages/homes/HomeMain";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home - Liro Studios",
};

export default function Home() {
  return (
    <HomeMain />
  );
}
