import { Skia, type SkImage } from "@shopify/react-native-skia";
import { useEffect, useState } from "react";
import { Image } from "react-native";
import { createSceneryImageCache } from "./sceneryImageCache";

const scenery = createSceneryImageCache<SkImage>(async source => {
  const data = await Skia.Data.fromURI(Image.resolveAssetSource(source).uri);
  return Skia.Image.MakeImageFromEncoded(data);
});

export function useSceneryImage(source: number): SkImage | null {
  const [loaded, setLoaded] = useState(() => ({ source, image: scenery.peek(source) }));
  useEffect(() => {
    let active = true;
    void scenery.load(source).then(image => {
      if (active) setLoaded(previous => previous.source === source && previous.image === image ? previous : { source, image });
    }).catch(() => { /* Keep the fallback color and allow a later visit to retry. */ });
    return () => { active = false; };
  }, [source]);
  // A late result for the previous region must never paint over the new region.
  return loaded.source === source ? loaded.image : scenery.peek(source);
}
