import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Image,
  TextInput,
} from "react-native";
import {
  Heart,
  MessageCircle,
  Share2,
  MoreHorizontal,
  Star,
  Search,
  Filter,
} from "lucide-react-native";

const FeedPostReviewPortal = () => {
  const [posts, setPosts] = useState([
    {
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
      comments: 36,
      shares: 12,
      isLiked: false,
      tags: ["Product Launch", "Tech"],
    },
    {
      id: "2",
      username: "Sarah Miller",
      userAvatar:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29328?w=100&h=100&auto=format&fit=crop",
      timestamp: "5 hours ago",
      content:
        "Beautiful sunset from our beachfront villa. Perfect weekend getaway!",
      image:
        "https://images.unsplash.com/photo-1648625926829-187f6b917941?w=900&auto=format&fit=crop&q=60",
      likes: 512,
      comments: 28,
      shares: 42,
      isLiked: true,
      tags: ["Travel", "Luxury"],
    },
    {
      id: "3",
      username: "Tech Innovations",
      userAvatar:
        "https://images.unsplash.com/photo-1641312874336-6279a832a3dc?w=100&h=100&auto=format&fit=crop",
      timestamp: "1 day ago",
      content:
        "Our AI automation solution just got smarter with real-time analytics and predictive capabilities.",
      image:
        "https://images.unsplash.com/photo-1641312874336-6279a832a3dc?w=900&auto=format&fit=crop&q=60",
      likes: 876,
      comments: 42,
      shares: 67,
      isLiked: false,
      tags: ["Technology", "Innovation"],
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) =>
        post.id === postId
          ? {
              ...post,
              isLiked: !post.isLiked,
              likes: post.isLiked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  const filteredPosts = posts.filter(
    (post) =>
      post.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) =>
        tag.toLowerCase().includes(searchQuery.toLowerCase())
      )
  );

  return (
    <View className="flex-1 bg-gray-50">

      {/* <LinearGradient
        colors={["#6366f1", "#8b5cf6"]}
        className="pt-12 pb-4 px-4"
      >
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-2xl font-bold text-white">ReviewHub</Text>
          <View className="flex-row space-x-4">
            <Search color="white" size={24} />
            <Filter color="white" size={24} />
          </View>
        </View>

        <View className="flex-row items-center bg-white/20 rounded-full px-4 py-2">
          <Search color="white" size={20} />
          <TextInput
            className="flex-1 ml-2 text-white placeholder-white/70"
            placeholder="Search posts, users, tags..."
            placeholderTextColor="rgba(255,255,255,0.7)"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </LinearGradient> */}

          <View
            key={post.id}
            className="bg-white rounded-2xl shadow-sm mb-6 overflow-hidden"
          >
            {/* Post Header */}
            <View className="flex-row items-center justify-between p-4">
              <View className="flex-row items-center">
                <Image
                  source={{ uri: post.userAvatar }}
                  className="w-12 h-12 rounded-full"
                />
                <View className="ml-3">
                  <Text className="font-bold text-gray-900">
                    {post.username}
                  </Text>
                  <Text className="text-gray-500 text-sm">
                    {post.timestamp}
                  </Text>
                </View>
              </View>
              <TouchableOpacity>
                <MoreHorizontal color="#6b7280" size={20} />
              </TouchableOpacity>
            </View>

            {/* Post Content */}
            <View className="px-4 pb-3">
              <Text className="text-gray-800 mb-3">{post.content}</Text>

              {/* Tags */}
              <View className="flex-row flex-wrap mb-3">
                {post.tags.map((tag, index) => (
                  <View
                    key={index}
                    className="bg-indigo-100 px-3 py-1 rounded-full mr-2 mb-2"
                  >
                    <Text className="text-indigo-700 text-xs font-medium">
                      #{tag}
                    </Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Post Image */}
            <View className="h-64 w-full">
              <Image
                source={{ uri: post.image }}
                className="w-full h-full"
                resizeMode="cover"
              />
            </View>

            {/* Post Actions */}
            <View className="p-4">
              <View className="flex-row justify-between items-center mb-3">
                <View className="flex-row items-center">
                  <TouchableOpacity
                    onPress={() => handleLike(post.id)}
                    className="flex-row items-center mr-6"
                  >
                    <Heart
                      color={post.isLiked ? "#ef4444" : "#6b7280"}
                      fill={post.isLiked ? "#ef4444" : "none"}
                      size={22}
                    />
                    <Text className="ml-1 text-gray-700 font-medium">
                      {post.likes}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity className="flex-row items-center mr-6">
                    <MessageCircle color="#6b7280" size={22} />
                    <Text className="ml-1 text-gray-700 font-medium">
                      {post.comments}
                    </Text>
                  </TouchableOpacity>

                  <TouchableOpacity className="flex-row items-center">
                    <Share2 color="#6b7280" size={22} />
                    <Text className="ml-1 text-gray-700 font-medium">
                      {post.shares}
                    </Text>
                  </TouchableOpacity>
                </View>

                <TouchableOpacity>
                  <Star color="#fbbf24" fill="#fbbf24" size={22} />
                </TouchableOpacity>
              </View>

              {/* Action Buttons */}
              <View className="flex-row justify-between mt-2">
                <TouchableOpacity className="flex-1 bg-indigo-50 py-3 rounded-lg items-center mr-2">
                  <Text className="text-indigo-700 font-medium">Comment</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 bg-indigo-600 py-3 rounded-lg items-center ml-2">
                  <Text className="text-white font-medium">Share</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </ScrollView>

      {/* Bottom Navigation */}
      <View className="flex-row justify-around items-center py-3 bg-white border-t border-gray-200">
        <TouchableOpacity className="items-center">
          <View className="w-12 h-12 rounded-full bg-indigo-100 items-center justify-center">
            <Heart color="#6366f1" fill="#6366f1" size={24} />
          </View>
          <Text className="text-xs mt-1 text-indigo-600">Feed</Text>
        </TouchableOpacity>

        <TouchableOpacity className="items-center">
          <View className="w-12 h-12 rounded-full items-center justify-center">
            <Search color="#9ca3af" size={24} />
          </View>
          <Text className="text-xs mt-1 text-gray-400">Search</Text>
        </TouchableOpacity>

        <TouchableOpacity className="items-center">
          <View className="w-14 h-14 rounded-full bg-indigo-600 items-center justify-center -mt-6">
            <Share2 color="white" size={24} />
          </View>
        </TouchableOpacity>

        <TouchableOpacity className="items-center">
          <View className="w-12 h-12 rounded-full items-center justify-center">
            <Filter color="#9ca3af" size={24} />
          </View>
          <Text className="text-xs mt-1 text-gray-400">Filters</Text>
        </TouchableOpacity>

        <TouchableOpacity className="items-center">
          <View className="w-12 h-12 rounded-full items-center justify-center">
            <MoreHorizontal color="#9ca3af" size={24} />
          </View>
          <Text className="text-xs mt-1 text-gray-400">More</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default FeedPostReviewPortal;
