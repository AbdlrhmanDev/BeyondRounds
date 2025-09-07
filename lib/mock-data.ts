export const mockCities = ["Berlin", "Hamburg", "Munich", "Frankfurt", "Cologne", "Stuttgart", "Düsseldorf", "Leipzig"]

export const mockSpecialties = [
  "Cardiology",
  "Emergency Medicine",
  "Pediatrics",
  "Surgery",
  "Internal Medicine",
  "Radiology",
  "Anesthesiology",
  "Psychiatry",
  "Dermatology",
  "Orthopedics",
  "Neurology",
  "Oncology",
  "Family Medicine",
  "Pathology",
  "Ophthalmology",
]

export const mockInterests = [
  "Sports",
  "Music",
  "Arts",
  "Food & Dining",
  "Travel",
  "Entrepreneurship",
  "Photography",
  "Reading",
  "Hiking",
  "Cycling",
  "Cooking",
  "Wine Tasting",
  "Theater",
  "Museums",
  "Fitness",
  "Yoga",
  "Dancing",
  "Gaming",
]

export const mockFandoms = ["Real Madrid", "Barcelona", "Bayern Munich", "Liverpool", "PSG", "Not into football"]

export const mockSocialPreferences = ["Dinner", "Coffee", "Walk", "Sport", "Cultural Events", "Outdoor Activities"]

export const mockTimePreferences = ["Morning (8-12)", "Afternoon (12-18)", "Evening (18-22)"]

export const mockUsers = [
  {
    id: "1",
    firstName: "Sarah",
    specialty: "Cardiology",
    city: "Berlin",
    interests: ["Sports", "Travel", "Food & Dining"],
    avatar: "/doctor-woman.png",
  },
  {
    id: "2",
    firstName: "Michael",
    specialty: "Emergency Medicine",
    city: "Berlin",
    interests: ["Music", "Hiking", "Photography"],
    avatar: "/doctor-man.png",
  },
  {
    id: "3",
    firstName: "Lisa",
    specialty: "Pediatrics",
    city: "Munich",
    interests: ["Arts", "Reading", "Yoga"],
    avatar: "/doctor-woman-2.jpg",
  },
]

export const mockGroups = [
  {
    id: "group-1",
    theme: "Food Enthusiasts",
    city: "Berlin",
    members: mockUsers.slice(0, 3),
    status: "active",
    createdAt: new Date("2024-01-15"),
  },
]

export const mockMessages = [
  {
    id: "1",
    groupId: "group-1",
    userId: "1",
    content: "Hey everyone! Excited to meet you all this weekend.",
    createdAt: new Date("2024-01-20T10:00:00"),
    user: mockUsers[0],
  },
  {
    id: "2",
    groupId: "group-1",
    userId: "2",
    content: "Same here! I found a great restaurant we could try.",
    createdAt: new Date("2024-01-20T10:15:00"),
    user: mockUsers[1],
  },
  {
    id: "3",
    groupId: "group-1",
    userId: "3",
    content: "Perfect! What type of cuisine? I'm pretty flexible with food choices.",
    createdAt: new Date("2024-01-20T10:30:00"),
    user: mockUsers[2],
  },
  {
    id: "4",
    groupId: "group-1",
    userId: "1",
    content: "How about that new Italian place in Mitte? I heard great things about it.",
    createdAt: new Date("2024-01-20T11:00:00"),
    user: mockUsers[0],
  },
  {
    id: "5",
    groupId: "group-1",
    userId: "2",
    content: "Sounds good to me! Should we make a reservation for Saturday evening?",
    createdAt: new Date("2024-01-20T11:15:00"),
    user: mockUsers[1],
  },
]

export const mockAuthUsers = [
  {
    id: "1",
    email: "sarah.johnson@hospital.com",
    password: "password123",
    first_name: "Sarah",
    last_name: "Johnson",
    specialty: "Cardiology",
    city: "Berlin",
    interests: ["Sports", "Travel", "Food & Dining"],
    avatar_url: "/doctor-woman.png",
    verification_status: "approved",
    onboarding_completed: true,
    role: "user",
  },
  {
    id: "2",
    email: "lisa.weber@medical.com",
    password: "password123",
    first_name: "Lisa",
    last_name: "Weber",
    specialty: "Pediatrics",
    city: "Munich",
    interests: ["Arts", "Reading", "Yoga"],
    avatar_url: "/doctor-woman-2.jpg",
    verification_status: "pending",
    onboarding_completed: false,
    role: "user",
  },
  {
    id: "3",
    email: "new.doctor@hospital.com",
    password: "password123",
    first_name: "Michael",
    last_name: "Schmidt",
    specialty: "Emergency Medicine",
    city: "Hamburg",
    interests: ["Music", "Hiking", "Photography"],
    avatar_url: "/doctor-man.png",
    verification_status: "approved",
    onboarding_completed: false,
    role: "user",
  },
  {
    id: "4",
    email: "admin@beyondrounds.com",
    password: "admin123",
    first_name: "Admin",
    last_name: "User",
    specialty: "Administration",
    city: "Berlin",
    interests: ["Management", "Healthcare"],
    avatar_url: "/placeholder.svg?height=40&width=40",
    verification_status: "approved",
    onboarding_completed: true,
    role: "admin",
  },
]

export const mockLoginScenarios = {
  approvedUser: { email: "sarah.johnson@hospital.com", password: "password123" },
  pendingVerification: { email: "lisa.weber@medical.com", password: "password123" },
  needsOnboarding: { email: "new.doctor@hospital.com", password: "password123" },
  admin: { email: "admin@beyondrounds.com", password: "admin123" },
}
