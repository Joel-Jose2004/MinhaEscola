
import { Box, Text } from "@chakra-ui/react";
import MarqueeImport from "react-fast-marquee";

const Marquee =(MarqueeImport as any).default ?? MarqueeImport;

interface ScrollVelocityProps {
  text: string[];
  speed?: number;
  color?: string;
}

export default function ScrollVelocity({
  text,
  speed = 50,
}: ScrollVelocityProps) {
  return (
    <Box width="100%" overflow="hidden" gap={2} display="flex" flexDirection="row">
      <Marquee
        speed={speed}
        direction="left"
        pauseOnHover={false}
        pauseOnClick={false}
        autoFill={true}
        gradient={false}
      >
        {text.map((item, index) => (
          <Text
          key={index}
          fontSize={{ base: "3xl", md: "12px" }}
          fontWeight="bold"
          color={"#090c1e"}
          px={4}
          padding={2}
          gap={2}
          whiteSpace="nowrap"
        >
          <Text bg="blackAlpha.300" color="#090c1e" padding={2} borderRadius={"50px"}
          fontSize={"13px"}>
            {item}
          </Text>
        </Text>
        ))}
        
      </Marquee>
    </Box>
  );
}
