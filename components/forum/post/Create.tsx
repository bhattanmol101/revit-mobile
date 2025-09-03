import React, { useState } from "react";
import { ScrollView, Alert, Dimensions } from "react-native";
import { Star, Image as ImageIcon, Send, X } from "lucide-react-native";
import { Pressable } from "@/components/ui/pressable";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { Image } from "@/components/ui/image";
import { VStack } from "@/components/ui/vstack";
import { Input, InputField } from "@/components/ui/input";
import { Textarea, TextareaInput } from "@/components/ui/textarea";
import { Button, ButtonText } from "@/components/ui/button";

const CreateForumPost = () => {
  const [rating, setRating] = useState(0);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [selectedForum, setSelectedForum] = useState(
    "Best Coffee Shops in NYC"
  );
  const [imageUri, setImageUri] = useState<string | null>(null);

  // Mock data for forums
  const forums = [
    "Best Coffee Shops in NYC",
    "Smartphone Reviews 2023",
    "Fitness Apps Comparison",
    "Travel Destinations",
    "Restaurant Reviews",
  ];

  // Screen width for image sizing
  const screenWidth = Dimensions.get("window").width;

  const handleStarPress = (starIndex: number) => {
    setRating(starIndex);
  };

  const handleCreateReview = () => {
    if (rating === 0) {
      Alert.alert("Error", "Please provide a rating");
      return;
    }

    if (!title.trim()) {
      Alert.alert("Error", "Please enter a title for your review");
      return;
    }

    if (!content.trim()) {
      Alert.alert("Error", "Please write your review content");
      return;
    }

    Alert.alert(
      "Review Posted!",
      "Your review has been successfully posted. Thank you for your contribution!",
      [{ text: "OK", onPress: () => console.log("Review created") }]
    );
  };

  const renderStars = (interactive: boolean = true) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Pressable
          key={i}
          onPress={() => interactive && handleStarPress(i)}
          disabled={!interactive}
          className="mr-1"
        >
          <Star
            size={32}
            color={i <= rating ? "#FFD700" : "#E5E7EB"}
            fill={i <= rating ? "#FFD700" : "none"}
          />
        </Pressable>
      );
    }
    return <Box className="flex-row">{stars}</Box>;
  };

  return (
    <Box className="flex-1">
      <ScrollView className="flex-1 px-2 py-1">
        {/* Review Image Section */}
        <Box className="bg-[#181719] rounded-xl shadow-sm p-4 mb-2">
          <Box className="flex-row items-center mb-3">
            <ImageIcon size={20} color="#1d4ed8" />
            <Text className="text-lg font-bold ml-2">Review Image</Text>
          </Box>

          {imageUri ? (
            <Box className="relative">
              <Image
                source={{ uri: imageUri }}
                style={{ width: screenWidth - 48, height: 900 }}
                className="rounded-lg"
                resizeMode="cover"
              />
              <Pressable
                className="absolute top-2 right-2 bg-error-500 rounded-full p-1"
                onPress={() => setImageUri(null)}
              >
                <X size={14} color="white" />
              </Pressable>
            </Box>
          ) : (
            <Pressable
              className="border-2 border-dashed border-gray-200 rounded-xl h-48 items-center justify-center"
              onPress={() => {
                // In a real app, this would open the image picker
                // For demo purposes, we'll use a placeholder image
                setImageUri(
                  "https://images.unsplash.com/photo-1517340073101-289191978ae8?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MzR8fDMlMjBncmFwaGljc3xlbnwwfHwwfHx8MA%3D%3D"
                );
              }}
            >
              <ImageIcon size={48} color="#d1d5db" />
              <Text className="text-gray-300 mt-2">Tap to upload image</Text>
            </Pressable>
          )}
        </Box>

        {/* Review Rating Section */}
        <Box className="bg-[#181719] rounded-xl shadow-sm p-4 mb-2">
          <Text className="text-lg font-bold mb-4">Your Rating</Text>
          <Box className="items-center">
            {renderStars()}
            <Text className="text-gray-300 mt-2">
              {rating === 0
                ? "Select a rating"
                : `${rating} star${rating > 1 ? "s" : ""}`}
            </Text>
          </Box>
        </Box>

        {/* Review Details Section */}
        <Box className="bg-[#181719] rounded-xl shadow-sm p-4 mb-2">
          <Text className="text-lg font-bold mb-4">Review Details</Text>

          {/* Title Input */}
          <VStack space="lg">
            <VStack space="xs">
              <Text className="font-medium">Review Title *</Text>
              <Input>
                <InputField
                  placeholder="Give your review a title"
                  value={title}
                  onChangeText={setTitle}
                />
              </Input>
            </VStack>

            {/* Content Input */}
            <VStack space="xs">
              <Text className="font-medium">Review Content *</Text>
              <Textarea isReadOnly={false} isInvalid={false} isDisabled={false}>
                <TextareaInput placeholder="Share your experince..." />
              </Textarea>
            </VStack>
          </VStack>
        </Box>
      </ScrollView>

      {/* Post Button */}
      <Box className="px-4 pb-6">
        <Button onPress={handleCreateReview} size="lg">
          <Send size={20} />
          <ButtonText className="text-md">Post Review</ButtonText>
        </Button>
      </Box>
    </Box>
  );
};

export default CreateForumPost;
