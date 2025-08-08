import { Colors } from "@/constants/Colors";
import { Text, type TextProps, TextStyle, useColorScheme } from "react-native";

type TextColors = "default" | "primary" | "muted" | "error";
type TextWeights = "regular" | "medium" | "bold";
type TextSizes = "small" | "medium" | "large" | "xl" | "2xl";

type Props = {
  color?: TextColors;
  weight?: TextWeights;
  size?: TextSizes;
} & TextProps;

export function ThemedText({
  style,
  color = "default",
  weight = "regular",
  size = "medium",
  ...otherProps
}: Props) {
  const theme = useColorScheme() ?? "light";
  let textColor: string = getTextColor(color, theme);

  let textWeight = getTextWeight(weight);

  let textSize: number = getTextSize(size);

  return (
    <Text
      style={[
        { color: textColor, fontSize: textSize, fontWeight: textWeight },
        style,
      ]}
      {...otherProps}
    />
  );
}

const getTextSize = (size: TextSizes): number => {
  switch (size) {
    case "small":
      return 15;
    case "medium":
      return 17;
    case "large":
      return 20;
    case "xl":
      return 24;
    case "2xl":
      return 32;
    default:
      return 16;
  }
};

const getTextWeight = (weight: TextWeights): TextStyle["fontWeight"] => {
  switch (weight) {
    case "regular":
      return "400";
    case "medium":
      return "500";
    case "bold":
      return "600";
    default:
      return "400";
  }
};

const getTextColor = (color: TextColors, theme: "light" | "dark"): string => {
  switch (color) {
    case "default":
      return Colors[theme].text;
    case "primary":
      return Colors[theme].text;
    case "muted":
      return Colors[theme].textSecondary;
    case "error":
      return Colors[theme].error;
    default:
      return Colors[theme].text;
  }
};
