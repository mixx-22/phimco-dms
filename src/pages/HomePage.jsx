// src/pages/HomePage.jsx
import {
  Box,
  Heading,
  Text,
  VStack,
  SimpleGrid,
  Card,
  CardHeader,
  CardBody,
  Button,
  Divider,
} from "@chakra-ui/react";
import { useNavigate } from "react-router-dom";

export default function HomePage() {
  const navigate = useNavigate();

  return (
    <Box p={8}>
      <VStack spacing={6} align="start">
        <Heading color="blue.600">Welcome to Document Management System</Heading>
        <Text fontSize="lg" color="gray.600">
          Manage your company’s documents, accounts, and activities in one place.
        </Text>

        <Divider />

        <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={6} w="full">
          <Card shadow="md" p={4} rounded="xl">
            <CardHeader>
              <Heading size="md">Documents</Heading>
            </CardHeader>
            <CardBody>
              <Text mb={3}>View, upload, and manage all stored documents.</Text>
              <Button colorScheme="blue" onClick={() => navigate("/documents")}>
                Go to Documents
              </Button>
            </CardBody>
          </Card>

          <Card shadow="md" p={4} rounded="xl">
            <CardHeader>
              <Heading size="md">Accounts</Heading>
            </CardHeader>
            <CardBody>
              <Text mb={3}>Manage system user accounts and roles.</Text>
              <Button colorScheme="teal" onClick={() => navigate("/accounts")}>
                Go to Accounts
              </Button>
            </CardBody>
          </Card>
        </SimpleGrid>
      </VStack>
    </Box>
  );
}
