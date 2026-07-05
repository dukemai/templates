export type UserRecord = {
  id: string;
  name: string;
  email: string;
  organization: string;
  role: "Admin" | "Member" | "Viewer";
  status: "Active" | "Invited" | "Suspended";
  joinedAt: string;
};

export const users: UserRecord[] = [
  {
    id: "usr_01",
    name: "Maya Chen",
    email: "maya@example.com",
    organization: "Northstar",
    role: "Admin",
    status: "Active",
    joinedAt: "2026-06-28",
  },
  {
    id: "usr_02",
    name: "Jon Bell",
    email: "jon@example.com",
    organization: "Paperplane",
    role: "Member",
    status: "Active",
    joinedAt: "2026-06-24",
  },
  {
    id: "usr_03",
    name: "Leila Haddad",
    email: "leila@example.com",
    organization: "Sora Labs",
    role: "Member",
    status: "Invited",
    joinedAt: "2026-06-21",
  },
  {
    id: "usr_04",
    name: "Noah Williams",
    email: "noah@example.com",
    organization: "Northstar",
    role: "Viewer",
    status: "Active",
    joinedAt: "2026-06-18",
  },
  {
    id: "usr_05",
    name: "Ava Lind",
    email: "ava@example.com",
    organization: "Kiteworks",
    role: "Admin",
    status: "Active",
    joinedAt: "2026-06-15",
  },
  {
    id: "usr_06",
    name: "Elias Berg",
    email: "elias@example.com",
    organization: "Sora Labs",
    role: "Member",
    status: "Suspended",
    joinedAt: "2026-06-11",
  },
  {
    id: "usr_07",
    name: "Zara Okafor",
    email: "zara@example.com",
    organization: "Fieldnote",
    role: "Member",
    status: "Active",
    joinedAt: "2026-06-07",
  },
  {
    id: "usr_08",
    name: "Theo Martin",
    email: "theo@example.com",
    organization: "Paperplane",
    role: "Viewer",
    status: "Active",
    joinedAt: "2026-06-03",
  },
  {
    id: "usr_09",
    name: "Amira Khan",
    email: "amira@example.com",
    organization: "Kiteworks",
    role: "Member",
    status: "Invited",
    joinedAt: "2026-05-29",
  },
  {
    id: "usr_10",
    name: "Felix Moreau",
    email: "felix@example.com",
    organization: "Fieldnote",
    role: "Member",
    status: "Active",
    joinedAt: "2026-05-25",
  },
  {
    id: "usr_11",
    name: "Sofia Rossi",
    email: "sofia@example.com",
    organization: "Northstar",
    role: "Viewer",
    status: "Active",
    joinedAt: "2026-05-18",
  },
  {
    id: "usr_12",
    name: "Owen Price",
    email: "owen@example.com",
    organization: "Sora Labs",
    role: "Member",
    status: "Active",
    joinedAt: "2026-05-14",
  },
];
