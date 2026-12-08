// Unified Employee Database for MAA BAMLESHWARI ENTERPRISES (MBE) & THRIVENI
// Exact Sequence: 151 total employees (MBE: 80 [EMP001–EMP080] + THRIVENI: 71 [EMP081–EMP151])
// gender: 'M' = Male, 'F' = Female
// stable: true = Yes (shows ★ next to name), false = No
// restDay: exact weekday or 'Day Not Provided' when unavailable

export const INITIAL_EMPLOYEES = [
  // ═══════════════════════════════════════════════════════════════════════════
  // PART 1: MBE – COMPLETE STAFF LIST (80 Employees)
  // ═══════════════════════════════════════════════════════════════════════════

  // ── 1. SEMI / GARDENER – MALE (15) ──────────────────────────────────────────
  { id: 'EMP001', name: 'Ankit Atram',             category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',           defaultLocation: 'Garden',              active: true },
  { id: 'EMP002', name: 'Mallesh Pulgam',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: false, restDay: 'Wednesday',        defaultLocation: 'Garden',              active: true },
  { id: 'EMP003', name: 'Dinesh Dhurke',           category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Other',               active: true },
  { id: 'EMP004', name: 'Pritam Atram',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Garden',              active: true },
  { id: 'EMP005', name: 'Balaji Meshram',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',         defaultLocation: 'Senior Block 3 & 4',  active: true },
  { id: 'EMP006', name: 'Bhimrao Dhurge',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Laundry',             active: true },
  { id: 'EMP007', name: 'Sanjay Urade',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Other',               active: true },
  { id: 'EMP008', name: 'Mahendra Sidam',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Other',               active: true },
  { id: 'EMP009', name: 'Shubham Dongare',         category: 'Semi/Gardener',      designation: 'Driver',             company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Driver',              active: true },
  { id: 'EMP010', name: 'Karan Mistri',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Other',               active: true },
  { id: 'EMP011', name: 'Prashant Nikode',         category: 'Semi/Gardener',      designation: 'Electrician',        company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',           defaultLocation: 'Electrification',     active: true },
  { id: 'EMP012', name: 'Satyanarayan Pulgam',     category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',         defaultLocation: 'Garden',              active: true },
  { id: 'EMP013', name: 'Mohan Bhandri',           category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',           defaultLocation: 'Other',               active: true },
  { id: 'EMP014', name: 'Rudraksh Kawale',         category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: false, restDay: 'Day Not Provided', defaultLocation: 'Other',               active: true },
  { id: 'EMP015', name: 'Nitin Tajne',             category: 'Semi/Gardener',      designation: 'Semi/Gardener',      company: 'MBE', gender: 'M', stable: false, restDay: 'Day Not Provided', defaultLocation: 'Outer Area',          active: true },

  // ── 2. COBBLER – MALE (4) ───────────────────────────────────────────────────
  { id: 'EMP016', name: 'Lakshman Talande',        category: 'Cobbler',            designation: 'Cobbler',            company: 'MBE', gender: 'M', stable: false, restDay: 'Wednesday',        defaultLocation: 'Cobbler',             active: true },
  { id: 'EMP017', name: 'Kishor Vedade',           category: 'Cobbler',            designation: 'Cobbler',            company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',         defaultLocation: 'Cobbler',             active: true },
  { id: 'EMP018', name: 'Shiram Talande',          category: 'Cobbler',            designation: 'Cobbler',            company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',           defaultLocation: 'Cobbler',             active: true },
  { id: 'EMP019', name: 'Prakash Veladi',          category: 'Cobbler',            designation: 'Cobbler',            company: 'MBE', gender: 'M', stable: false, restDay: 'Saturday',         defaultLocation: 'Cobbler',             active: true },

  // ── 3. HOUSEKEEPING – MALE (24) ─────────────────────────────────────────────
  { id: 'EMP020', name: 'Vijay Chandragiriwar',    category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Tuesday',          defaultLocation: 'Senior Block 9, 11 & 14', active: true },
  { id: 'EMP021', name: 'Kapil Ramteke',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Other',                   active: true },
  { id: 'EMP022', name: 'Swapnil Sonatkke',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',         defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP023', name: 'Ashok Pagadpalliwar',     category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Tuesday',          defaultLocation: 'Garden',                  active: true },
  { id: 'EMP024', name: 'Omprakash Ramteke',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP025', name: 'Sunil Dudhe',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Wednesday',        defaultLocation: 'Senior Block 5 & 6',      active: true },
  { id: 'EMP026', name: 'Indrajeet Bepari',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Tuesday',          defaultLocation: 'Laundry (Ironing)',       active: true },
  { id: 'EMP027', name: 'Hemant Mobhurle',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',         defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP028', name: 'Vyankatesh Marpakwar',    category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP029', name: 'Vinod Mohurle',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Saturday',         defaultLocation: 'AM Block',                active: true },
  { id: 'EMP030', name: 'Punesh Kambalwar',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP031', name: 'Ankush Deshpande',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP032', name: 'Munna Narrotie',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP033', name: 'Savaji Hedo',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP034', name: 'Ramesh Usendi',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',           defaultLocation: 'General T & W',           active: true },
  { id: 'EMP035', name: 'Ajay Rapanji',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Monday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP036', name: 'Nikesh Kangali',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',           defaultLocation: 'Other',                   active: true },
  { id: 'EMP037', name: 'Sachin Veladi',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Saturday',         defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP038', name: 'Dayakishor Kujur',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',           defaultLocation: 'General T & B',           active: true },
  { id: 'EMP039', name: 'Ritesh Portet',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP040', name: 'Tukaram Zode',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP041', name: 'Digambar Dongre',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',           defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP042', name: 'Akash Telami',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Day Not Provided', defaultLocation: 'Other',                   active: true },
  { id: 'EMP043', name: 'Rudraksha Kawale',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'M', stable: false, restDay: 'Day Not Provided', defaultLocation: 'Other',                   active: true },

  // ── 4. HOUSEKEEPING – FEMALE (29) ───────────────────────────────────────────
  { id: 'EMP044', name: 'Reshmabano Sheikh',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: true,  restDay: 'Sunday',           defaultLocation: 'GYM + WO + MC',           active: true },
  { id: 'EMP045', name: 'Mayuri Nikure',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Wednesday',        defaultLocation: 'Junior Block 6',          active: true },
  { id: 'EMP046', name: 'Pushpa Kodkantiwar',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Sunday',           defaultLocation: 'W/M Block',               active: true },
  { id: 'EMP047', name: 'Swati Boliwar',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',         defaultLocation: 'Senior Canteen',          active: true },
  { id: 'EMP048', name: 'Deepika Patre',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',          defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP049', name: 'Sangita Nikure',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',         defaultLocation: 'Junior Block 5',          active: true },
  { id: 'EMP050', name: 'Bebi Sidam',              category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: true,  restDay: 'Sunday',           defaultLocation: 'W/M Block',               active: true },
  { id: 'EMP051', name: 'Rajeshwari Eppawar',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',         defaultLocation: 'GYM + WO + MC',           active: true },
  { id: 'EMP052', name: 'Reena Pungati',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',          defaultLocation: 'Junior Block 10',         active: true },
  { id: 'EMP053', name: 'Manisha Kogilwar',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',          defaultLocation: 'Junior Block 7',          active: true },
  { id: 'EMP054', name: 'Laxmi Kasture',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Monday',           defaultLocation: 'Junior Canteen',          active: true },
  { id: 'EMP055', name: 'Seema Mistri',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',           defaultLocation: 'Junior Block 8',          active: true },
  { id: 'EMP056', name: 'Padma Marpakwar',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',         defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP057', name: 'Vandana Kumoti',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',         defaultLocation: 'Junior Block 7',          active: true },
  { id: 'EMP058', name: 'Roshni Barsagade',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Wednesday',        defaultLocation: 'Junior D',                active: true },
  { id: 'EMP059', name: 'Rajuka Palliwar',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',          defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP060', name: 'Teresa Barva',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',           defaultLocation: 'Junior A',                active: true },
  { id: 'EMP061', name: 'Lilabai Kurre',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',           defaultLocation: 'Junior B',                active: true },
  { id: 'EMP062', name: 'Gauri Vaidya',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Monday',           defaultLocation: 'Junior Canteen',          active: true },
  { id: 'EMP063', name: 'Sushila Pungati',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',         defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP064', name: 'Amita Ekka',              category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Monday',           defaultLocation: 'Junior D',                active: true },
  { id: 'EMP065', name: 'Chinakka Buggawar',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Wednesday',        defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP066', name: 'Bebi Gavade',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Monday',           defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP067', name: 'Pratiksha Kumbhare',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',         defaultLocation: 'AM Block',                active: true },
  { id: 'EMP068', name: 'Savita Mistri',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: true,  restDay: 'Sunday',           defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP069', name: 'Payal Rathod',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',         defaultLocation: 'GYM + WO + MC',           active: true },
  { id: 'EMP070', name: 'Archana Nekure',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Sunday',           defaultLocation: 'Director Block',          active: true },
  { id: 'EMP071', name: 'Neelima Bachhad',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',         defaultLocation: 'Not Defined',             active: true },
  { id: 'EMP072', name: 'Kanchan Meshram',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Day Not Provided', defaultLocation: 'Laundry',                 active: true },

  // ── 5. PLATE WASHING – FEMALE (8) ───────────────────────────────────────────
  { id: 'EMP073', name: 'Reena Surpam',            category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Not Defined', active: true },
  { id: 'EMP074', name: 'Priyanka Bhadke',         category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'Not Defined', active: true },
  { id: 'EMP075', name: 'Pushpa Soyam',            category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Not Defined', active: true },
  { id: 'EMP076', name: 'Leela Pave',              category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',  defaultLocation: 'Not Defined', active: true },
  { id: 'EMP077', name: 'Jayashree Soyam',         category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Sunday',    defaultLocation: 'Not Defined', active: true },
  { id: 'EMP078', name: 'Chhaya Mohurle',          category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Not Defined', active: true },
  { id: 'EMP079', name: 'Sarita Mohurle',          category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Not Defined', active: true },
  { id: 'EMP080', name: 'Gayabai Mohurle',         category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Not Defined', active: true },

  // ═══════════════════════════════════════════════════════════════════════════
  // PART 2: THRIVENI – COMPLETE STAFF LIST (71 Employees)
  // ═══════════════════════════════════════════════════════════════════════════

  // ── 1. ELECTRIFICATION – MALE (2) ───────────────────────────────────────────
  { id: 'EMP081', name: 'Anil Boliwar',            category: 'Electrification',     designation: 'Electrification',     company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Friday',    active: true },
  { id: 'EMP082', name: 'Sunil Bhordwaj',          category: 'Electrification',     designation: 'Electrification',     company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Sunday',    active: true },

  // ── 2. HOUSEKEEPING – FEMALE (16) ───────────────────────────────────────────
  { id: 'EMP083', name: 'Madhuri Khobare',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP084', name: 'Kalpana Kapate',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'Senior Block 1 & 2',      active: true },
  { id: 'EMP085', name: 'Sarita Gavhane',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Senior Block 3 & 4',      active: true },
  { id: 'EMP086', name: 'Archana Sonule',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'Senior Block 7 & 8',      active: true },
  { id: 'EMP087', name: 'Padma Dandikwar',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'AM Block',                active: true },
  { id: 'EMP088', name: 'Gita Mohurle',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Director Block',          active: true },
  { id: 'EMP089', name: 'Meena Pungati',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP090', name: 'Pratima Thakur',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Saturday',  defaultLocation: 'Senior Block 9, 11 & 14', active: true },
  { id: 'EMP091', name: 'Fulbai Toppo',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP092', name: 'Nanda Mohurle',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Senior Block 5 & 6',      active: true },
  { id: 'EMP093', name: 'Sarika Gurnule',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Senior Block 3 & 4',      active: true },
  { id: 'EMP094', name: 'Sushila Khese',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP095', name: 'Khulaso Toppo',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP096', name: 'Karmila Toppo',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Saturday',  defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP097', name: 'Jeenashree Toppo',        category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Sunday',    defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP098', name: 'Sunita Bada',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Senior Canteen',          active: true },

  // ── 3. PLUMBER – MALE (1) ───────────────────────────────────────────────────
  { id: 'EMP099', name: 'Maroti Naitam',           category: 'Plumber',             designation: 'Plumber',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Sunday',    active: true },

  // ── 4. SERVICE BOY – MALE (2) ───────────────────────────────────────────────
  { id: 'EMP100', name: 'Vijay Gota',              category: 'Service Boy',         designation: 'Service Boy',         company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Saturday',  active: true },
  { id: 'EMP101', name: 'Lokesh Wadke',            category: 'Service Boy',         designation: 'Service Boy',         company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Saturday',  active: true },

  // ── 5. PLUMBER – MALE (2) ───────────────────────────────────────────────────
  { id: 'EMP102', name: 'Sandip Lengure',          category: 'Plumber',             designation: 'Plumber',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Tuesday',   active: true },
  { id: 'EMP103', name: 'Rakesh Alam',             category: 'Plumber',             designation: 'Plumber',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Wednesday', active: true },

  // ── 6. HOUSEKEEPING – FEMALE (4) ────────────────────────────────────────────
  { id: 'EMP104', name: 'Jyoti Chopadandliwar',    category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP105', name: 'Jijja Chenurwar',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP106', name: 'Pushpa Chandragiriwar',   category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'Not Assigned',            active: true },
  { id: 'EMP107', name: 'Vanita Chandragoniwar',   category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Not Assigned',            active: true },

  // ── 7. HOUSEKEEPING – MALE (5) ──────────────────────────────────────────────
  { id: 'EMP108', name: 'Dnyaneshwar Khobare',     category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Monday',    defaultLocation: 'Senior Block 5 & 6',      active: true },
  { id: 'EMP109', name: 'Pankaj Chintalwar',       category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Wednesday', defaultLocation: 'Garden',                  active: true },
  { id: 'EMP110', name: 'Gautam Barsagade',        category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'Director Block',          active: true },
  { id: 'EMP111', name: 'Mayur Tikle',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Tuesday',   defaultLocation: 'AM Block',                active: true },
  { id: 'EMP112', name: 'Vicky Tajirwar',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Friday',    defaultLocation: 'Senior Block 9, 11 & 14', active: true },

  // ── 8. COBBLER – MALE (3) ───────────────────────────────────────────────────
  { id: 'EMP113', name: 'Raju Ade',                category: 'Cobbler',             designation: 'Cobbler',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Monday',    active: true },
  { id: 'EMP114', name: 'Suresh Mohurle',          category: 'Cobbler',             designation: 'Cobbler',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Tuesday',   active: true },
  { id: 'EMP115', name: 'Rambali Das',             category: 'Cobbler',             designation: 'Cobbler',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Tuesday',   active: true },

  // ── 9. BARBER – MALE (2) ────────────────────────────────────────────────────
  { id: 'EMP116', name: 'Rajesh Sharma',           category: 'Barber',              designation: 'Barber',              company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Monday',    active: true },
  { id: 'EMP117', name: 'Mallesh Yengandhalwar',   category: 'Barber',              designation: 'Barber',              company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Thursday',  active: true },

  // ── 10. LAUNDRY – MALE (6) ──────────────────────────────────────────────────
  { id: 'EMP118', name: 'Sujal Bepari',            category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Saturday',  active: true },
  { id: 'EMP119', name: 'Suraj Bhadke',            category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Wednesday', active: true },
  { id: 'EMP120', name: 'Vilas Gedam',             category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Tuesday',   active: true },
  { id: 'EMP121', name: 'Rajendra Yengantiwar',    category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Friday',    active: true },
  { id: 'EMP122', name: 'Tulsiram Velda',          category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Monday',    active: true },
  { id: 'EMP123', name: 'Ashok Madavi',            category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Sunday',    active: true },

  // ── 11. LAUNDRY – FEMALE (1) ────────────────────────────────────────────────
  { id: 'EMP124', name: 'Savita Bachhar',          category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Saturday',  active: true },

  // ── 12. LAUNDRY – MALE (1) ──────────────────────────────────────────────────
  { id: 'EMP125', name: 'Dilip Zade',              category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Sunday',    active: true },

  // ── 13. HOUSEKEEPING – MALE (4) ─────────────────────────────────────────────
  { id: 'EMP126', name: 'Pravin Ramteke',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Saturday',  defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP127', name: 'Rohit Naroti',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Saturday',  defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP128', name: 'Amit Tando',              category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Wednesday', defaultLocation: 'Junior Canteen',          active: true },
  { id: 'EMP129', name: 'Gajanan Hajare',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Monday',    defaultLocation: 'Water Supply',            active: true },

  // ── 14. HOUSEKEEPING – FEMALE (4) ───────────────────────────────────────────
  { id: 'EMP130', name: 'Sujata Minj',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'AM Block',                active: true },
  { id: 'EMP131', name: 'Bukali Gota',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'AM Block',                active: true },
  { id: 'EMP132', name: 'Vachhala Gawade',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Senior Canteen',          active: true },
  { id: 'EMP133', name: 'Savitra Gawade',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Senior Canteen',          active: true },

  // ── 15. HOUSEKEEPING – MALE (7) ─────────────────────────────────────────────
  { id: 'EMP134', name: 'Shankar Atram',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Thursday',  defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP135', name: 'Gonglu Gota',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Tuesday',   defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP136', name: 'Tode Kiranga',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Wednesday', defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP137', name: 'Magesh Velda',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Friday',    defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP138', name: 'Ganesh Atram',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP139', name: 'Ramsu Halami',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Tuesday',   defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP140', name: 'Manoj Lekami',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },

  // ── 16. HOUSEKEEPING – FEMALE (1) ───────────────────────────────────────────
  { id: 'EMP141', name: 'Manjusha Gurnule',        category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Senior Block 9, 11 & 14', active: true },

  // ── 17. HOUSEKEEPING – MALE (1) ─────────────────────────────────────────────
  { id: 'EMP142', name: 'Ramesh Mattami',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Saturday',  defaultLocation: 'Junior Canteen',          active: true },

  // ── 18. HOUSEKEEPING – FEMALE (1) ───────────────────────────────────────────
  { id: 'EMP143', name: 'Aruna Yengantiwar',       category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'Director Block',          active: true },

  // ── 19. GARDENER – MALE (1) ─────────────────────────────────────────────────
  { id: 'EMP144', name: 'Subburam N.',             category: 'Gardener',            designation: 'Gardener',            company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Sunday',    active: true },

  // ── 20. HOUSEKEEPING – MALE (1) ─────────────────────────────────────────────
  { id: 'EMP145', name: 'Shivaji Kiranga',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Thursday',  defaultLocation: 'Outer Area',              active: true },

  // ── 21. HOUSEKEEPING – FEMALE (1) ───────────────────────────────────────────
  { id: 'EMP146', name: 'Lilabai Jannamwar',       category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Ladies Block',            active: true },

  // ── 22. HOUSEKEEPING – MALE (2) ─────────────────────────────────────────────
  { id: 'EMP147', name: 'Bandu Mattami',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Tuesday',   defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP148', name: 'Rajesh Halami',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Monday',    defaultLocation: 'Outer Area',              active: true },

  // ── 23. HOUSEKEEPING – FEMALE (1) ───────────────────────────────────────────
  { id: 'EMP149', name: 'Rambati Durge',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'Laundry',                 active: true },

  // ── 24. HOUSEKEEPING – MALE (1) ─────────────────────────────────────────────
  { id: 'EMP150', name: 'Anil Das',                category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', stable: false, restDay: 'Monday',    defaultLocation: 'Cobbler Section',         active: true },

  // ── 25. HOUSEKEEPING – FEMALE (1) ───────────────────────────────────────────
  { id: 'EMP151', name: 'Latabai Wankar',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Gym + WO + MC',           active: true },
];
