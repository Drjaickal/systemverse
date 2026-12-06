
import HomeClient from "./home-client";
import { getAllDomains } from "@/content/domains";
import { getAllLessons } from "@/content/lessons";

export default function Home() {
  const domains = getAllDomains();
  const lessons = getAllLessons();

  return (
    <HomeClient
      domains={domains}
      lessons={lessons}
    />
  );
}
