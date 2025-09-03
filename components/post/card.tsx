import React from "react";
import { Box } from "../ui/box";
import { Image } from "../ui/image";
import { Text } from "../ui/text";
import { Pressable } from "../ui/pressable";
import {
  Heart,
  MessageCircle,
  MoreVertical,
  Share2,
  Star,
} from "lucide-react-native";
import { Avatar, AvatarFallbackText, AvatarImage } from "../ui/avatar";
import { HStack } from "../ui/hstack";
import Comment from "./Comment";
import Rating from "./Rating";

const PostCard = () => {
  const post = {
    id: "1",
    username: "Alex Johnson",
    userAvatar:
      "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&auto=format&fit=crop",
    timestamp: "2 hours ago",
    content:
      "Just launched our new product! Excited to see what you all think. Feedback welcome!",
    image:
      "https://images.unsplash.com/photo-1613759612065-d5971d32ca49?w=900&auto=format&fit=crop&q=60",
    likes: 243,
    shares: 12,
    isLiked: false,
    tags: ["Product Launch", "Tech"],
    rating: 4,
    comments: [
      {
        id: "1",
        username: "traveler_girl",
        text: "Looks amazing! Where is this?",
      },
      {
        id: "2",
        username: "nature_lover",
        text: "I want to visit this place too!",
      },
    ],
  };

  const renderStars = (rating: number) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
      if (i < fullStars) {
        stars.push(<Star key={i} size={22} color="#fbbf24" fill="#fbbf24" />);
      } else if (i === fullStars && hasHalfStar) {
        stars.push(<Star key={i} size={22} color="#fbbf24" fill="#fbbf24" />);
      } else {
        stars.push(<Star key={i} size={22} color="#E5E7EB" />);
      }
    }

    return (
      <HStack className="items-center">
        {stars}
        <Text className="ml-1 text-gray-300 font-medium">
          {rating.toFixed(1)}
        </Text>
      </HStack>
    );
  };

  return (
    <Box
      // key={post.id}
      className="bg-[#181818] rounded-xl shadow-sm my-0.5 overflow-hidden"
    >
      {/* Post Header */}
      <Box className="flex-row items-center justify-between p-4">
        <Box className="flex-row items-center">
          <Avatar size="md">
            <AvatarFallbackText>Jane Doe</AvatarFallbackText>
            <AvatarImage
              source={{
                uri: post.userAvatar,
              }}
            />
          </Avatar>
          <Box className="ml-3">
            <Text className="font-bold">{post.username}</Text>
            <Text className="text-gray-400 text-sm">{post.timestamp}</Text>
          </Box>
        </Box>
        <Pressable>
          <MoreVertical color="#d1d5db" size={20} />
        </Pressable>
      </Box>

      {/* Post Content */}
      <Box className="px-4 pb-3">
        <Text className="text-gray-300 mb-2">{post.content}</Text>

        {/* Tags */}
        <Box className="flex-row flex-wrap mb-1">
          {post.tags.map((tag, index) => (
            <Text
              key={index}
              className="text-indigo-500 text-xs font-medium mr-1"
            >
              #{tag}
            </Text>
          ))}
        </Box>
      </Box>

      {/* Post Image */}
      <Box className="h-96 w-full">
        <Image
          source={{ uri: post.image }}
          className="w-full h-full"
          resizeMode="cover"
          alt="feed"
        />
      </Box>

      {/* Post Actions */}
      <HStack className="p-4 items-center justify-between">
        <Box>{renderStars(post.rating)}</Box>

        <HStack space="md">
          <Pressable className="flex-row items-center">
            <MessageCircle color="#d1d5db" size={22} />
            <Text className="ml-1 text-gray-300 font-medium">
              {post.comments.length}
            </Text>
          </Pressable>
          <Pressable className="flex-row items-center">
            <Share2 color="#d1d5db" size={22} />
            <Text className="ml-1 text-gray-300 font-medium">
              {post.shares}
            </Text>
          </Pressable>
        </HStack>
      </HStack>
      <Rating post={post} />
      <Comment post={post} />
    </Box>
  );
};

export default PostCard;
