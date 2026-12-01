import { AudioPlayer, MediaEmbed, VideoPlayer } from "@hezhijie0327/zjdesign/media";
import { DemoCard } from "./shared.tsx";

export function AudioPlayerDemo() {
  return (
    <DemoCard>
      <AudioPlayer src="/media/t-rex-roar.opus" title="T-Rex roar (demo)" />
    </DemoCard>
  );
}

export function VideoPlayerDemo() {
  return (
    <DemoCard>
      <VideoPlayer label="Demo video" src="/media/flower.mp4" />
    </DemoCard>
  );
}

export function MediaEmbedDemo() {
  return (
    <DemoCard>
      <MediaEmbed src="/media/embed-demo.html" title="Embed demo" />
    </DemoCard>
  );
}
