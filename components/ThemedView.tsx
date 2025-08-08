import { Colors } from "@/constants/Colors";
import {
  SafeAreaView,
  View,
  type ViewProps,
  useColorScheme,
} from "react-native";

type ViewColors = "default" | "primary" | "secondary" | "surface";
type ViewVariants = "default" | "card" | "elevated" | "outlined";

type Props = {
  color?: ViewColors;
  variant?: ViewVariants;
  safe?: boolean;
} & ViewProps;

export function ThemedView({
  style,
  color = "default",
  variant = "default",
  safe = false,
  ...otherProps
}: Props) {
  const theme = useColorScheme() ?? "light";

  const backgroundColor = getBackgroundColor(color, theme);
  const viewStyle = getViewStyle(variant, theme);

  if (safe) {
    return (
      <SafeAreaView
        style={[{ backgroundColor }, viewStyle, style]}
        {...otherProps}
      />
    );
  }

  return (
    <View style={[{ backgroundColor }, viewStyle, style]} {...otherProps} />
  );
}

const getBackgroundColor = (
  color: ViewColors,
  theme: "light" | "dark"
): string => {
  switch (color) {
    case "primary":
      return Colors[theme].surface;
    case "secondary":
      return Colors[theme].background;
    case "surface":
      return Colors[theme].surface;
    default:
      return Colors[theme].background;
  }
};

const getViewStyle = (variant: ViewVariants, theme: "light" | "dark") => {
  switch (variant) {
    case "card":
      return {
        borderRadius: 8,
        padding: 16,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
      };
    case "elevated":
      return {
        borderRadius: 12,
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
        elevation: 6,
      };
    case "outlined":
      return {
        borderRadius: 8,
        borderWidth: 1,
        borderColor: Colors[theme].border,
      };
    default:
      return {};
  }
};
