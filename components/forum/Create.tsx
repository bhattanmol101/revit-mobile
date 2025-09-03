import React, { useState } from "react";
import { ScrollView, Alert, TouchableOpacity } from "react-native";
import {
  ArrowLeft,
  Image as ImageIcon,
  Users,
  Star,
} from "lucide-react-native";
import { Pressable } from "../ui/pressable";
import { Box } from "../ui/box";
import { Text } from "../ui/text";
import { Input, InputField } from "../ui/input";
import { VStack } from "../ui/vstack";
import { Textarea, TextareaInput } from "../ui/textarea";
import { Button, ButtonText } from "../ui/button";

export default function CreateForum() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [isPublic, setIsPublic] = useState(true);

  const categories = [
    "Technology",
    "Food & Dining",
    "Health & Fitness",
    "Entertainment",
    "Travel",
    "Education",
    "Fashion",
    "Sports",
  ];

  const handleCreateForum = () => {
    if (!title.trim() || !description.trim() || !category) {
      Alert.alert("Error", "Please fill in all required fields");
      return;
    }

    Alert.alert(
      "Forum Created!",
      "Your review forum has been successfully created. You can now start posting reviews.",
      [{ text: "OK", onPress: () => console.log("Forum created") }]
    );
  };

  return (
    <Box className="flex-1">
      {/* Header */}
      {/* <Box className="pt-12 pb-4 px-4 shadow-sm">
        <Box className="flex-row items-center">
          <Pressable>
            <ArrowLeft size={24} color="#4F46E5" />
          </Pressable>
          <Text className="text-xl font-bold  ml-4">Create Forum</Text>
        </Box>
      </Box> */}

      <ScrollView className="flex-1 px-2 py-1">
        {/* Forum Image Section */}
        <Box className="bg-[#181818] rounded-xl shadow-sm p-4 mb-2">
          <Box className="flex-row items-center mb-3">
            <ImageIcon size={22} color="#1d4ed8" />
            <Text className="text-lg font-medium ml-2">Forum Image</Text>
          </Box>
          <Pressable className="border-2 border-dashed border-gray-200 rounded-xl h-48 items-center justify-center">
            <ImageIcon size={48} color="#d1d5db" />
            <Text className="text-gray-300 mt-2">Tap to upload image</Text>
          </Pressable>
        </Box>

        {/* Forum Details Section */}
        <Box className="bg-[#181818] rounded-xl shadow-sm p-4 mb-2">
          <Text className="text-lg font-bold mb-4">Forum Details</Text>
          <VStack space="lg">
            {/* Title Input */}
            <VStack space="xs">
              <Text className="font-medium">Forum Title *</Text>
              <Input>
                <InputField
                  placeholder="Enter forum title"
                  value={title}
                  onChangeText={setTitle}
                />
              </Input>
            </VStack>

            {/* Description Input */}
            <VStack space="xs">
              <Text className="font-medium">Description *</Text>
              <Textarea isReadOnly={false} isInvalid={false} isDisabled={false}>
                <TextareaInput placeholder="Describe what this forum is about..." />
              </Textarea>
            </VStack>

            {/* Category Selector */}
            <VStack space="sm">
              <Text className="font-medium">Category *</Text>
              <Box className="flex-row flex-wrap">
                {categories.map((cat) => (
                  <Pressable
                    key={cat}
                    className={`px-3 py-2 rounded-full mr-2 mb-2 ${
                      category === cat ? "bg-blue-500" : "bg-slate-300"
                    }`}
                    onPress={() => setCategory(cat)}
                  >
                    <Text
                      className={`text-sm ${
                        category === cat ? "text-white" : "text-gray-300"
                      }`}
                    >
                      {cat}
                    </Text>
                  </Pressable>
                ))}
              </Box>
            </VStack>

            {/* Tags Input */}
            <VStack space="xs">
              <Text className="mb-2 font-medium">Tags</Text>
              <VStack space="2xs">
                <Input>
                  <InputField
                    placeholder="Add tags (comma separated)"
                    value={tags}
                    onChangeText={setTags}
                  />
                </Input>
                <Text className="text-gray-500 text-xs mt-1">
                  Tags help users find your forum
                </Text>
              </VStack>
            </VStack>
          </VStack>
        </Box>

        {/* Privacy Settings */}
        {/* <Box className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <Text className="text-lg font-bold text-gray-900 mb-4">
            Privacy Settings
          </Text>

          <Box className="flex-row items-center justify-between mb-4">
            <Box className="flex-row items-center">
              <Users size={20} color="#4F46E5" />
              <Text className="text-gray-900 ml-2">Public Forum</Text>
            </Box>
            <Pressable
              className={`w-12 h-6 rounded-full ${
                isPublic ? "bg-indigo-600" : "bg-gray-300"
              } justify-center`}
              onPress={() => setIsPublic(!isPublic)}
            >
              <Box
                className={`w-5 h-5 rounded-full bg-white ${
                  isPublic ? "ml-7" : "ml-0.5"
                }`}
              />
            </Pressable>
          </Box>

          <Text className="text-gray-600 text-sm">
            {isPublic
              ? "Anyone can join and participate in this forum"
              : "Only invited users can join this forum"}
          </Text>
        </Box> */}

        {/* Review Guidelines */}
        <Box className="bg-[#181818] rounded-xl shadow-sm p-4 mb-2">
          <Text className="text-lg font-bold mb-2">Review Guidelines</Text>
          <Text className="text-gray-300 text-sm mb-3">
            Set the standards for reviews in your forum:
          </Text>

          <Box className="flex-row items-center mb-2">
            <Star size={16} color="#FFD700" fill="#FFD700" />
            <Text className="text-gray-400 ml-2">Require star ratings</Text>
          </Box>
          <Box className="flex-row items-center mb-2">
            <Star size={16} color="#FFD700" fill="#FFD700" />
            <Text className="text-gray-400 ml-2">Require written reviews</Text>
          </Box>
          <Box className="flex-row items-center">
            <Star size={16} color="#FFD700" fill="#FFD700" />
            <Text className="text-gray-400 ml-2">Allow image uploads</Text>
          </Box>
        </Box>
      </ScrollView>

      {/* Create Button */}
      <Box className="px-2 pb-6">
        <Button onPress={handleCreateForum} size="lg">
          <ButtonText className="text-md">Create Forum</ButtonText>
        </Button>
      </Box>
    </Box>
  );
}
