import React, { useState } from "react";
import { Box } from "../ui/box";
import { Text } from "../ui/text";
import { Pressable } from "../ui/pressable";
import { Send, Star } from "lucide-react-native";
import { HStack } from "../ui/hstack";
import { VStack } from "../ui/vstack";
import { Button, ButtonText } from "../ui/button";

const Rating = ({ post }: { post: any }) => {
  const [userRating, setUserRating] = useState<{ [key: string]: number }>({});
  const handleRating = (postId: string, rating: number) => {
    setUserRating((prev) => ({
      ...prev,
      [postId]: rating,
    }));
  };

  const renderRatingStars = (postId: string, currentRating: number) => {
    const stars = [];
    const userRatingValue = userRating[postId] || 0;

    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Pressable
          key={i}
          onPress={() => handleRating(postId, i)}
          className="p-1"
        >
          <Star
            size={20}
            color={i <= userRatingValue ? "#FFD700" : "#E5E7EB"}
            fill={i <= userRatingValue ? "#FFD700" : "none"}
          />
        </Pressable>
      );
    }

    return <Box className="flex-row mt-2">{stars}</Box>;
  };

  return (
    <VStack className="py-2 border-t px-3">
      <Text className="font-medium ml-1 text-lg">Revit this post</Text>
      <HStack className="justify-between">
        {renderRatingStars(post.id, post.rating)}
        <Button className="rounded-full p-2" onPress={() => {}}>
          <ButtonText>
            <Send />
          </ButtonText>
        </Button>
      </HStack>
    </VStack>
  );
};

export default Rating;
