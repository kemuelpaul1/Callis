import * as React from "react";
import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path, SvgProps } from "react-native-svg";

interface ProfileFilledIconProps extends SvgProps {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * User Filled Icon
 * A solid, bold representation of a user.
 * Best used for active tab states in navigation or primary account buttons.
 */
export const ProfileFilledIcon: React.FC<ProfileFilledIconProps> = ({
  size = 24,
  color = "#000000",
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
        d="M12 1C8.96243 1 6.5 3.46243 6.5 6.5C6.5 9.53757 8.96243 12 12 12C15.0376 12 17.5 9.53757 17.5 6.5C17.5 3.46243 15.0376 1 12 1Z"
        fill={color}
      />
      <Path
        d="M7 14C4.23858 14 2 16.2386 2 19V22C2 22.5523 2.44772 23 3 23H21C21.5523 23 22 22.5523 22 22V19C22 16.2386 19.7614 14 17 14H7Z"
        fill={color}
      />
    </Svg>
  );
};
