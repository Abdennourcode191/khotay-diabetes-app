import { Image, ImageProps, ImageSourcePropType } from "react-native";

type IllustrationProps = Omit<ImageProps, "source"> & {
  size?: number;
};

const illustrationStyle = (size: number) => ({
  width: size,
  height: size,
  resizeMode: "contain" as const,
});

function Illustration({
  source,
  size = 160,
  ...props
}: IllustrationProps & { source: ImageSourcePropType }) {
  return (
    <Image
      {...props}
      source={source}
      style={[illustrationStyle(size), props.style]}
    />
  );
}

export function ConfirmationIllustration(props: IllustrationProps) {
  return (
    <Illustration
      {...props}
      source={require("../../../assets/images/setup-complete.png")}
    />
  );
}

export function EmptyStateIllustration(props: IllustrationProps) {
  return (
    <Illustration
      {...props}
      source={require("../../../assets/images/plan-illustration.png")}
    />
  );
}

export function OnboardingSpotIllustration({
  name,
  ...props
}: IllustrationProps & { name: "welcome" | "setup" | "sparkle" }) {
  const sources = {
    welcome: require("../../../assets/images/welcome-illustration.png"),
    setup: require("../../../assets/images/setup-complete.png"),
    sparkle: require("../../../assets/images/sparkle.png"),
  };
  return <Illustration {...props} source={sources[name]} />;
}
