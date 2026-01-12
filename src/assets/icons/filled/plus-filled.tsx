import * as React from "react";
import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path, SvgProps } from "react-native-svg";

interface PlusFilledIconProsp extends SvgProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Plus / Add Icon
 * A clean, stroked mathematical plus sign.
 * The primary icon for "Create New", "Add to Cart", or "New Entry" actions.
 */
export const PlusIconFilled: React.FC<PlusFilledIconProsp> = ({
  size = 24,
  color = "#000000",
  strokeWidth = 2,
  style,
  ...props
}) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      style={style}
      {...props}
    >
      <Path
        d="M6 12H18M12 6V18"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
