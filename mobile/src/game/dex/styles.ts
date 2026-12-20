import { StyleSheet } from "react-native";
import { colors, font } from "../../ui/theme";
import { sharedStyles } from "../shared/styles";

export const styles = StyleSheet.create({
  ...sharedStyles,
  dexGrid: { gap: 10, paddingBottom: 24 },
  dexRow: { gap: 10, justifyContent: "center" },
  detail: { alignItems: "center", gap: 14, maxWidth: 600, width: "100%", alignSelf: "center", paddingBottom: 24 },
  dexCard: { backgroundColor: colors.panel, borderColor: colors.border, borderRadius: 0, borderWidth: 1, padding: 8, width: 128 },
  dexCardCaptured: { borderColor: colors.cyan },
  number: { color: colors.blue, fontFamily: font, fontSize: 15 },
  dexMonster: { height: 84, width: "100%" },
  dexUnknown: { alignItems: "center", height: 84, justifyContent: "center" },
  dexQuestion: { color: colors.border, fontFamily: font, fontSize: 45 },
  dexName: { color: colors.text, fontFamily: font, fontSize: 15, textAlign: "center" },
});
