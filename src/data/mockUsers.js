// This is our fake database.
// In a real app, this data would be on a secure server.
// The password "test123" is "hashed" (scrambled) for security.
// We will just check the plain text "test123" for this example.

export const MOCK_USERS = [
  {
    id: 1,
    email: "user@example.com",
    password: "password123", // In a real app, this would be hashed!
    name: "Test User"
  },
  {
    id: 2,
    email: "admin@example.com",
    password: "admin",
    name: "Admin User"
  }
];