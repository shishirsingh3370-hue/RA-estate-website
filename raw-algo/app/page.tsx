import { HeroSequence } from "@/components/home/HeroSequence";
import { CarouselSection } from "@/components/home/CarouselSection";
import { TheRawCollection } from "@/components/home/TheRawCollection";
import { FloatingChatNotification } from "@/components/ui/floating-chat-notification";

export default function Home() {
  return (
    <main>
      <HeroSequence />
      <TheRawCollection />
      <CarouselSection />
      <FloatingChatNotification />
    </main>
  );
}
