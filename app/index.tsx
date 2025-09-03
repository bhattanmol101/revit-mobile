import React from "react";
import { Box } from "@/components/ui/box";
import { Text } from "@/components/ui/text";

import { Button, ButtonText } from "@/components/ui/button";
import { Link, useRouter } from "expo-router";
import { HStack } from "@/components/ui/hstack";
import { Input, InputField } from "@/components/ui/input";
import RevitLogo from "@/assets/logo/revit.svg";
import GoogleLogo from "@/assets/logo/google.svg";
import MainImage from "@/assets/images/main.svg";
import { VStack } from "@/components/ui/vstack";
import { LinkText } from "@/components/ui/link";
import { supabase } from "@/utils/supabase";

export default function App() {
  const router = useRouter();
  const [isInvalid, setIsInvalid] = React.useState(false);
  const [inputValue, setInputValue] = React.useState("");

  const handleSubmit = () => {
    router.push("/home");
  };

  const signIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email: "locoj23912@insfou.com",
      password: "locoj23912@insfou.com",
    });

    if (error) {
      console.log({
        success: false,
        error: error.message,
      });
    }

    console.log({
      success: true,
      error: "",
    });
  };

  const handleGoogleSignin = async () => {
    console.log("here 1");
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `https://localhost:8081/api/auth/callback`,
      },
    });

    console.log(data, error);
  };

  return (
    <Box className="bg-[#181719] h-[100vh]">
      <HStack className="h-full" space="md">
        <Box className="sm:flex flex-1 hidden">
          <MainImage />
        </Box>
        <Box className="flex flex-1 items-center justify-center">
          <Box className="w-96">
            <VStack space="md">
              <VStack space="md" className="pb-10 items-center justify-center">
                <RevitLogo height={80} width={80} />
                <Box className="items-center justify-center">
                  <Text size="2xl">
                    Welcome to{" "}
                    <Text bold="true" size="2xl">
                      Revit!
                    </Text>
                  </Text>
                  <Text className="bg-gradient-to-r from-[#FF705B] to-[#FFB457] bg-clip-text sm:text-transparent">
                    Review{" "}
                    <Text className="bg-gradient-to-r from-[#FF705B] to-[#FFB457] bg-clip-text sm:text-transparent">
                      Anything
                    </Text>
                  </Text>
                </Box>
              </VStack>
              <VStack space="xs">
                <Text>Email</Text>
                <Input>
                  <InputField
                    type="text"
                    placeholder="e.g. john.doe@aeradron.com"
                    value={inputValue}
                    onChangeText={(text) => setInputValue(text)}
                  />
                </Input>
              </VStack>
              <VStack space="xs">
                <Text>Password</Text>
                <Input>
                  <InputField
                    type="password"
                    placeholder="e.g. Sample@123"
                    value={inputValue}
                    onChangeText={(text) => setInputValue(text)}
                  />
                </Input>
              </VStack>
              <Button onPress={handleSubmit} className="mt-3">
                <ButtonText>Login</ButtonText>
              </Button>
              <Text className="text-center my-2" size="sm">
                -- OR --
              </Text>
              <Button variant="outline" onPress={handleGoogleSignin}>
                <ButtonText>Login with Google</ButtonText>
                <GoogleLogo height={20} width={20} />
              </Button>
              <HStack className="items-center justify-center mt-2">
                <Text size="sm">Dont have an account? </Text>
                <Link href="/signup">
                  <LinkText size="sm" bold="true">
                    Signup!
                  </LinkText>
                </Link>
              </HStack>
            </VStack>
          </Box>
        </Box>
      </HStack>
    </Box>
  );
}
