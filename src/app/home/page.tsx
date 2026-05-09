import HomeScreen from "@/components/HomeScreen";
import PhoneFrame from "@/components/PhoneFrame";

export default function Page() {
  return (
    <PhoneFrame wallpaper="home">
      <HomeScreen />
    </PhoneFrame>
  );
}
