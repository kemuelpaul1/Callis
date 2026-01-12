import * as React from "react";
import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path, SvgProps } from "react-native-svg";

interface CalendarOutlinedProps extends SvgProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  style?: StyleProp<ViewStyle>;
}

/**
 * Calendar / Event Icon
 * A rounded square body with top markers representing binding rings.
 * Ideal for scheduling, date pickers, or timeline views in Expo apps.
 */
export const CalendarOutlinedIcon: React.FC<CalendarOutlinedProps> = ({
  size = 24,
  color = "#323232",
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
      {/* Calendar Body */}
      <Path
        d="M3 10.312C3 5.93757 3.93757 5 8.312 5H15.688C20.0624 5 21 5.93757 21 10.312V15.688C21 20.0624 20.0624 21 15.688 21H8.312C3.93757 21 3 20.0624 3 15.688V10.312Z"
        stroke={color}
        strokeWidth={strokeWidth}
      />
      {/* Left Ring Marker */}
      <Path
        d="M6 5L6 3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Right Ring Marker */}
      <Path
        d="M18 5L18 3"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Header Line */}
      <Path
        d="M7 9H17"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </Svg>
  );
};
