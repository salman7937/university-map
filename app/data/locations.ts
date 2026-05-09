export type Category = 'academics' | 'hostel' | 'admin' | 'food' | 'medical' | 'sports' | 'library' | 'lab';

export interface Place {
  position: [number, number];
  name: string;
  desc: string;
  category: Category;
}

export const CATEGORIES: Record<Category, { label: string; emoji: string; color: string }> = {
  academics: { label: 'Academics', emoji: '🎓', color: '#3b82f6' },
  hostel:    { label: 'Hostels',   emoji: '🏠', color: '#8b5cf6' },
  admin:     { label: 'Admin',     emoji: '🏛️', color: '#f59e0b' },
  food:      { label: 'Food',      emoji: '🍽️', color: '#ef4444' },
  medical:   { label: 'Medical',   emoji: '🏥', color: '#10b981' },
  sports:    { label: 'Sports',    emoji: '⚽', color: '#06b6d4' },
  library:   { label: 'Library',   emoji: '📚', color: '#6366f1' },
  lab:       { label: 'Labs',      emoji: '🔬', color: '#ec4899' },
};

export const places: Place[] = [
  // ── Academics ──────────────────────────────────────────────────
  { position: [31.429651, 73.067841], name: 'Computer Science',         desc: 'Dept of CS & IT — Main Block',          category: 'academics' },
  { position: [31.4320,   73.0685  ], name: 'Faculty of Sciences',      desc: 'Physics, Chemistry, Math Departments',  category: 'academics' },
  { position: [31.4305,   73.0710  ], name: 'Faculty of Agriculture',   desc: 'Agri Science Main Block',               category: 'academics' },
  { position: [31.4288,   73.0698  ], name: 'Faculty of Veterinary',    desc: 'Veterinary & Animal Sciences',          category: 'academics' },
  { position: [31.4275,   73.0725  ], name: 'Faculty of Engineering',   desc: 'Agri Engineering & Tech',               category: 'academics' },
  { position: [31.4312,   73.0695  ], name: 'Faculty of Economics',     desc: 'Economics & Business Admin',            category: 'academics' },
  { position: [31.4260,   73.0715  ], name: 'Institute of Horticulture',desc: 'Horticulture Research Block',           category: 'academics' },
  { position: [31.4340,   73.0700  ], name: 'Dept of Plant Pathology',  desc: 'Plant Disease Research',               category: 'academics' },
  { position: [31.4330,   73.0680  ], name: 'Dept of Agronomy',         desc: 'Agronomy Teaching Block',              category: 'academics' },

  // ── Library ─────────────────────────────────────────────────────
  { position: [31.4295,   73.0768  ], name: 'Central Library',          desc: 'Main University Library',              category: 'library'   },
  { position: [31.4308,   73.0755  ], name: 'Digital Resource Center',  desc: 'E-Library & Research Portal',          category: 'library'   },

  // ── Labs ────────────────────────────────────────────────────────
  { position: [31.4278,   73.0688  ], name: 'Soil Science Lab',         desc: 'Soil Testing & Research Lab',          category: 'lab'       },
  { position: [31.4322,   73.0712  ], name: 'Biotechnology Lab',        desc: 'Molecular Biology & Biotech',          category: 'lab'       },
  { position: [31.4265,   73.0730  ], name: 'Food Technology Lab',      desc: 'Food Processing & Quality Control',    category: 'lab'       },
  { position: [31.4350,   73.0695  ], name: 'Computer Labs Block',      desc: 'IT & Programming Labs',                category: 'lab'       },

  // ── Hostels ─────────────────────────────────────────────────────
  { position: [31.4245,   73.0720  ], name: 'Boys Hostel No. 1',        desc: 'Main Boys Residential Block',          category: 'hostel'    },
  { position: [31.4238,   73.0705  ], name: 'Boys Hostel No. 2',        desc: 'Boys Hostel — East Wing',              category: 'hostel'    },
  { position: [31.4252,   73.0740  ], name: 'Boys Hostel No. 3',        desc: 'Boys Hostel — West Wing',              category: 'hostel'    },
  { position: [31.4230,   73.0760  ], name: 'Girls Hostel',             desc: 'Girls Residential Block',              category: 'hostel'    },
  { position: [31.4355,   73.0680  ], name: 'PhD Scholars Hostel',      desc: 'Research Scholars Residency',          category: 'hostel'    },

  // ── Admin ───────────────────────────────────────────────────────
  { position: [31.4315,   73.0748  ], name: 'Vice Chancellor Office',   desc: 'VC Secretariat & Main Admin',          category: 'admin'     },
  { position: [31.4300,   73.0760  ], name: 'Examination Branch',       desc: 'Exams Controller Office',              category: 'admin'     },
  { position: [31.4292,   73.0740  ], name: 'Registrar Office',         desc: 'Student Registration & Records',       category: 'admin'     },
  { position: [31.4285,   73.0752  ], name: 'Accounts Branch',          desc: 'Finance & Fee Payments',               category: 'admin'     },
  { position: [31.4270,   73.0770  ], name: 'Main Gate / Entry',        desc: 'Main University Entrance',             category: 'admin'     },

  // ── Food ────────────────────────────────────────────────────────
  { position: [31.4282,   73.0712  ], name: 'Main Cafeteria',           desc: 'Central Dining Hall',                  category: 'food'      },
  { position: [31.4258,   73.0698  ], name: 'Student Canteen',          desc: 'Student Mess & Snacks',                category: 'food'      },
  { position: [31.4325,   73.0725  ], name: 'Faculty Lounge & Cafe',    desc: 'Staff Dining Area',                    category: 'food'      },

  // ── Medical ─────────────────────────────────────────────────────
  { position: [31.4268,   73.0748  ], name: 'University Health Center', desc: 'Medical & First Aid',                  category: 'medical'   },
  { position: [31.4278,   73.0760  ], name: 'Pharmacy',                 desc: 'Campus Pharmacy & Dispensary',         category: 'medical'   },

  // ── Sports ──────────────────────────────────────────────────────
  { position: [31.4242,   73.0755  ], name: 'Sports Complex',           desc: 'Football, Cricket & Athletics Ground', category: 'sports'    },
  { position: [31.4235,   73.0740  ], name: 'Swimming Pool',            desc: 'University Swimming Pool',             category: 'sports'    },
  { position: [31.4248,   73.0768  ], name: 'Indoor Sports Hall',       desc: 'Badminton, Table Tennis, Basketball',  category: 'sports'    },
];
