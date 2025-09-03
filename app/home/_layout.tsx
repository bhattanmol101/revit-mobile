import React, { ReactNode, useState } from "react";
import FontAwesome from "@expo/vector-icons/FontAwesome";
import { Tabs } from "expo-router";
import { useClientOnlyValue } from "@/components/useClientOnlyValue";
import RevitLogo from "@/assets/logo/revit.svg";
import Header from "@/components/header";
import { Box } from "@/components/ui/box";
import { Pressable } from "@/components/ui/pressable";
import {
  Avatar,
  AvatarBadge,
  AvatarFallbackText,
  AvatarImage,
} from "@/components/ui/avatar";
import SideDrawer from "@/components/SideDrawer";

function TabBarIcon(props: {
  name: React.ComponentProps<typeof FontAwesome>["name"];
  color: string;
}) {
  return <FontAwesome size={18} style={{ marginBottom: -3 }} {...props} />;
}

export default function TabLayout() {
  const [showDrawer, setShowDrawer] = useState(false);

  const handleProfilePress = () => {
    setShowDrawer(true);
  };

  return (
    <>
      <Tabs
        screenOptions={{
          // Disable the static render of the header on web
          // to prevent a hydration error in React Navigation v6.
          headerShown: useClientOnlyValue(false, true),
          headerLeft: () => (
            <Box className="ml-3">
              <RevitLogo height={40} width={40} />
            </Box>
          ),
          headerRight: () => (
            <Pressable className="mr-5" onPress={handleProfilePress}>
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
          ),
          headerTitle: () => null,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => (
              <TabBarIcon name="star-o" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="discover"
          options={{
            title: "discover",
            tabBarIcon: ({ color }) => (
              <TabBarIcon name="star-o" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="forum"
          options={{
            title: "Forum",
            tabBarIcon: ({ color }) => (
              <TabBarIcon name="star-o" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="business"
          options={{
            title: "business",
            tabBarIcon: ({ color }) => (
              <TabBarIcon name="star-o" color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            href: null,
          }}
        />
      </Tabs>
      {showDrawer && (
        <SideDrawer showDrawer={showDrawer} setShowDrawer={setShowDrawer} />
      )}
    </>
  );
}
