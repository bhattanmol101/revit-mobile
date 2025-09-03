import { Star, Users } from "lucide-react-native";
import { Box } from "../ui/box";
import { Image } from "../ui/image";
import { Pressable } from "../ui/pressable";
import { Text } from "../ui/text";
import { HStack } from "../ui/hstack";

const ForumCard = ({ forum }: { forum: any }) => {
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          size={16}
          color={i <= rating ? "#FFD700" : "#E5E7EB"}
          fill={i <= rating ? "#FFD700" : "none"}
        />
      );
    }
    return <Box className="flex-row">{stars}</Box>;
  };

  return (
    <Pressable className="bg-[#181818] rounded-xl shadow-sm my-0.5 overflow-hidden">
      {forum.image && (
        <Image
          source={{ uri: forum.image }}
          className="w-full h-80"
          alt="forum image"
        />
      )}
      <Box className="p-4">
        <Box className="flex-row justify-between items-start">
          <Box className="flex-1">
            <Text className="font-bold text-lg text-white">{forum.title}</Text>
            <Text className="text-gray-300 mt-1 text-sm">
              {forum.description}
            </Text>
          </Box>
          <Box className="bg-indigo-100 px-2 py-1 rounded-full ml-2">
            <Text className="text-indigo-800 text-xs font-medium">
              {forum.category}
            </Text>
          </Box>
        </Box>

        <Box className="flex-row mt-3 items-center">
          <Users size={16} color="#9ca3af" />
          <Text className="text-gray-400 text-sm ml-1">
            {forum.participants} participants
          </Text>
          <Text className="text-gray-400 mx-2">•</Text>
          <Text className="text-gray-400 text-sm">{forum.posts} posts</Text>
        </Box>

        <HStack className="justify-between items-center mt-4">
          <HStack className=" items-center">
            {renderStars(forum.rating)}
            <Text className="text-gray-300 text-sm ml-1 mt-1">
              {forum.rating}
            </Text>
          </HStack>
          <Text className="text-gray-300 text-sm" bold="true">
            by {forum.creator}
          </Text>
        </HStack>
      </Box>
    </Pressable>
  );
};

export default ForumCard;
