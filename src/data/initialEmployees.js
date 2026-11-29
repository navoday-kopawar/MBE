// Unified Employee Database for MAA BAMLESHWARI ENTERPRISES (MBE)
// Updated employee list – 77 unique employees in exact attendance sequence.
// Categories: Manager | Supervisor | Semi/Gardener | Cobbler | Housekeeping Staff | Plate Washing Staff
// gender: 'M' = Male, 'F' = Female
// stable: true = Yes (shows ★ next to name), false = No
// Note: Reena Surpam appears in both HK Female and Plate Washing lists; kept as one record (HK Female, seq position).

export const INITIAL_EMPLOYEES = [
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
  { id: 'EMP008', name: 'Ankit Atram',             category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP009', name: 'Mallesh Pulgam',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP010', name: 'Dinesh Dhurke',           category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP011', name: 'Pritam Atram',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP012', name: 'Balaji Meshram',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP013', name: 'Bhimrao Dhurge',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP014', name: 'Sanjay Urade',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP015', name: 'Mahendra Sidam',          category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP016', name: 'Shubham Dongare',         category: 'Semi/Gardener',      designation: 'Driver',                company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP017', name: 'Karan Mistri',            category: 'Semi/Gardener',      designation: 'Semi/Gardener',         company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP018', name: 'Prashant Nikode',         category: 'Semi/Gardener',      designation: 'Electrician',           company: 'MBE', gender: 'M', stable: false, active: true },

  // ── D. COBBLER (Male) ───────────────────────────────────────────────────────
  { id: 'EMP019', name: 'Lakshman Talande',        category: 'Cobbler',            designation: 'Cobbler',               company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP020', name: 'Kishor Vedade',           category: 'Cobbler',            designation: 'Cobbler',               company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP021', name: 'Shiram Talande',          category: 'Cobbler',            designation: 'Cobbler',               company: 'MBE', gender: 'M', stable: false, active: true },

  // ── E. HOUSEKEEPING – MALE STAFF ────────────────────────────────────────────
  { id: 'EMP022', name: 'Vijay Chandragiriwar',    category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP023', name: 'Kapil Ramteke',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP024', name: 'Swapnil Sonatkke',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP025', name: 'Ashok Pagadpalliwar',     category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP026', name: 'Omprakash Ramteke',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP027', name: 'Sunil Dudhe',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP028', name: 'Indrajeet Bepari',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP029', name: 'Hemant Mobhurle',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP030', name: 'Vyankatesh Marpakwar',    category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP031', name: 'Vinod Mohurle',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP032', name: 'Punesh Kambalwar',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP033', name: 'Ankush Deshpande',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP034', name: 'Munna Narrotie',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP035', name: 'Savaji Hedo',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP036', name: 'Ramesh Usendi',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP037', name: 'Ajay Rapanji',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP038', name: 'Nikesh Kangali',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP039', name: 'Sachin Veladi',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP040', name: 'Dayakishor Kujur',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP041', name: 'Ritesh Portet',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: true,  active: true },
  { id: 'EMP042', name: 'Tukaram Zode',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },
  { id: 'EMP043', name: 'Digambar Dongre',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'M', stable: false, active: true },

  // ── F. HOUSEKEEPING – FEMALE STAFF ──────────────────────────────────────────
  { id: 'EMP044', name: 'Reshmabano Sheikh',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: true,  active: true },
  { id: 'EMP045', name: 'Mayuri Nikure',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP046', name: 'Pushpa Kodkantiwar',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP047', name: 'Swati Boliwar',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP048', name: 'Deepika Patre',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP049', name: 'Sangita Nikure',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP050', name: 'Reena Surpam',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP051', name: 'Bebi Sidam',              category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: true,  active: true },
  { id: 'EMP052', name: 'Rajeshwari Eppawar',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP053', name: 'Reena Pungati',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP054', name: 'Manisha Kogilwar',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP055', name: 'Laxmi Kasture',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP056', name: 'Seema Mistri',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP057', name: 'Padma Marpakwar',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP058', name: 'Vandana Kumoti',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP059', name: 'Roshni Barsagade',        category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP060', name: 'Rajuka Palliwar',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP061', name: 'Teresa Barva',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP062', name: 'Lilabai Kurre',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP063', name: 'Gauri Vaidya',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP064', name: 'Sushila Pungati',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP065', name: 'Amita Ekka',              category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP066', name: 'Chinakka Buggawar',       category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP067', name: 'Bebi Gavade',             category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP068', name: 'Pratiksha Kumbhare',      category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP069', name: 'Savita Mistri',           category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: true,  active: true },
  { id: 'EMP070', name: 'Payal Rathod',            category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP071', name: 'Archana Nekure',          category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP072', name: 'Neelima Bachhad',         category: 'Housekeeping Staff', designation: 'Housekeeping Staff',    company: 'MBE', gender: 'F', stable: false, active: true },

  // ── G. PLATE WASHING LADIES (Female) ────────────────────────────────────────
  // Note: Reena Surpam (EMP050) already listed above – NOT duplicated here.
  { id: 'EMP073', name: 'Priyanka Bhadke',         category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP074', name: 'Pushpa Soyam',            category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP075', name: 'Leela Pave',              category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP076', name: 'Jayashree Soyam',         category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, active: true },
  { id: 'EMP077', name: 'Chhaya Mohurle',          category: 'Plate Washing Staff', designation: 'Plate Washing Staff', company: 'MBE', gender: 'F', stable: false, active: true },
];
