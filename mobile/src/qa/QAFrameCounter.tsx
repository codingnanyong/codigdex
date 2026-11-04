import { useEffect, useState } from "react";
import { StyleSheet, Text } from "react-native";
import { colors, font } from "../ui/theme";

/** Keep the diagnostic's timer updates out of the full QA control tree. */
export function QAFrameCounter() {
  const [frames, setFrames] = useState(0);
  useEffect(() => {
    let count = 0;
    let start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      count++;
      if (now - start >= 1000) { setFrames(Math.round(count * 1000 / (now - start))); count = 0; start = now; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);
  return <Text style={styles.info}>이 화면의 JS 프레임 콜백: {frames}/s (기기 GPU FPS 측정값이 아님)</Text>;
}

const styles = StyleSheet.create({ info: { color: colors.muted, fontFamily: font, fontSize: 15, lineHeight: 22 } });
