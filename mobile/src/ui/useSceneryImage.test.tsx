// @vitest-environment happy-dom
import React, { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { useSceneryImage } from "./useSceneryImage";

const native = vi.hoisted(() => ({ read: vi.fn<(uri: string) => Promise<{ id: number }>>() }));
vi.mock("react-native", () => ({ Image: { resolveAssetSource: (id: number) => ({ uri: String(id) }) } }));
vi.mock("@shopify/react-native-skia", () => ({ Skia: {
  Data: { fromURI: native.read },
  Image: { MakeImageFromEncoded: (data: { id: number }) => ({ id: data.id, width: () => 2, height: () => 2 }) },
} }));
let root: Root;
let host: HTMLDivElement;
function Scene({ source }: { source: number }) {
  const image = useSceneryImage(source) as unknown as { id: number } | null;
  return <span>{image?.id ?? "loading"}</span>;
}
beforeEach(() => {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  host = document.createElement("div"); root = createRoot(host); native.read.mockReset();
});
afterEach(async () => { await act(async () => root.unmount()); vi.unstubAllGlobals(); });

it("reads the same asset only once across multiple canvases and remounts", async () => {
  native.read.mockImplementation(async uri => ({ id: Number(uri) }));
  await act(async () => root.render(<><Scene source={101} /><Scene source={101} /></>));
  expect(host.textContent).toBe("101101");
  await act(async () => root.render(<Scene key="new-screen" source={101} />));
  expect(host.textContent).toBe("101");
  expect(native.read).toHaveBeenCalledOnce();
});

it("does not paint an earlier region whose asset arrives after navigation", async () => {
  const resolve = new Map<string, (data: { id: number }) => void>();
  native.read.mockImplementation(uri => new Promise(done => resolve.set(uri, done)));
  await act(async () => root.render(<Scene source={201} />));
  await act(async () => root.render(<Scene source={202} />));
  await act(async () => resolve.get("202")!({ id: 202 }));
  expect(host.textContent).toBe("202");
  await act(async () => resolve.get("201")!({ id: 201 }));
  expect(host.textContent).toBe("202");
});
