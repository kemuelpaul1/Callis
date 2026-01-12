import * as React from "react";
import { StyleProp, ViewStyle } from "react-native";
import Svg, { Path, SvgProps } from "react-native-svg";

interface FolderFilledIconProps extends SvgProps {
  size?: number;
  color?: string;
  style?: StyleProp<ViewStyle>;
}

/**
 * Folder Icon
 * A solid, classic folder representation.
 * Ideal for file management, categories, or organizing saved collections.
 */
export const FolderFilledIcon: React.FC<FolderFilledIconProps> = ({
  size = 24,
  color = "#1f1f1f",
  style,
  ...props
}) => {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 -960 960 960"
      fill={color}
      style={style}
      {...props}
    >
      <Path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h240l80 80h320q33 0 56.5 23.5T880-640v400q0 33-23.5 56.5T800-160H160Z" />
    </Svg>
  );
};
