export const MASTER_TIMETABLE_DATA = [
  {
    class_id: "1-A",
    class_name: "Class 1-A",
    faculty: {
      "English": { teacher_id: "EMP-1A-1", name: "Anitha", email: "anitha.c1@school.com" },
      "Mathematics": { teacher_id: "EMP-1A-2", name: "Kumar", email: "kumar.c1@school.com" },
      "Science": { teacher_id: "EMP-1A-3", name: "Priya", email: "priya.c1@school.com" },
      "Social Studies": { teacher_id: "EMP-1A-4", name: "Ravi", email: "ravi.c1@school.com" },
      "Computer": { teacher_id: "EMP-1A-5", name: "Meena", email: "meena.c1@school.com" },
      "Tamil": { teacher_id: "EMP-1A-6", name: "Suresh", email: "suresh.c1@school.com" }
    },
    weekly_schedule: {
      "MON": ["English", "Mathematics", "Science", "Social Studies", "Computer", "Tamil", "English", "Mathematics"],
      "TUE": ["Mathematics", "Science", "English", "Tamil", "Social Studies", "Computer", "Mathematics", "Science"],
      "WED": ["Science", "English", "Mathematics", "Social Studies", "Tamil", "Computer", "English", "Mathematics"],
      "THU": ["Social Studies", "Tamil", "Science", "English", "Mathematics", "Computer", "Science", "English"],
      "FRI": ["English", "Mathematics", "Social Studies", "Science", "Computer", "Tamil", "Mathematics", "Science"],
      "SAT": ["Computer", "Tamil", "English", "Mathematics", "Science", "Social Studies", "English", "Tamil"]
    }
  },
  {
    class_id: "2-A",
    class_name: "Class 2-A",
    faculty: {
      "English": { teacher_id: "EMP-2A-1", name: "Divya", email: "divya.c2@school.com" },
      "Mathematics": { teacher_id: "EMP-2A-2", name: "Rajesh", email: "rajesh.c2@school.com" },
      "Science": { teacher_id: "EMP-2A-3", name: "Kavitha", email: "kavitha.c2@school.com" },
      "Social Studies": { teacher_id: "EMP-2A-4", name: "Aravind", email: "aravind.c2@school.com" },
      "Computer": { teacher_id: "EMP-2A-5", name: "Deepa", email: "deepa.c2@school.com" },
      "Tamil": { teacher_id: "EMP-2A-6", name: "Vignesh", email: "vignesh.c2@school.com" }
    },
    weekly_schedule: {
      "MON": ["Mathematics", "English", "Social Studies", "Science", "Tamil", "Computer", "Mathematics", "English"],
      "TUE": ["English", "Science", "Mathematics", "Social Studies", "Computer", "Tamil", "English", "Science"],
      "WED": ["Science", "Mathematics", "English", "Tamil", "Social Studies", "Computer", "Science", "Mathematics"],
      "THU": ["Tamil", "Social Studies", "English", "Mathematics", "Science", "Computer", "English", "Tamil"],
      "FRI": ["Mathematics", "Science", "Tamil", "Social Studies", "English", "Computer", "Mathematics", "Science"],
      "SAT": ["Social Studies", "Computer", "Mathematics", "English", "Tamil", "Science", "Computer", "English"]
    }
  },
  {
    class_id: "3-A",
    class_name: "Class 3-A",
    faculty: {
      "English": { teacher_id: "EMP-3A-1", name: "Lakshmi", email: "lakshmi.c3@school.com" },
      "Mathematics": { teacher_id: "EMP-3A-2", name: "Prakash", email: "prakash.c3@school.com" },
      "Science": { teacher_id: "EMP-3A-3", name: "Swetha", email: "swetha.c3@school.com" },
      "Social Studies": { teacher_id: "EMP-3A-4", name: "Manoj", email: "manoj.c3@school.com" },
      "Computer": { teacher_id: "EMP-3A-5", name: "Rekha", email: "rekha.c3@school.com" },
      "Tamil": { teacher_id: "EMP-3A-6", name: "Senthil", email: "senthil.c3@school.com" }
    },
    weekly_schedule: {
      "MON": ["Science", "Social Studies", "English", "Mathematics", "Computer", "Tamil", "Science", "English"],
      "TUE": ["Mathematics", "English", "Science", "Social Studies", "Tamil", "Computer", "Mathematics", "Social Studies"],
      "WED": ["English", "Mathematics", "Social Studies", "Science", "Computer", "Tamil", "English", "Mathematics"],
      "THU": ["Science", "English", "Mathematics", "Tamil", "Social Studies", "Computer", "Science", "Tamil"],
      "FRI": ["Social Studies", "Mathematics", "English", "Science", "Tamil", "Computer", "Mathematics", "English"],
      "SAT": ["Tamil", "Science", "Computer", "Mathematics", "English", "Social Studies", "Computer", "Tamil"]
    }
  },
  {
    class_id: "4-A",
    class_name: "Class 4-A",
    faculty: {
      "English": { teacher_id: "EMP-4A-1", name: "Nandhini", email: "nandhini.c4@school.com" },
      "Mathematics": { teacher_id: "EMP-4A-2", name: "Siva", email: "siva.c4@school.com" },
      "Science": { teacher_id: "EMP-4A-3", name: "Geetha", email: "geetha.c4@school.com" },
      "Social Studies": { teacher_id: "EMP-4A-4", name: "Ramesh", email: "ramesh.c4@school.com" },
      "Computer": { teacher_id: "EMP-4A-5", name: "Keerthana", email: "keerthana.c4@school.com" },
      "Tamil": { teacher_id: "EMP-4A-6", name: "Balaji", email: "balaji.c4@school.com" },
      "GK": { teacher_id: "EMP-4A-7", name: "Uma", email: "uma.c4@school.com" },
      "Hindi": { teacher_id: "EMP-4A-8", name: "Vinoth", email: "vinoth.c4@school.com" }
    },
    weekly_schedule: {
      "MON": ["English", "Mathematics", "Science", "Social Studies", "Computer", "Tamil", "GK", "Hindi"],
      "TUE": ["Mathematics", "Science", "Social Studies", "English", "Tamil", "GK", "Hindi", "Computer"],
      "WED": ["Science", "Social Studies", "English", "Mathematics", "Hindi", "Computer", "Tamil", "GK"],
      "THU": ["Social Studies", "English", "Mathematics", "Science", "GK", "Hindi", "Computer", "Tamil"],
      "FRI": ["English", "Mathematics", "Science", "Tamil", "Social Studies", "Computer", "GK", "Hindi"],
      "SAT": ["Tamil", "Hindi", "GK", "Computer", "Mathematics", "Science", "English", "Social Studies"]
    }
  },
  {
    class_id: "5-A",
    class_name: "Class 5-A",
    faculty: {
      "English": { teacher_id: "EMP-5A-1", name: "Revathi", email: "revathi.c5@school.com" },
      "Mathematics": { teacher_id: "EMP-5A-2", name: "Suresh", email: "suresh.c5@school.com" },
      "Science": { teacher_id: "EMP-5A-3", name: "Priyanka", email: "priyanka.c5@school.com" },
      "Social Studies": { teacher_id: "EMP-5A-4", name: "Ganesh", email: "ganesh.c5@school.com" },
      "Computer": { teacher_id: "EMP-5A-5", name: "Divya", email: "divya.c5@school.com" },
      "Tamil": { teacher_id: "EMP-5A-6", name: "Murali", email: "murali.c5@school.com" },
      "GK": { teacher_id: "EMP-5A-7", name: "Swaminathan", email: "swaminathan.c5@school.com" },
      "Hindi": { teacher_id: "EMP-5A-8", name: "Riya", email: "riya.c5@school.com" }
    },
    weekly_schedule: {
      "MON": ["Mathematics", "Science", "English", "Social Studies", "Tamil", "GK", "Hindi", "Computer"],
      "TUE": ["Science", "English", "Mathematics", "Social Studies", "Computer", "Tamil", "GK", "Hindi"],
      "WED": ["Social Studies", "Mathematics", "Science", "English", "GK", "Hindi", "Computer", "Tamil"],
      "THU": ["English", "Science", "Social Studies", "Mathematics", "Tamil", "Computer", "Hindi", "GK"],
      "FRI": ["Mathematics", "English", "Science", "Social Studies", "Hindi", "GK", "Tamil", "Computer"],
      "SAT": ["Computer", "Tamil", "Hindi", "GK", "Science", "Mathematics", "Social Studies", "English"]
    }
  },
  {
    class_id: "6-A",
    class_name: "Class 6-A",
    faculty: {
      "English": { teacher_id: "EMP-6A-1", name: "Meena", email: "meena.c6@school.com" },
      "Mathematics": { teacher_id: "EMP-6A-2", name: "Arjun", email: "arjun.c6@school.com" },
      "Science": { teacher_id: "EMP-6A-3", name: "Kavitha", email: "kavitha.c6@school.com" },
      "Social Studies": { teacher_id: "EMP-6A-4", name: "Raghav", email: "raghav.c6@school.com" },
      "Computer": { teacher_id: "EMP-6A-5", name: "Deepa", email: "deepa.c6@school.com" },
      "Tamil": { teacher_id: "EMP-6A-6", name: "Sangeetha", email: "sangeetha.c6@school.com" },
      "GK": { teacher_id: "EMP-6A-7", name: "Karthik", email: "karthik.c6@school.com" },
      "Hindi": { teacher_id: "EMP-6A-8", name: "Pooja", email: "pooja.c6@school.com" }
    },
    weekly_schedule: {
      "MON": ["English", "Mathematics", "Social Studies", "Science", "GK", "Hindi", "Computer", "Tamil"],
      "TUE": ["Mathematics", "Science", "English", "Social Studies", "Tamil", "Computer", "GK", "Hindi"],
      "WED": ["Science", "English", "Mathematics", "Social Studies", "Computer", "Tamil", "Hindi", "GK"],
      "THU": ["Social Studies", "Mathematics", "Science", "English", "Hindi", "GK", "Tamil", "Computer"],
      "FRI": ["English", "Science", "Mathematics", "Social Studies", "Tamil", "GK", "Computer", "Hindi"],
      "SAT": ["GK", "Hindi", "Tamil", "Computer", "Mathematics", "Science", "English", "Social Studies"]
    }
  },
  {
    class_id: "7-A",
    class_name: "Class 7-A",
    faculty: {
      "English": { teacher_id: "EMP-7A-1", name: "Anjali", email: "anjali.c7@school.com" },
      "Mathematics": { teacher_id: "EMP-7A-2", name: "Ramesh", email: "ramesh.c7@school.com" },
      "Science": { teacher_id: "EMP-7A-3", name: "Shalini", email: "shalini.c7@school.com" },
      "Social Studies": { teacher_id: "EMP-7A-4", name: "Vimal", email: "vimal.c7@school.com" },
      "Computer": { teacher_id: "EMP-7A-5", name: "Priya", email: "priya.c7@school.com" },
      "Tamil": { teacher_id: "EMP-7A-6", name: "Senthil", email: "senthil.c7@school.com" },
      "GK": { teacher_id: "EMP-7A-7", name: "Radha", email: "radha.c7@school.com" },
      "Hindi": { teacher_id: "EMP-7A-8", name: "Naveen", email: "naveen.c7@school.com" }
    },
    weekly_schedule: {
      "MON": ["Science", "Mathematics", "English", "Social Studies", "Computer", "Tamil", "GK", "Hindi"],
      "TUE": ["English", "Social Studies", "Mathematics", "Science", "Hindi", "GK", "Tamil", "Computer"],
      "WED": ["Mathematics", "Science", "Social Studies", "English", "Tamil", "Computer", "GK", "Hindi"],
      "THU": ["Social Studies", "English", "Science", "Mathematics", "GK", "Hindi", "Computer", "Tamil"],
      "FRI": ["Mathematics", "English", "Science", "Social Studies", "Computer", "Tamil", "Hindi", "GK"],
      "SAT": ["Hindi", "GK", "Computer", "Tamil", "Science", "Mathematics", "Social Studies", "English"]
    }
  },
  {
    class_id: "8-A",
    class_name: "Class 8-A",
    faculty: {
      "English": { teacher_id: "EMP-8A-1", name: "Swetha", email: "swetha.c8@school.com" },
      "Mathematics": { teacher_id: "EMP-8A-2", name: "Kumar", email: "kumar.c8@school.com" },
      "Physics": { teacher_id: "EMP-8A-3", name: "Anand", email: "anand.c8@school.com" },
      "Chemistry": { teacher_id: "EMP-8A-4", name: "Priya", email: "priya.c8@school.com" },
      "Social Science": { teacher_id: "EMP-8A-5", name: "Ravi", email: "ravi.c8@school.com" },
      "Computer": { teacher_id: "EMP-8A-6", name: "Meena", email: "meena.c8@school.com" }
    },
    weekly_schedule: {
      "MON": ["Mathematics", "Physics", "Chemistry", "English", "Social Science", "Computer", "Mathematics", "Physics"],
      "TUE": ["Physics", "Chemistry", "Mathematics", "Social Science", "English", "Computer", "Chemistry", "Social Science"],
      "WED": ["Chemistry", "Mathematics", "Physics", "English", "Social Science", "Computer", "Mathematics", "English"],
      "THU": ["English", "Physics", "Chemistry", "Mathematics", "Computer", "Social Science", "Physics", "Chemistry"],
      "FRI": ["Mathematics", "English", "Physics", "Chemistry", "Social Science", "Computer", "Mathematics", "English"],
      "SAT": ["Social Science", "Computer", "Mathematics", "Physics", "Chemistry", "English", "Computer", "Social Science"]
    }
  },
  {
    class_id: "9-A",
    class_name: "Class 9-A",
    faculty: {
      "English": { teacher_id: "EMP-9A-1", name: "Lakshmi", email: "lakshmi.c9@school.com" },
      "Mathematics": { teacher_id: "EMP-9A-2", name: "Suresh", email: "suresh.c9@school.com" },
      "Physics": { teacher_id: "EMP-9A-3", name: "Divya", email: "divya.c9@school.com" },
      "Chemistry": { teacher_id: "EMP-9A-4", name: "Ramesh", email: "ramesh.c9@school.com" },
      "Social Science": { teacher_id: "EMP-9A-5", name: "Kavitha", email: "kavitha.c9@school.com" },
      "Computer": { teacher_id: "EMP-9A-6", name: "Prakash", email: "prakash.c9@school.com" }
    },
    weekly_schedule: {
      "MON": ["Physics", "Chemistry", "Mathematics", "English", "Social Science", "Computer", "Physics", "Mathematics"],
      "TUE": ["Mathematics", "Physics", "Chemistry", "Social Science", "English", "Computer", "Mathematics", "Chemistry"],
      "WED": ["Chemistry", "English", "Physics", "Mathematics", "Social Science", "Computer", "Chemistry", "Social Science"],
      "THU": ["English", "Mathematics", "Physics", "Chemistry", "Computer", "Social Science", "English", "Mathematics"],
      "FRI": ["Mathematics", "Physics", "Chemistry", "English", "Social Science", "Computer", "Physics", "Chemistry"],
      "SAT": ["Computer", "Social Science", "English", "Mathematics", "Physics", "Chemistry", "Computer", "Social Science"]
    }
  },
  {
    class_id: "10-A",
    class_name: "Class 10-A",
    faculty: {
      "English": { teacher_id: "EMP-10A-1", name: "Nandhini", email: "nandhini.c10@school.com" },
      "Mathematics": { teacher_id: "EMP-10A-2", name: "Aravind", email: "aravind.c10@school.com" },
      "Physics": { teacher_id: "EMP-10A-3", name: "Geetha", email: "geetha.c10@school.com" },
      "Chemistry": { teacher_id: "EMP-10A-4", name: "Manoj", email: "manoj.c10@school.com" },
      "Social Science": { teacher_id: "EMP-10A-5", name: "Deepa", email: "deepa.c10@school.com" },
      "Computer": { teacher_id: "EMP-10A-6", name: "Vinoth", email: "vinoth.c10@school.com" }
    },
    weekly_schedule: {
      "MON": ["Mathematics", "Physics", "Chemistry", "Social Science", "English", "Computer", "Mathematics", "Physics"],
      "TUE": ["Physics", "Chemistry", "English", "Mathematics", "Social Science", "Computer", "Chemistry", "English"],
      "WED": ["Mathematics", "English", "Physics", "Chemistry", "Computer", "Social Science", "Mathematics", "Physics"],
      "THU": ["Chemistry", "Physics", "Mathematics", "English", "Social Science", "Computer", "Chemistry", "Social Science"],
      "FRI": ["English", "Mathematics", "Physics", "Chemistry", "Social Science", "Computer", "English", "Mathematics"],
      "SAT": ["Social Science", "Computer", "Mathematics", "Physics", "Chemistry", "English", "Computer", "Social Science"]
    }
  }
];

export const getMasterScheduleForClass = (classId) => {
  const cleanId = String(classId || '1-A').trim().toUpperCase();
  const matched = MASTER_TIMETABLE_DATA.find(c => 
    c.class_id.toUpperCase() === cleanId ||
    c.class_id.toUpperCase() === `${cleanId}-A` ||
    c.class_id.toUpperCase() === cleanId.replace('CLASS ', '') ||
    c.class_id.toUpperCase() === cleanId.replace('GRADE ', '')
  ) || MASTER_TIMETABLE_DATA[0];

  const slots = [];
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

  for (const day of days) {
    const subjects = matched.weekly_schedule[day] || [];
    subjects.forEach((subject, idx) => {
      const teacherInfo = matched.faculty[subject] || { name: 'Faculty', teacher_id: 'FAC-01' };
      slots.push({
        id: `${matched.class_id}-${day}-${idx + 1}`,
        classSection: matched.class_id,
        day: day,
        period: idx + 1,
        subject: subject,
        teacher: {
          name: `${teacherInfo.name} (${subject})`,
          email: teacherInfo.email || ''
        },
        roomId: `ROOM-${matched.class_id.replace('-', '')}`,
        isActive: true
      });
    });
  }

  return slots;
};
