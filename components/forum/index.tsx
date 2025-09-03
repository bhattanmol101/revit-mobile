import React, { useState } from "react";
import { ScrollView, Alert } from "react-native";
import {
  Star,
  Camera,
  User,
  Search,
  Heart,
  MessageCircle,
  Share,
  Plus,
  ChevronRight,
  Users,
} from "lucide-react-native";
import { Pressable } from "../ui/pressable";
import { Image } from "../ui/image";
import { Box } from "../ui/box";
import { Text } from "../ui/text";
import { Input, InputField } from "../ui/input";
import ForumCard from "./Card";
import { Fab, FabIcon, FabLabel } from "../ui/fab";
import { AddIcon } from "../ui/icon";
import { useRouter } from "expo-router";

const Forum = () => {
  const [activeTab, setActiveTab] = useState("forums");
  const [searchQuery, setSearchQuery] = useState("");

  const router = useRouter();

  // Mock data for review forums
  const forums = [
    {
      id: "1",
      title: "Best Coffee Shops in NYC",
      description: "Share your experiences and rate coffee shops in the city",
      category: "Food & Dining",
      participants: 142,
      posts: 28,
      image:
        "https://images.unsplash.com/photo-1613759612065-d5971d32ca49?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8TWFya2V0aW5nJTIwYnJhbmRpbmd8ZW58MHx8MHx8fDA%3D",
      creator: "coffee_lover",
      rating: 4.7,
    },
    {
      id: "2",
      title: "Smartphone Reviews 2023",
      description: "Compare and rate the latest smartphones",
      category: "Technology",
      participants: 210,
      posts: 45,
      image:
        "https://images.unsplash.com/photo-1480694313141-991fcf38cc6e?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NDd8fDMlMjBncmFwaGljc3xlbnwwfHwwfHx8MA%3D%3D",
      creator: "tech_guru",
      rating: 4.5,
    },
    {
      id: "3",
      title: "Fitness Apps Comparison",
      description: "Review and rate fitness tracking apps",
      category: "Health & Fitness",
      participants: 87,
      posts: 19,
      image:
        "https://images.unsplash.com/photo-1608447718455-ed5006c46051?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8MyUyMGdyYXBoaWNzfGVufDB8fDB8fHww",
      creator: "fitness_fan",
      rating: 4.2,
    },
  ];

  // Mock data for recent reviews
  const reviews = [
    {
      id: "1",
      forumTitle: "Best Coffee Shops in NYC",
      username: "cafe_explorer",
      userAvatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face",
      rating: 5,
      title: "Central Perk Experience",
      content:
        "Amazing coffee and cozy atmosphere. Perfect for working remotely!",
      likes: 24,
      comments: 5,
      timestamp: "2 hours ago",
    },
    {
      id: "2",
      forumTitle: "Smartphone Reviews 2023",
      username: "tech_reviewer",
      userAvatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face",
      rating: 4,
      title: "iPhone 15 Pro Review",
      content: "Great camera improvements but battery life could be better.",
      likes: 42,
      comments: 12,
      timestamp: "5 hours ago",
    },
  ];

  //   const ReviewCard = ({ review }: { review: any }) => (
  //     <Box className="bg-white rounded-xl shadow-sm mb-4 overflow-hidden">
  //       {/* Review Header */}
  //       <Box className="flex-row items-center p-3">
  //         <Image
  //           source={{ uri: review.userAvatar }}
  //           className="w-10 h-10 rounded-full"
  //         />
  //         <Box className="ml-3">
  //           <Text className="font-semibold text-gray-900">{review.username}</Text>
  //           <Text className="text-xs text-gray-500">
  //             {review.timestamp} • {review.forumTitle}
  //           </Text>
  //         </Box>
  //         <Box className="ml-auto">{renderStars(review.rating)}</Box>
  //       </Box>

  //       {/* Review Content */}
  //       <Box className="p-3">
  //         <Text className="font-bold text-lg text-gray-900">{review.title}</Text>
  //         <Text className="text-gray-600 mt-1">{review.content}</Text>

  //         {/* Review Actions */}
  //         <Box className="flex-row mt-3 pt-3 border-t border-gray-100">
  //           <Pressable className="flex-row items-center mr-6">
  //             <Heart size={20} color="#EF4444" fill="#EF4444" />
  //             <Text className="ml-1 text-gray-600">{review.likes}</Text>
  //           </Pressable>
  //           <Pressable className="flex-row items-center mr-6">
  //             <MessageCircle size={20} color="#6B7280" />
  //             <Text className="ml-1 text-gray-600">{review.comments}</Text>
  //           </Pressable>
  //           <Pressable className="flex-row items-center">
  //             <Share size={20} color="#6B7280" />
  //             <Text className="ml-1 text-gray-600">Share</Text>
  //           </Pressable>
  //         </Box>
  //       </Box>
  //     </Box>
  //   );

  const handleCreateForum = () => {
    Alert.alert("Create Forum", "This would open the create forum form");
  };

  return (
    <Box className="flex-1">
      {/* Header */}
      {/* <Box className="bg-white pt-12 pb-4 px-4 shadow-sm">
        <Box className="flex-row items-center justify-between">
          <Text className="text-2xl font-bold text-indigo-600">Forums</Text>
          <Box className="flex-row">
            <Pressable className="mr-4">
              <Search size={24} color="#4F46E5" />
            </Pressable>
            <Pressable>
              <User size={24} color="#4F46E5" />
            </Pressable>
          </Box>
        </Box> */}

      {/* Search Bar */}
      {/* <Box className="mt-4 bg-gray-100 rounded-full flex-row items-center px-4 py-2">
          <Search size={20} color="#9CA3AF" />
          <Input>
            <InputField
              className="ml-2 flex-1 text-gray-700"
              placeholder="Search forums..."
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </Input>
        </Box>
      </Box> */}

      {/* Tabs */}
      <Box className="flex-row border-b border-t border-gray-200">
        <Pressable
          className={`flex-1 py-4 items-center ${
            activeTab === "forums" ? "border-b-2 border-indigo-500" : ""
          }`}
          onPress={() => setActiveTab("forums")}
        >
          <Text
            className={
              activeTab === "forums"
                ? "font-semibold text-indigo-600"
                : "text-gray-500"
            }
          >
            Forums
          </Text>
        </Pressable>
        <Pressable
          className={`flex-1 py-4 items-center ${
            activeTab === "reviews" ? "border-b-2 border-indigo-500" : ""
          }`}
          onPress={() => setActiveTab("reviews")}
        >
          <Text
            className={
              activeTab === "reviews"
                ? "font-semibold text-indigo-600"
                : "text-gray-500"
            }
          >
            Reviews
          </Text>
        </Pressable>
      </Box>

      {/* Content */}
      <ScrollView className="flex-1 px-1 py-4">
        {activeTab === "forums" ? (
          <>
            <Text className="text-lg font-bold">Popular Forums</Text>
            {forums.map((forum) => (
              <ForumCard key={forum.id} forum={forum} />
            ))}
          </>
        ) : (
          <>
            <Text className="text-lg font-bold text-gray-900 mb-4">
              Recent Reviews
            </Text>
            {/* {reviews.map((review) => (
            //   <ReviewCard key={review.id} review={review} />
            ))} */}
          </>
        )}
      </ScrollView>
      <Fab
        className="bg-blue-500"
        placement="bottom right"
        isHovered={false}
        isDisabled={false}
        isPressed={false}
        onPress={() => router.push("/home/forum/create")}
      >
        <FabIcon color="white" as={AddIcon} />
        <FabLabel className="text-white">Create</FabLabel>
      </Fab>
    </Box>
  );
};

export default Forum;
