import React from "react";
import { Box } from "../ui/box";
import { Text } from "../ui/text";
import { Input, InputField } from "../ui/input";
import { Button, ButtonText } from "../ui/button";
import { VStack } from "../ui/vstack";
import { HStack } from "../ui/hstack";
import { Avatar, AvatarFallbackText, AvatarImage } from "../ui/avatar";
import { Send } from "lucide-react-native";

const Comment = ({ post }: { post: any }) => {
  return (
    <Box className="py-2 border-t bg-[#181719] px-3">
      {/* Existing Comments */}
      {post.comments.map((comment: any) => (
        <VStack key={comment.id} className="mb-2" space="2xs">
          <HStack className="items-center" space="sm">
            <Avatar size="sm">
              <AvatarFallbackText>Jane Doe</AvatarFallbackText>
              <AvatarImage
                source={{
                  uri: post.userAvatar,
                }}
              />
            </Avatar>
            <VStack
              className="bg-secondary-200 rounded-xl px-3 py-1 flex-1"
              space="xs"
            >
              <Text className="text-md font-semibold">{comment.username}</Text>
              <Text className="text-sm text-gray-300">{comment.text}</Text>
            </VStack>
          </HStack>
        </VStack>
      ))}

      {/* Add Comment */}
      <HStack className="items-center border-t pt-2 pb-1" space="md">
        <Input className="flex-1">
          <InputField
            placeholder="Add a comment..."
            value={post.newComment}
            onChangeText={(text) => {}}
          />
        </Input>
        <Button className="rounded-full p-2" onPress={() => {}}>
          <ButtonText>
            <Send />
          </ButtonText>
        </Button>
      </HStack>
    </Box>
  );
};

export default Comment;
