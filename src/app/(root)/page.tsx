import AllStartups from "@/components/AllStartups";
import HomeBanner from "@/components/HomeBanner";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HomeBanner />
      <AllStartups />
    </div>
  );
}
