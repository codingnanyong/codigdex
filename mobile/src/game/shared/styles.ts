import { StyleSheet } from "react-native";
import { colors, font, pixelPanel } from "../../ui/theme";

export const sharedStyles = StyleSheet.create({
  muted: { color: colors.muted, fontFamily: font, fontSize: 15, lineHeight: 22, textAlign: "center" },
  verticalLayout: { flexDirection: "column", gap: 18, paddingVertical: 12 },
  actions: { gap: 10, minWidth: 180, width: "100%", maxWidth: 390 },
  kicker: { color: colors.cyan, fontFamily: font, fontSize: 15 },
  displayTitle: { color: colors.text, fontFamily: font, fontSize: 30, marginVertical: 8 },
  topbar: { alignItems: "center", flexDirection: "row", minHeight: 52, justifyContent: "space-between", gap: 8 },
  topbarTitle: { color: colors.text, flex: 1, textAlign: "center", fontFamily: font, fontSize: 15 },
  topbarGap: { width: 0 },
  hudTitle: { color: colors.text, fontFamily: font, fontSize: 15, marginVertical: 7 },
  body: { color: colors.text, fontFamily: font, fontSize: 15, lineHeight: 22 },
  hint: { color: colors.amber, fontFamily: font, fontSize: 15, lineHeight: 22, marginVertical: 8, textAlign: "center" },
  wrong: { color: colors.danger, fontFamily: font },
  specimenStage: { ...pixelPanel, width: "100%", maxWidth: 390, height: 200, overflow: "hidden", alignItems: "center", justifyContent: "center" },
  specimenImage: { height: 220, width: 220 },
});
