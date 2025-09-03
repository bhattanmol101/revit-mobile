import * as React from "react";
import { Platform } from "react-native";
import { useRouter } from "expo-router";
import { Box } from "../ui/box";
import RevitLogo from "@/assets/logo/revit.svg";
import {
  Avatar,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
} from "../ui/avatar";
import { Pressable } from "../ui/pressable";

export default function Header() {
  const router = useRouter();

  const logoSize = Platform.OS != "web" ? 40 : 55;

  return (
    <Box className="px-5 pt-12 pb-2 flex flex-row justify-between items-center">
      <RevitLogo height={logoSize} width={logoSize} />
      <Pressable onPress={() => router.push("/home/profile")}>
        <Avatar size="md">
          <AvatarFallbackText>Jane Doe</AvatarFallbackText>
          <AvatarImage
            source={{
              uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
            }}
          />
          <AvatarBadge />
        </Avatar>
      </Pressable>
    </Box>
  );
}
