import React, { useState } from "react";
import { Alert, ScrollView, TouchableOpacity } from "react-native";
import {
  Camera,
  Settings,
  LogOut,
  Edit3,
  Star,
  Users,
  Image as ImageIcon,
} from "lucide-react-native";
import { VStack } from "../ui/vstack";
import { Box } from "../ui/box";
import { Image } from "../ui/image";
import { Pressable } from "../ui/pressable";
import { Text } from "../ui/text";
import { HStack } from "../ui/hstack";
import { Button, ButtonText } from "../ui/button";

export default function Profile() {
  const [userData] = useState({
    name: "Alex Morgan",
    bio: "Digital creator & photographer 📸\nLove to capture moments that last forever",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330? crop=entropy&cs=tinysrgb&fit=crop&fm=jpg&h=200&w=200",
    posts: 42,
    averageRating: 4.7,
    followers: 1248,
  });

  const [userContent] = useState([
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1501854140801-50d01698950b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      rating: 4.8,
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      rating: 5.0,
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      rating: 4.5,
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1505765050516-f72dcac9c60e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
    },
    {
      id: 5,
      image:
        "https://images.unsplash.com/photo-1475924156734-496f6cac6ec1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      rating: 4.3,
    },
    {
      id: 6,
      image:
        "https://images.unsplash.com/photo-1511497584788-876760111969?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      rating: 4.7,
    },
  ]);

  const handleEditProfile = () => {
    Alert.alert("Edit Profile", "This would open the edit profile screen");
  };

  const handleSettings = () => {
    Alert.alert("Settings", "This would open the settings screen");
  };

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive" },
    ]);
  };

  return (
    <Box className="flex-1 ">
      <ScrollView className="flex-1">
        {/* Header Section */}
        <VStack className="items-center p-6">
          <Box className="relative">
            <Image
              source={{ uri: userData.avatar }}
              className="w-32 h-32 rounded-full border-2 border-white"
              alt="user image"
            />
            <Pressable className="absolute bottom-0 right-0 bg-blue-500 rounded-full p-2 border-2 border-white">
              <Camera size={16} color="white" />
            </Pressable>
          </Box>

          <Text className="text-2xl text-white font-bold mt-4">
            {userData.name}
          </Text>
          <Text className="text-gray-300 text-center mt-2 leading-5">
            {userData.bio}
          </Text>

          <Button
            className="mt-3"
            onPress={handleEditProfile}
            size="sm"
            variant="outline"
          >
            <Edit3 size={14} color="white" className="mr-2" />
            <ButtonText>Edit Profile</ButtonText>
          </Button>
        </VStack>

        {/* Stats Section */}
        <HStack className="flex-row justify-around py-3 border-b border-t border-gray-200">
          <VStack className="items-center" space="2xs">
            <Text className="text-lg text-white font-bold">
              {userData.posts}
            </Text>
            <Text className="text-gray-300">Posts</Text>
          </VStack>

          <VStack className="items-center" space="2xs">
            <Box className="flex-row items-center">
              <Star size={20} color="#FFC107" fill="#FFC107" />
              <Text className="text-lg text-white font-bold ml-1">
                {userData.averageRating}
              </Text>
            </Box>
            <Text className="text-gray-300">Rating</Text>
          </VStack>

          <VStack className="items-center" space="2xs">
            <Box className="flex-row items-center">
              <Users size={20} color="white" />
              <Text className="text-lg text-white font-bold ml-1">
                {userData.followers}
              </Text>
            </Box>
            <Text className="text-gray-300">Followers</Text>
          </VStack>
        </HStack>

        {/* Content Grid */}
        <Box className="p-4">
          <Box className="flex-row items-center justify-center mb-4">
            <ImageIcon size={20} color="white" />
            <Text className="text-xl font-bold text-white ml-2">Posts</Text>
          </Box>

          <HStack className="flex-row flex-wrap justify-between">
            {userContent.map((item) => (
              <Box
                key={item.id}
                className="mb-4 relative"
                style={{ width: "48%" }}
              >
                <Image
                  source={{ uri: item.image }}
                  className="w-full h-48 rounded-lg"
                  alt={`${item.id}`}
                />
                <Box className="absolute top-2 right-2 bg-black bg-opacity-50 py-1 px-2 rounded-full flex-row items-center">
                  <Star size={14} color="white" fill="white" />
                  <Text className="text-white text-sm ml-1">{item.rating}</Text>
                </Box>
              </Box>
            ))}
          </HStack>
        </Box>
      </ScrollView>
    </Box>
  );
}
