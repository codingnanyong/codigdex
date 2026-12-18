import { inflateSync, strFromU8 } from "fflate/browser";
import type { AuthoredTopic } from "./types";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

/** Portable on Hermes as well as browsers; no Buffer/atob platform dependency. */
function decodeBase64(encoded: string): Uint8Array {
  const padding = encoded.endsWith("==") ? 2 : encoded.endsWith("=") ? 1 : 0;
  const result = new Uint8Array(encoded.length * 3 / 4 - padding);
  let offset = 0;
  for (let index = 0; index < encoded.length; index += 4) {
    const first = ALPHABET.indexOf(encoded[index]);
    const second = ALPHABET.indexOf(encoded[index + 1]);
    const third = Math.max(0, ALPHABET.indexOf(encoded[index + 2]));
    const fourth = Math.max(0, ALPHABET.indexOf(encoded[index + 3]));
    const value = (first << 18) | (second << 12) | (third << 6) | fourth;
    if (offset < result.length) result[offset++] = value >> 16 & 255;
    if (offset < result.length) result[offset++] = value >> 8 & 255;
    if (offset < result.length) result[offset++] = value & 255;
  }
  return result;
}

export function unpackTopic(encoded: string): AuthoredTopic {
  return JSON.parse(strFromU8(inflateSync(decodeBase64(encoded)))) as AuthoredTopic;
}
