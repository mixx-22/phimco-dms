// src/pages/AccountListPage.jsx
import {
  Box,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Badge,
  Button,
  HStack,
  useToast,
} from "@chakra-ui/react";

export default function AccountListPage() {
  const toast = useToast();

  const accounts = [
    { id: 1, name: "Admin User", role: "Administrator", status: "Active" },
    { id: 2, name: "HR Staff", role: "HR", status: "Active" },
    { id: 3, name: "Factory Supervisor", role: "Supervisor", status: "Inactive" },
  ];

  const handleDeactivate = (name) => {
    toast({
      title: `${name} has been deactivated.`,
      status: "warning",
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <Box p={8}>
      <Heading mb={6} color="blue.600">
        Account List
      </Heading>

      <Table variant="simple">
        <Thead bg="gray.100">
          <Tr>
            <Th>ID</Th>
            <Th>Name</Th>
            <Th>Role</Th>
            <Th>Status</Th>
            <Th textAlign="center">Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {accounts.map((user) => (
            <Tr key={user.id}>
              <Td>{user.id}</Td>
              <Td>{user.name}</Td>
              <Td>{user.role}</Td>
              <Td>
                <Badge
                  colorScheme={user.status === "Active" ? "green" : "red"}
                >
                  {user.status}
                </Badge>
              </Td>
              <Td textAlign="center">
                <HStack justify="center">
                  <Button
                    size="sm"
                    colorScheme="yellow"
                    onClick={() => handleDeactivate(user.name)}
                  >
                    Deactivate
                  </Button>
                </HStack>
              </Td>
            </Tr>
          ))}
        </Tbody>
      </Table>
    </Box>
  );
}
