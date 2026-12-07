// Unified Employee Database for MAA BAMLESHWARI ENTERPRISES (MBE) & THRIVENI
// Total: 162 employees (87 MBE + 75 THRIVENI) in exact attendance sequence.
// MBE: 7 Managers/Supervisors + 73 existing updated with defaultLocation + 7 new additions = 87 MBE.
// THRIVENI: 71 updated from latest staff & default location list + 4 preserved existing = 75 THRIVENI.
// gender: 'M' = Male, 'F' = Female
// stable: true = Yes (shows ★ next to name), false = No

export const INITIAL_EMPLOYEES = [
  // ═══════════════════════════════════════════════════════════════════════════
  // COMPANY 1: MBE (87 Employees)
  // ═══════════════════════════════════════════════════════════════════════════

  // ── A. MANAGERS (Male) ─────────────────────────────────────────────────────
  { id: 'EMP001', name: 'Satish Sonatakke',       category: 'Manager',            designation: 'Manager',               company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP002', name: 'Chetan Meshram',          category: 'Manager',            designation: 'Operational Executive', company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP003', name: 'Satish Nimbarte',         category: 'Manager',            designation: 'HR Executive',          company: 'MBE', gender: 'M', stable: true,  active: true },

  // ── B. SUPERVISORS (Male) ───────────────────────────────────────────────────
  { id: 'EMP004', name: 'Nikhil Gongale',          category: 'Supervisor',         designation: 'Supervisor',            company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP005', name: 'Navoday Kopawar',         category: 'Supervisor',         designation: 'Supervisor',            company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP006', name: 'Kamlesh Nagdeote',        category: 'Supervisor',         designation: 'Supervisor',            company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP007', name: 'Dinesh Bhoyar',           category: 'Supervisor',         designation: 'Supervisor',            company: 'MBE', gender: 'M', stable: true,  active: true },

  // ── C. SEMI / GARDENER (Male) ───────────────────────────────────────────────
  { id: 'EMP008', name: 'Ankit Atram',             category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',    defaultLocation: 'Garden',              active: true },
  { id: 'EMP009', name: 'Mallesh Pulgam',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: false, restDay: 'Wednesday', defaultLocation: 'Garden',              active: true },
  { id: 'EMP010', name: 'Dinesh Dhurke',           category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Other',               active: true },
  { id: 'EMP011', name: 'Pritam Atram',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Garden',              active: true },
  { id: 'EMP012', name: 'Balaji Meshram',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',  defaultLocation: 'Senior Block 3 & 4',  active: true },
  { id: 'EMP013', name: 'Bhimrao Dhurge',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Laundry',             active: true },
  { id: 'EMP014', name: 'Sanjay Urade',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Other',               active: true },
  { id: 'EMP015', name: 'Mahendra Sidam',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Other',               active: true },
  { id: 'EMP016', name: 'Shubham Dongare',         category: 'Semi/Gardener',      designation: 'Driver',                company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Driver',              active: true },
  { id: 'EMP017', name: 'Karan Mistri',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Other',               active: true },
  { id: 'EMP018', name: 'Prashant Nikode',         category: 'Semi/Gardener',      designation: 'Electrician',           company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'Electrification',     active: true },

  // ── D. COBBLER (Male) ───────────────────────────────────────────────────────
  { id: 'EMP019', name: 'Lakshman Talande',        category: 'Cobbler',            designation: 'Cobbler',               company: 'MBE', gender: 'M', stable: false, restDay: 'Wednesday', defaultLocation: 'Cobbler',             active: true },
  { id: 'EMP020', name: 'Kishor Vedade',           category: 'Cobbler',            designation: 'Cobbler',               company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',  defaultLocation: 'Cobbler',             active: true },
  { id: 'EMP021', name: 'Shiram Talande',          category: 'Cobbler',            designation: 'Cobbler',               company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',    defaultLocation: 'Cobbler',             active: true },

  // ── E. HOUSEKEEPING – MALE STAFF ────────────────────────────────────────────
  { id: 'EMP022', name: 'Vijay Chandragiriwar',    category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Tuesday',   defaultLocation: 'Senior Block 9, 11 & 14', active: true },
  { id: 'EMP023', name: 'Kapil Ramteke',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Other',                   active: true },
  { id: 'EMP024', name: 'Swapnil Sonatkke',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',  defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP025', name: 'Ashok Pagadpalliwar',     category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Tuesday',   defaultLocation: 'Garden',                  active: true },
  { id: 'EMP026', name: 'Omprakash Ramteke',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP027', name: 'Sunil Dudhe',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Wednesday', defaultLocation: 'Senior Block 5 & 6',      active: true },
  { id: 'EMP028', name: 'Indrajeet Bepari',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Tuesday',   defaultLocation: 'Laundry (Ironing)',       active: true },
  { id: 'EMP029', name: 'Hemant Mobhurle',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',  defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP030', name: 'Vyankatesh Marpakwar',    category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP031', name: 'Vinod Mohurle',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Saturday',  defaultLocation: 'AM Block',                active: true },
  { id: 'EMP032', name: 'Punesh Kambalwar',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP033', name: 'Ankush Deshpande',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP034', name: 'Munna Narrotie',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP035', name: 'Savaji Hedo',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP036', name: 'Ramesh Usendi',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',    defaultLocation: 'General T & W',           active: true },
  { id: 'EMP037', name: 'Ajay Rapanji',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Monday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP038', name: 'Nikesh Kangali',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Friday',    defaultLocation: 'Other',                   active: true },
  { id: 'EMP039', name: 'Sachin Veladi',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Saturday',  defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP040', name: 'Dayakishor Kujur',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'General T & B',           active: true },
  { id: 'EMP041', name: 'Ritesh Portet',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP042', name: 'Tukaram Zode',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP043', name: 'Digambar Dongre',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },

  // ── F. HOUSEKEEPING – FEMALE STAFF ──────────────────────────────────────────
  { id: 'EMP044', name: 'Reshmabano Sheikh',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: true,  restDay: 'Sunday',    defaultLocation: 'GYM + WO + MC',           active: true },
  { id: 'EMP045', name: 'Mayuri Nikure',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'Junior Block 6',          active: true },
  { id: 'EMP046', name: 'Pushpa Kodkantiwar',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Sunday',    defaultLocation: 'W/M Block',               active: true },
  { id: 'EMP047', name: 'Swati Boliwar',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Senior Canteen',          active: true },
  { id: 'EMP048', name: 'Deepika Patre',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP049', name: 'Sangita Nikure',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Junior Block 5',          active: true },
  { id: 'EMP050', name: 'Reena Surpam',            category: 'Plate Washing Staff', designation: 'Plate Washing Staff',  company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Not Defined',             active: true },
  { id: 'EMP051', name: 'Bebi Sidam',              category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: true,  restDay: 'Sunday',    defaultLocation: 'W/M Block',               active: true },
  { id: 'EMP052', name: 'Rajeshwari Eppawar',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',  defaultLocation: 'GYM + WO + MC',           active: true },
  { id: 'EMP053', name: 'Reena Pungati',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Junior Block 10',         active: true },
  { id: 'EMP054', name: 'Manisha Kogilwar',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Junior Block 7',          active: true },
  { id: 'EMP055', name: 'Laxmi Kasture',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'Junior Canteen',          active: true },
  { id: 'EMP056', name: 'Seema Mistri',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Junior Block 8',          active: true },
  { id: 'EMP057', name: 'Padma Marpakwar',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP058', name: 'Vandana Kumoti',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',  defaultLocation: 'Junior Block 7',          active: true },
  { id: 'EMP059', name: 'Roshni Barsagade',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'Junior D',                active: true },
  { id: 'EMP060', name: 'Rajuka Palliwar',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Tuesday',   defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP061', name: 'Teresa Barva',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Junior A',                active: true },
  { id: 'EMP062', name: 'Lilabai Kurre',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Junior B',                active: true },
  { id: 'EMP063', name: 'Gauri Vaidya',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'Junior Canteen',          active: true },
  { id: 'EMP064', name: 'Sushila Pungati',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP065', name: 'Amita Ekka',              category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'Junior D',                active: true },
  { id: 'EMP066', name: 'Chinakka Buggawar',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP067', name: 'Bebi Gavade',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Monday',    defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP068', name: 'Pratiksha Kumbhare',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',  defaultLocation: 'AM Block',                active: true },
  { id: 'EMP069', name: 'Savita Mistri',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: true,  restDay: 'Sunday',    defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP070', name: 'Payal Rathod',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'GYM + WO + MC',           active: true },
  { id: 'EMP071', name: 'Archana Nekure',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Sunday',    defaultLocation: 'Director Block',          active: true },
  { id: 'EMP072', name: 'Neelima Bachhad',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',  defaultLocation: 'Not Defined',             active: true },

  // ── G. PLATE WASHING LADIES (Female) ────────────────────────────────────────
  // Note: Reena Surpam (EMP050) already listed above – NOT duplicated here.
  { id: 'EMP073', name: 'Priyanka Bhadke',         category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Wednesday', defaultLocation: 'Not Defined',             active: true },
  { id: 'EMP074', name: 'Pushpa Soyam',            category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Not Defined',             active: true },
  { id: 'EMP075', name: 'Leela Pave',              category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Saturday',  defaultLocation: 'Not Defined',             active: true },
  { id: 'EMP076', name: 'Jayashree Soyam',         category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Sunday',    defaultLocation: 'Not Defined',             active: true },
  { id: 'EMP077', name: 'Chhaya Mohurle',          category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Not Defined',             active: true },

  // ── H. EXISTING + NEW MBE ADDITIONS ─────────────────────────────────────────
  { id: 'EMP078', name: 'Satyanarayan Pulgam',     category: 'Semi/Gardener',       designation: 'Semi/Gardener',       company: 'MBE', gender: 'M', stable: false, restDay: 'Thursday',  defaultLocation: 'Garden',                  active: true },
  { id: 'EMP079', name: 'Sarita Mohurle',          category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Thursday',  defaultLocation: 'Not Defined',             active: true },
  { id: 'EMP080', name: 'Gayabai Mohurle',         category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, restDay: 'Friday',    defaultLocation: 'Not Defined',             active: true },
  { id: 'EMP081', name: 'Mohan Bhandri',           category: 'Semi/Gardener',       designation: 'Semi/Gardener',       company: 'MBE', gender: 'M', stable: false, defaultLocation: 'Other',                                        active: true },
  { id: 'EMP082', name: 'Rudraksh Kawale',         category: 'Semi/Gardener',       designation: 'Semi/Gardener',       company: 'MBE', gender: 'M', stable: false, defaultLocation: 'Other',                                        active: true },
  { id: 'EMP083', name: 'Nitin Tajne',             category: 'Semi/Gardener',       designation: 'Semi/Gardener',       company: 'MBE', gender: 'M', stable: false, defaultLocation: 'Outer Area',                                   active: true },
  { id: 'EMP084', name: 'Prakash Veladi',          category: 'Cobbler',             designation: 'Cobbler',             company: 'MBE', gender: 'M', stable: false, defaultLocation: 'Cobbler',                                      active: true },
  { id: 'EMP085', name: 'Akash Telami',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'MBE', gender: 'M', stable: false, defaultLocation: 'Other',                                        active: true },
  { id: 'EMP086', name: 'Rudraksha Kawale',        category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'MBE', gender: 'M', stable: false, defaultLocation: 'Other',                                        active: true },
  { id: 'EMP087', name: 'Kanchan Meshram',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'MBE', gender: 'F', stable: false, defaultLocation: 'Laundry',                                      active: true },

  // ═══════════════════════════════════════════════════════════════════════════
  // COMPANY 2: THRIVENI (75 Employees: 71 Updated + 4 Preserved Existing)
  // ═══════════════════════════════════════════════════════════════════════════
  // 1. Electrification – Male
  { id: 'EMP088', name: 'Anil Boliwar',            category: 'Electrification',     designation: 'Electrification',     company: 'THRIVENI', gender: 'M', restDay: 'Friday',    active: true },
  { id: 'EMP089', name: 'Sunil Bhordwaj',          category: 'Electrification',     designation: 'Electrification',     company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    active: true },
  // 2. Plumbing – Male
  { id: 'EMP090', name: 'Maroti Naitam',           category: 'Plumbing',            designation: 'Plumbing',            company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    active: true },
  { id: 'EMP091', name: 'Sandip Lengure',          category: 'Plumbing',            designation: 'Plumbing',            company: 'THRIVENI', gender: 'M', restDay: 'Tuesday',   active: true },
  { id: 'EMP092', name: 'Rakesh Alam',             category: 'Plumbing',            designation: 'Plumbing',            company: 'THRIVENI', gender: 'M', restDay: 'Wednesday', active: true },
  // 3. Service Boy – Male
  { id: 'EMP093', name: 'Vijay Gota',              category: 'Service Boy',         designation: 'Service Boy',         company: 'THRIVENI', gender: 'M', restDay: 'Saturday',  active: true },
  { id: 'EMP094', name: 'Lokesh Wadke',            category: 'Service Boy',         designation: 'Service Boy',         company: 'THRIVENI', gender: 'M', restDay: 'Saturday',  active: true },
  // 4. Housekeeping – Female
  { id: 'EMP095', name: 'Madhuri Khobare',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Monday',    defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP096', name: 'Kalpana Kapate',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Monday',    defaultLocation: 'Senior Block 1 & 2',      active: true },
  { id: 'EMP097', name: 'Sarita Gavhane',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Friday',    defaultLocation: 'Senior Block 3 & 4',      active: true },
  { id: 'EMP098', name: 'Archana Sonule',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Wednesday', defaultLocation: 'Senior Block 7 & 8',      active: true },
  { id: 'EMP099', name: 'Padma Dandikwar',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Thursday',  defaultLocation: 'AM Block',                active: true },
  { id: 'EMP100', name: 'Gita Mohurle',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Friday',    defaultLocation: 'Director Block',          active: true },
  { id: 'EMP101', name: 'Meena Pungati',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Monday',    defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP102', name: 'Pratima Thakur',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Saturday',  defaultLocation: 'Senior Block 9, 11 & 14', active: true },
  { id: 'EMP103', name: 'Fulbai Toppo',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Thursday',  defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP104', name: 'Nanda Mohurle',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Thursday',  defaultLocation: 'Senior Block 5 & 6',      active: true },
  { id: 'EMP105', name: 'Sarika Gurnule',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Tuesday',   defaultLocation: 'Senior Block 3 & 4',      active: true },
  { id: 'EMP106', name: 'Sushila Khese',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Wednesday', defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP107', name: 'Khulaso Toppo',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Friday',    defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP108', name: 'Karmila Toppo',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Saturday',  defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP109', name: 'Jeenashree Toppo',        category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Sunday',    defaultLocation: 'WM Canteen',              active: true },
  { id: 'EMP110', name: 'Sunita Bada',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Tuesday',   defaultLocation: 'Senior Canteen',          active: true },
  { id: 'EMP111', name: 'Jyoti Chopadandliwar',    category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Friday',    defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP112', name: 'Jijja Chenurwar',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Friday',    defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP113', name: 'Pushpa Chandragiriwar',   category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Monday',    defaultLocation: 'Not Assigned',            active: true },
  { id: 'EMP114', name: 'Vanita Chandragoniwar',   category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Tuesday',   defaultLocation: 'Not Assigned',            active: true },
  { id: 'EMP115', name: 'Sujata Minj',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Tuesday',   defaultLocation: 'AM Block',                active: true },
  { id: 'EMP116', name: 'Bukali Gota',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Wednesday', defaultLocation: 'AM Block',                active: true },
  { id: 'EMP117', name: 'Vachhala Gawade',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Thursday',  defaultLocation: 'Senior Canteen',          active: true },
  { id: 'EMP118', name: 'Savitra Gawade',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Friday',    defaultLocation: 'Senior Canteen',          active: true },
  { id: 'EMP119', name: 'Manjusha Gurnule',        category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Friday',    defaultLocation: 'Senior Block 9, 11 & 14', active: true },
  { id: 'EMP120', name: 'Aruna Yengantiwar',       category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Monday',    defaultLocation: 'Director Block',          active: true },
  { id: 'EMP121', name: 'Lilabai Jannamwar',       category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Thursday',  defaultLocation: 'Ladies Block',            active: true },
  { id: 'EMP122', name: 'Rambati Durge',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Wednesday', defaultLocation: 'Laundry',                 active: true },
  { id: 'EMP123', name: 'Latabai Wankar',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'F', restDay: 'Tuesday',   defaultLocation: 'Gym + WO + MC',           active: true },
  // 5. Housekeeping – Male
  { id: 'EMP124', name: 'Dnyaneshwar Khobare',     category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Monday',    defaultLocation: 'Senior Block 5 & 6',      active: true },
  { id: 'EMP125', name: 'Pankaj Chintalwar',       category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Wednesday', defaultLocation: 'Garden',                  active: true },
  { id: 'EMP126', name: 'Gautam Barsagade',        category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    defaultLocation: 'Director Block',          active: true },
  { id: 'EMP127', name: 'Mayur Tikle',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Tuesday',   defaultLocation: 'AM Block',                active: true },
  { id: 'EMP128', name: 'Vicky Tajirwar',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Friday',    defaultLocation: 'Senior Block 9, 11 & 14', active: true },
  { id: 'EMP129', name: 'Pravin Ramteke',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Saturday',  defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP130', name: 'Rohit Naroti',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Saturday',  defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP131', name: 'Amit Tando',              category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Wednesday', defaultLocation: 'Junior Canteen',          active: true },
  { id: 'EMP132', name: 'Gajanan Hajare',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Monday',    defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP133', name: 'Shankar Atram',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Thursday',  defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP134', name: 'Gonglu Gota',             category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Tuesday',   defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP135', name: 'Tode Kiranga',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Wednesday', defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP136', name: 'Magesh Velda',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Friday',    defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP137', name: 'Ganesh Atram',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    defaultLocation: 'Water Supply',            active: true },
  { id: 'EMP138', name: 'Ramsu Halami',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Tuesday',   defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP139', name: 'Manoj Lekami',            category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP140', name: 'Ramesh Mattami',          category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Saturday',  defaultLocation: 'Junior Canteen',          active: true },
  { id: 'EMP141', name: 'Shivaji Kiranga',         category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Thursday',  defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP142', name: 'Bandu Mattami',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Tuesday',   defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP143', name: 'Rajesh Halami',           category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Monday',    defaultLocation: 'Outer Area',              active: true },
  { id: 'EMP144', name: 'Anil Das',                category: 'Housekeeping Staff',  designation: 'Housekeeping Staff',  company: 'THRIVENI', gender: 'M', restDay: 'Monday',    defaultLocation: 'Cobbler Section',         active: true },
  // 6. Cobbler – Male
  { id: 'EMP145', name: 'Raju Ade',                category: 'Cobbler',             designation: 'Cobbler',             company: 'THRIVENI', gender: 'M', restDay: 'Monday',    active: true },
  { id: 'EMP146', name: 'Suresh Mohurle',          category: 'Cobbler',             designation: 'Cobbler',             company: 'THRIVENI', gender: 'M', restDay: 'Tuesday',   active: true },
  { id: 'EMP147', name: 'Rambali Das',             category: 'Cobbler',             designation: 'Cobbler',             company: 'THRIVENI', gender: 'M', restDay: 'Tuesday',   active: true },
  // 7. Barber – Male
  { id: 'EMP148', name: 'Rajesh Sharma',           category: 'Barber',              designation: 'Barber',              company: 'THRIVENI', gender: 'M', restDay: 'Monday',    active: true },
  { id: 'EMP149', name: 'Mallesh Yengandhalwar',   category: 'Barber',              designation: 'Barber',              company: 'THRIVENI', gender: 'M', restDay: 'Thursday',  active: true },
  // 8. Laundry – Male
  { id: 'EMP150', name: 'Sujal Bepari',            category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', restDay: 'Saturday',  active: true },
  { id: 'EMP151', name: 'Suraj Bhadke',            category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', restDay: 'Wednesday', active: true },
  { id: 'EMP152', name: 'Vilas Gedam',             category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', restDay: 'Tuesday',   active: true },
  { id: 'EMP153', name: 'Rajendra Yengantiwar',    category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', restDay: 'Friday',    active: true },
  { id: 'EMP154', name: 'Tulsiram Velda',          category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', restDay: 'Monday',    active: true },
  { id: 'EMP155', name: 'Ashok Madavi',            category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    active: true },
  { id: 'EMP156', name: 'Dilip Zade',              category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    active: true },
  // 9. Laundry – Female
  { id: 'EMP157', name: 'Savita Bachhar',          category: 'Laundry',             designation: 'Laundry',             company: 'THRIVENI', gender: 'F', restDay: 'Saturday',  active: true },
  // 10. Gardener – Male
  { id: 'EMP158', name: 'Subburam N.',             category: 'Gardener',            designation: 'Gardener',            company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    active: true },
  // Preserved existing THRIVENI records not listed in latest 71-entry sheet
  { id: 'EMP159', name: 'Sanjay Kambalwar',        company: 'THRIVENI', gender: 'M', restDay: 'Friday',    active: true },
  { id: 'EMP160', name: 'Pratul Durge',            company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    active: true },
  { id: 'EMP161', name: 'Damu Gota',               company: 'THRIVENI', gender: 'M', restDay: 'Monday',    active: true },
  { id: 'EMP162', name: 'Sachin Waghmare',         company: 'THRIVENI', gender: 'M', restDay: 'Sunday',    active: true },
];
