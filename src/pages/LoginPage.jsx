// src/pages/LoginPage.jsx
import {
  Box,
  Button,
  Input,
  FormControl,
  FormLabel,
  Heading,
  VStack,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/home");
  };

  return (
    <Box
      h="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="gray.50"
    >
      <Box
        bg="white"
        p={8}
        rounded="xl"
        shadow="lg"
        w="sm"
      >
        <VStack spacing={4}>
          <Heading size="lg" color="blue.600">
            DMS Login
          </Heading>
          <FormControl>
            <FormLabel>Email</FormLabel>
            <Input type="email" placeholder="Enter email" />
          </FormControl>
          <FormControl>
            <FormLabel>Password</FormLabel>
            <Input type="password" placeholder="Enter password" />
          </FormControl>
          <Button colorScheme="blue" w="full" onClick={handleLogin}>
            Login
          </Button>
        </VStack>
      </Box>
    </Box>
  );
}
