import LockScreen from "@/components/LockScreen";
import PhoneFrame from "@/components/PhoneFrame";

export default function Page() {
  return (
    <PhoneFrame wallpaper="lock">
      <LockScreen />
    </PhoneFrame>
  );
}
