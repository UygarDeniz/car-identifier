import { Colors } from "@/constants/Colors";
import { Pressable, useColorScheme, type PressableProps } from "react-native";
import { ThemedText } from "./ThemedText";

type ButtonVariants =
  | "primary"
  | "secondary"
  | "destructive"
  | "outline"
  | "ghost";
type ButtonSizes = "default" | "sm" | "lg" | "xl";

type Props = {
  variant?: ButtonVariants;
  size?: ButtonSizes;
  children: React.ReactNode;
  style?: any;
  asChild?: boolean;
} & PressableProps;

export function Button({
  style,
  variant = "primary",
  size = "default",
  children,
  disabled,
  asChild = false,
  ...otherProps
}: Props) {
  const theme = useColorScheme() ?? "light";

  const buttonStyle = getButtonStyle(variant, size, theme, !!disabled);
  const textColor = getTextColor(variant, theme, !!disabled);

  const content = asChild ? (
    children
  ) : (
    <ThemedText
      style={{ color: textColor }}
      weight="medium"
      size={getTextSize(size)}
    >
      {children}
    </ThemedText>
  );

  return (
    <Pressable
      style={[buttonStyle, style]}
      disabled={!!disabled}
      {...otherProps}
    >
      {content}
    </Pressable>
  );
}

const getButtonStyle = (
  variant: ButtonVariants,
  size: ButtonSizes,
  theme: "light" | "dark",
  disabled?: boolean
) => {
  const baseStyle = {
    borderRadius: 6,
    alignItems: "center" as const,
    justifyContent: "center" as const,
    flexDirection: "row" as const,
    opacity: disabled ? 0.5 : 1,
  };

  const sizeStyle = getSizeStyle(size);
  const variantStyle = getVariantStyle(variant, theme);

  return {
    ...baseStyle,
    ...sizeStyle,
    ...variantStyle,
  };
};

const getSizeStyle = (size: ButtonSizes) => {
  switch (size) {
    case "sm":
      return {
        paddingHorizontal: 20,
        paddingVertical: 10,
        gap: 6,
      };
    case "lg":
      return {
        paddingHorizontal: 30,
        paddingVertical: 15,
        gap: 8,
      };
    case "xl":
      return {
        paddingHorizontal: 40,
        paddingVertical: 20,
        gap: 12,
      };
    default:
      return {
        paddingHorizontal: 20,
        paddingVertical: 15,
        gap: 8,
      };
  }
};

const getVariantStyle = (variant: ButtonVariants, theme: "light" | "dark") => {
  switch (variant) {
    case "primary":
      return {
        backgroundColor: Colors[theme].primaryButtonBg,
      };
    case "secondary":
      return {
        backgroundColor: Colors[theme].secondaryButtonBg,
      };
    case "destructive":
      return {
        backgroundColor: Colors[theme].destructiveButtonBg,
      };
    case "outline":
      return {
        backgroundColor: "transparent",
        borderWidth: 1,
        borderColor: Colors[theme].primaryButtonBg,
      };
    case "ghost":
      return {
        backgroundColor: "transparent",
      };
    default:
      return {};
  }
};

const getTextColor = (
  variant: ButtonVariants,
  theme: "light" | "dark",
  disabled?: boolean
): string => {
  if (disabled) return Colors[theme].border;
  switch (variant) {
    case "primary":
      return Colors[theme].primaryButtonText;
    case "secondary":
      return Colors[theme].secondaryButtonText;
    case "destructive":
      return Colors[theme].destructiveButtonText;
    case "outline":
      return Colors[theme].primaryButtonBg;
    case "ghost":
      return Colors[theme].primaryButtonBg;
    default:
      return Colors[theme].text;
  }
};

const getTextSize = (size: ButtonSizes): "small" | "medium" | "large" => {
  switch (size) {
    case "sm":
      return "small";
    case "lg":
      return "large";
    case "xl":
      return "large";
    default:
      return "medium";
  }
};
