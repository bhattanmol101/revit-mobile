import React from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";
import { FlashList } from "@shopify/flash-list";
import PostCard from "@/components/post/card";
import { Fab, FabIcon, FabLabel } from "@/components/ui/fab";
import { AddIcon } from "@/components/ui/icon";
import { useRouter } from "expo-router";

const Home = () => {
  const data = [1, 2, 3, 4, 5, 6, 7, 8];
  const router = useRouter();
  return (
    <Box className="flex-1">
      <FlashList
        className="bg-black"
        renderItem={({ item }) => {
          return <PostCard key={item} />;
        }}
        data={data}
      />
      <Fab
        className="bg-blue-500"
        placement="bottom right"
        isHovered={false}
        isDisabled={false}
        isPressed={false}
        onPress={() => router.push("/home/create")}
      >
        <FabIcon color="white" as={AddIcon} />
        <FabLabel className="text-white">Create</FabLabel>
      </Fab>
    </Box>
  );
};

export default Home;
