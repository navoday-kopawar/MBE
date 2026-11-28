// Default 22 Working Locations for MAA BAMLESHWARI ENTERPRISES (MBE)
// Structured across the 7 mandatory categories:
// 1. Junior Facilities (3)
// 2. Junior Blocks (4)
// 3. Other Blocks (3)
// 4. Senior Facilities (1)
// 5. Senior Blocks (5)
// 6. Administration (1)
// 7. Other Departments (5)
// Total = 22 locations

export const LOCATION_GROUPS = [
  { id: "grp-jr-fac", name: "Junior Facilities", order: 1 },
  { id: "grp-jr-blk", name: "Junior Blocks", order: 2 },
  { id: "grp-oth-blk", name: "Other Blocks", order: 3 },
  { id: "grp-sr-fac", name: "Senior Facilities", order: 4 },
  { id: "grp-sr-blk", name: "Senior Blocks", order: 5 },
  { id: "grp-admin", name: "Administration", order: 6 },
  { id: "grp-oth-dept", name: "Other Departments", order: 7 },
];

export const INITIAL_LOCATIONS = [
  // Junior Facilities
  {
    id: "loc-01",
    name: "Jr Canteen",
    displayName: "Jr Canteen",
    groupId: "grp-jr-fac",
    groupName: "Junior Facilities",
    order: 1,
    capacity: null,
    active: true,
  },
  {
    id: "loc-02",
    name: "WM Canteen",
    displayName: "WM Canteen",
    groupId: "grp-jr-fac",
    groupName: "Junior Facilities",
    order: 2,
    capacity: null,
    active: true,
  },
  {
    id: "loc-03",
    name: "Gym + MC + WO",
    displayName: "Gym + MC + WO",
    groupId: "grp-jr-fac",
    groupName: "Junior Facilities",
    order: 3,
    capacity: null,
    active: true,
  },

  // Junior Blocks
  {
    id: "loc-04",
    name: "Jr Block A",
    displayName: "Jr Block A",
    groupId: "grp-jr-blk",
    groupName: "Junior Blocks",
    order: 4,
    capacity: null,
    active: true,
  },
  {
    id: "loc-05",
    name: "Jr Block B, C, D",
    displayName: "B, C, D",
    prefix: "Jr Block",
    groupId: "grp-jr-blk",
    groupName: "Junior Blocks",
    order: 5,
    capacity: null,
    active: true,
  },
  {
    id: "loc-06",
    name: "Jr Block 5, 6, 7",
    displayName: "5, 6, 7",
    prefix: "Jr Block",
    groupId: "grp-jr-blk",
    groupName: "Junior Blocks",
    order: 6,
    capacity: null,
    active: true,
  },
  {
    id: "loc-07",
    name: "Jr Block 8, 9, 10",
    displayName: "8, 9, 10",
    prefix: "Jr Block",
    groupId: "grp-jr-blk",
    groupName: "Junior Blocks",
    order: 7,
    capacity: null,
    active: true,
  },

  // Other Blocks
  {
    id: "loc-08",
    name: "WM Block",
    displayName: "WM Block",
    groupId: "grp-oth-blk",
    groupName: "Other Blocks",
    order: 8,
    capacity: null,
    active: true,
  },
  {
    id: "loc-09",
    name: "AM Block",
    displayName: "AM Block",
    groupId: "grp-oth-blk",
    groupName: "Other Blocks",
    order: 9,
    capacity: null,
    active: true,
  },
  {
    id: "loc-10",
    name: "Ladies Block",
    displayName: "Ladies Block",
    groupId: "grp-oth-blk",
    groupName: "Other Blocks",
    order: 10,
    capacity: null,
    active: true,
  },

  // Senior Facilities
  {
    id: "loc-11",
    name: "Sr Canteen",
    displayName: "Sr Canteen",
    groupId: "grp-sr-fac",
    groupName: "Senior Facilities",
    order: 11,
    capacity: null,
    active: true,
  },

  // Senior Blocks
  {
    id: "loc-12",
    name: "Sr B 1, 2",
    displayName: "Sr B 1, 2",
    groupId: "grp-sr-blk",
    groupName: "Senior Blocks",
    order: 12,
    capacity: null,
    active: true,
  },
  {
    id: "loc-13",
    name: "Sr B 3, 4",
    displayName: "3, 4",
    prefix: "Sr B",
    groupId: "grp-sr-blk",
    groupName: "Senior Blocks",
    order: 13,
    capacity: null,
    active: true,
  },
  {
    id: "loc-14",
    name: "Sr B 5, 6",
    displayName: "5, 6",
    prefix: "Sr B",
    groupId: "grp-sr-blk",
    groupName: "Senior Blocks",
    order: 14,
    capacity: null,
    active: true,
  },
  {
    id: "loc-15",
    name: "Sr B 7, 8",
    displayName: "7, 8",
    prefix: "Sr B",
    groupId: "grp-sr-blk",
    groupName: "Senior Blocks",
    order: 15,
    capacity: null,
    active: true,
  },
  {
    id: "loc-16",
    name: "Sr B 9, 11, 14",
    displayName: "9, 11, 14",
    prefix: "Sr B",
    groupId: "grp-sr-blk",
    groupName: "Senior Blocks",
    order: 16,
    capacity: null,
    active: true,
  },

  // Administration
  {
    id: "loc-17",
    name: "Director",
    displayName: "Director",
    groupId: "grp-admin",
    groupName: "Administration",
    order: 17,
    capacity: null,
    active: true,
  },

  // Other Departments
  {
    id: "loc-18",
    name: "Laundry",
    displayName: "Laundry",
    groupId: "grp-oth-dept",
    groupName: "Other Departments",
    order: 18,
    capacity: null,
    active: true,
  },
  {
    id: "loc-19",
    name: "Water Supply",
    displayName: "Water Supply",
    groupId: "grp-oth-dept",
    groupName: "Other Departments",
    order: 19,
    capacity: null,
    active: true,
  },
  {
    id: "loc-20",
    name: "Garden",
    displayName: "Garden",
    groupId: "grp-oth-dept",
    groupName: "Other Departments",
    order: 20,
    capacity: null,
    active: true,
  },
  {
    id: "loc-21",
    name: "General T & B",
    displayName: "General T & B",
    groupId: "grp-oth-dept",
    groupName: "Other Departments",
    order: 21,
    capacity: null,
    active: true,
  },
  {
    id: "loc-22",
    name: "Outside Work",
    displayName: "Outside Work",
    groupId: "grp-oth-dept",
    groupName: "Other Departments",
    order: 22,
    capacity: null,
    active: true,
  },
];

