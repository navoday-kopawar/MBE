// Shared deployment helpers:
// 1. Designation/category exclusion rules (Requirement 9)
// 2. Default working location -> loc-01..loc-22 mapping (Requirements 1 & 3)

const EXCLUDED_KEYWORDS = [
  'manager',
  'operational executive',
  'hr executive',
  'supervisor',
  'driver',
  'electrician',
  'cobbler',
  'plate washing',
  'service boy',
  'plumber',
  'plumbing',
  'barber',
  'laundry',
];

/**
 * Returns true if an employee's designation or category is excluded from
 * working-location deployment (even when marked Present).
 */
export const isExcludedFromDeployment = (emp) => {
  if (!emp) return false;
  const designation = (emp.designation || '').trim().toLowerCase();
  const category = (emp.category || '').trim().toLowerCase();

  return EXCLUDED_KEYWORDS.some((kw) => {
    if (designation && (designation === kw || designation.includes(kw))) return true;
    if (category && (category === kw || category.includes(kw))) return true;
    return false;
  });
};

/**
 * Maps an employee's defaultLocation string to one of the working location IDs.
 * Checks canonical loc-01..loc-22 aliases first, then dynamically matches against locationsList.
 * Returns null when the employee has no assignable working location (e.g. 'Other', 'Not Defined', 'Not Assigned').
 */
export const resolveDefaultLocationId = (defaultLocation, locationsList = []) => {
  if (!defaultLocation) return null;
  const norm = defaultLocation.trim().toLowerCase().replace(/\s+/g, ' ');

  if (norm === 'jr canteen' || norm === 'junior canteen') return 'loc-01';
  if (norm === 'wm canteen') return 'loc-02';
  if (norm === 'gym+mc+wo' || norm === 'gym + wo + mc' || norm === 'gym + mc + wo') return 'loc-03';
  if (norm === 'jr block a' || norm === 'junior a') return 'loc-04';
  if (norm === 'b,c,d' || norm === 'jr block b, c, d' || norm === 'junior b' || norm === 'junior d') return 'loc-05';
  if (
    norm === '5,6,7' ||
    norm === 'jr block 5, 6, 7' ||
    norm === 'junior block 5' ||
    norm === 'junior block 6' ||
    norm === 'junior block 7'
  ) {
    return 'loc-06';
  }
  if (
    norm === '8,9,10' ||
    norm === 'jr block 8, 9, 10' ||
    norm === 'junior block 8' ||
    norm === 'junior block 10'
  ) {
    return 'loc-07';
  }
  if (norm === 'wm block' || norm === 'w/m block') return 'loc-08';
  if (norm === 'am block') return 'loc-09';
  if (norm === 'ladies block') return 'loc-10';
  if (norm === 'sr canteen' || norm === 'senior canteen') return 'loc-11';
  if (norm === 'sr b 1, 2' || norm === 'senior block 1 & 2') return 'loc-12';
  if (norm === '3, 4' || norm === 'sr b 3, 4' || norm === 'senior block 3 & 4') return 'loc-13';
  if (norm === '5, 6' || norm === 'sr b 5, 6' || norm === 'senior block 5 & 6') return 'loc-14';
  if (norm === '7, 8' || norm === 'sr b 7, 8' || norm === 'senior block 7 & 8') return 'loc-15';
  if (norm === '9, 11, 14' || norm === 'sr b 9, 11, 14' || norm === 'senior block 9, 11 & 14') return 'loc-16';
  if (norm === 'director' || norm === 'director block') return 'loc-17';
  if (norm === 'laundry' || norm === 'laundry (ironing)') return 'loc-18';
  if (norm === 'water supply') return 'loc-19';
  if (norm === 'garden') return 'loc-20';
  if (norm === 'general t & b' || norm === 'general t & w') return 'loc-21';
  if (norm === 'outside work' || norm === 'outer area') return 'loc-22';

  if (Array.isArray(locationsList) && locationsList.length > 0) {
    const matched = locationsList.find((loc) => {
      const d = (loc.displayName || '').trim().toLowerCase().replace(/\s+/g, ' ');
      const n = (loc.name || '').trim().toLowerCase().replace(/\s+/g, ' ');
      return d === norm || n === norm;
    });
    if (matched) return matched.id;
  }

  return null;
};

/**
 * Canonical 22 working location labels in exact required sequence.
 */
export const CANONICAL_LOCATION_LABELS = {
  'loc-01': 'Jr Canteen',
  'loc-02': 'WM Canteen',
  'loc-03': 'Gym+MC+WO',
  'loc-04': 'Jr Block A',
  'loc-05': 'B,C,D',
  'loc-06': '5,6,7',
  'loc-07': '8,9,10',
  'loc-08': 'WM Block',
  'loc-09': 'AM Block',
  'loc-10': 'Ladies Block',
  'loc-11': 'Sr Canteen',
  'loc-12': 'Sr B 1, 2',
  'loc-13': '3, 4',
  'loc-14': '5, 6',
  'loc-15': '7, 8',
  'loc-16': '9, 11, 14',
  'loc-17': 'Director',
  'loc-18': 'Laundry',
  'loc-19': 'Water Supply',
  'loc-20': 'Garden',
  'loc-21': 'General T & B',
  'loc-22': 'Outside Work',
};
