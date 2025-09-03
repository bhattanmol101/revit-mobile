import {
  Drawer,
  DrawerBackdrop,
  DrawerContent,
  DrawerHeader,
  DrawerBody,
} from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { useRouter } from "expo-router";
import { Avatar, AvatarFallbackText, AvatarImage } from "./ui/avatar";
import { VStack } from "./ui/vstack";
import { Box } from "./ui/box";
import { Pressable } from "./ui/pressable";
import {
  HelpCircle,
  LogOut,
  SettingsIcon,
  UserCircle2Icon,
} from "lucide-react-native";
import { Divider } from "./ui/divider";

interface SideDrawerProps {
  showDrawer: boolean;
  setShowDrawer: (val: boolean) => void;
}

const SideDrawer = ({ showDrawer, setShowDrawer }: SideDrawerProps) => {
  const router = useRouter();
  const handleProfilePress = () => {
    setShowDrawer(false);
    router.push("/home/profile");
  };
  const onClose = () => {
    setShowDrawer(false);
  };

  return (
    <Drawer
      className="pb-4"
      isOpen={showDrawer}
      size="lg"
      anchor="right"
      onClose={onClose}
    >
      <DrawerBackdrop />
      <DrawerContent className="mb-4">
        <DrawerHeader className="mt-4">
          <VStack className="mt-4 w-full">
            <Avatar size="xl">
              <AvatarFallbackText>Jane Doe</AvatarFallbackText>
              <AvatarImage
                source={{
                  uri: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80",
                }}
              />
            </Avatar>
            <Heading className="mt-2 text-2xl">Jane Doe</Heading>
          </VStack>
        </DrawerHeader>
        <DrawerBody>
          <Divider className="mb-4" />
          <VStack className="h-44 py-4" space="xl">
            <Pressable
              onPress={handleProfilePress}
              className="flex-row items-center"
            >
              <UserCircle2Icon color="white" />
              <Text className="ml-2 text-white text-xl font-medium">
                Profile
              </Text>
            </Pressable>
            <Pressable onPress={() => {}} className="flex-row items-center">
              <HelpCircle color="white" />
              <Text className="ml-2 text-white text-xl font-medium">Help</Text>
            </Pressable>
            <Pressable onPress={() => {}} className="flex-row items-center">
              <SettingsIcon color="white" />
              <Text className="ml-2 text-white text-xl font-medium">
                Settings
              </Text>
            </Pressable>
          </VStack>
        </DrawerBody>
        <Box className="mb-4">
          <Button
            variant="outline"
            onPress={() => {}}
            className="flex-row items-center mb-4"
          >
            <LogOut size={24} color="#EF4444" />
            <Text className="text-red-500 ml-2 font-medium">Logout</Text>
          </Button>
        </Box>
      </DrawerContent>
    </Drawer>
  );
};

export default SideDrawer;
