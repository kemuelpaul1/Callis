import type { SharedValue } from "react-native-reanimated";

export type SlideProps = {
  index: number;
  scrollX: SharedValue<number>;
  currentIndex: number;
};
