import { ICON_NAMES, ICONS } from "@/src/constants/icons";
import { StyleProp, ViewStyle } from "react-native";
type Props = {
  name: ICON_NAMES;
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
};

export default function CustomIcon({ name, size, color, style }: Props) {
  const SvgIcon = ICONS[name];

  if (!SvgIcon) {
    return null;
  }

  return <SvgIcon size={size} color={color} style={style} />;
}
