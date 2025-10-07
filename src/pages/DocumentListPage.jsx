// src/pages/DocumentListPage.jsx
import {
  Box,
  Heading,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  Button,
  HStack,
  useToast,
} from "@chakra-ui/react";

export default function DocumentListPage() {
  const toast = useToast();

  const documents = [
    { id: 1, name: "Safety Report.pdf", date: "2025-09-28", owner: "Admin" },
    { id: 2, name: "Employee Handbook.docx", date: "2025-09-15", owner: "HR" },
    { id: 3, name: "Production Logs.xlsx", date: "2025-09-05", owner: "Factory" },
  ];

  const handleDelete = (name) => {
    toast({
      title: `${name} deleted.`,
      status: "error",
      duration: 2000,
      isClosable: true,
    });
  };

  return (
    <Box p={8}>
      <Heading mb={6} color="blue.600">
        Document List
      </Heading>

      <Table variant="simple">
        <Thead bg="gray.100">
          <Tr>
            <Th>ID</Th>
            <Th>Document Name</Th>
            <Th>Date Uploaded</Th>
            <Th>Owner</Th>
            <Th textAlign="center">Actions</Th>
          </Tr>
        </Thead>
        <Tbody>
          {documents.map((doc) => (
            <Tr key={doc.id}>
              <Td>{doc.id}</Td>
              <Td>{doc.name}</Td>
              <Td>{doc.date}</Td>
              <Td>{doc.owner}</Td>
              <Td textAlign="center">
                <HStack justify="center" spacing={3}>
                  <Button size="sm" colorScheme="blue">
                    View
                  </Button>
                  <Button
                    size="sm"
                    colorScheme="red"
                    onClick={() => handleDelete(doc.name)}
                  >
                    Delete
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
