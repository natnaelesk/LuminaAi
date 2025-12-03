// universityData.js - Real data for Ethiopian University
export const universityData = {
  // Campus information
  campuses: [
    {
      id: "main-campus",
      name: "Main Campus",
      description: "Primary campus with main administrative buildings and facilities",
      locations: [
        {
          id: "main-cafe",
          name: "Main Campus Café",
          type: "dining",
          googleMapsLink: "https://maps.app.goo.gl/QangRgbJxWodCrMaA",
          description: "Main campus coffee shop and snack bar",
          hours: "Mon-Sat: 7AM-10PM, Sun: 8AM-9PM",
          category: "food"
        },
        {
          id: "main-library",
          name: "Main Campus Library",
          type: "academic",
          googleMapsLink: "https://maps.app.goo.gl/taSn6yThdjCKmSWh9",
          description: "Central university library with study spaces and resources",
          hours: "Open 24/7 during semester",
          category: "academic"
        },
        {
          id: "main-launch",
          name: "Main Campus Cafeteria",
          type: "dining",
          googleMapsLink: "https://maps.app.goo.gl/tu5FiNTvrNiAtpYE9",
          description: "Main student dining hall and cafeteria",
          hours: "Mon-Sun: 6:30AM-9PM",
          category: "food"
        },
        {
          id: "main-clinic",
          name: "Main Campus Health Clinic",
          type: "health",
          googleMapsLink: "https://maps.app.goo.gl/4pqJ8z5VgCMEUDx76",
          description: "University health center and medical clinic",
          hours: "24/7 Emergency, Consultation: 8AM-6PM",
          category: "health"
        },
        {
          id: "main-male-dorm",
          name: "Male Dormitory (Main Campus)",
          type: "housing",
          googleMapsLink: "https://maps.app.goo.gl/6RWVGFV1fdwn8whP6",
          description: "On-campus housing for male students",
          hours: "24/7 with access control",
          category: "housing"
        },
        {
          id: "main-female-dorm",
          name: "Female Dormitory (Main Campus)",
          type: "housing",
          googleMapsLink: "https://maps.app.goo.gl/YXy2S4FKuz4PTCcP9",
          description: "On-campus housing for female students",
          hours: "24/7 with access control",
          category: "housing"
        },
        {
          id: "main-registrar",
          name: "Registrar Office (Main Campus)",
          type: "administrative",
          googleMapsLink: "https://maps.app.goo.gl/MZ7X8P4Zzkrmc9fX6",
          description: "Student registration, records, and administration",
          hours: "Mon-Fri: 8AM-5PM, Sat: 9AM-1PM",
          category: "administration"
        },
        {
          id: "main-market",
          name: "Campus Supermarket",
          type: "shopping",
          googleMapsLink: "https://maps.app.goo.gl/qSdSjQsekUfLYtFf7",
          description: "On-campus supermarket and convenience store",
          hours: "7AM-10PM Daily",
          category: "shopping"
        }
      ]
    },
    {
      id: "guder-campus",
      name: "Guder Campus",
      description: "Campus located in Guder area with specialized facilities",
      locations: [
        {
          id: "guder-library",
          name: "Guder Campus Library",
          type: "academic",
          googleMapsLink: "https://maps.app.goo.gl/ASttdZFhHTNgNoPN8",
          description: "Library serving Guder campus students",
          hours: "Mon-Sat: 8AM-10PM, Sun: 10AM-6PM",
          category: "academic"
        },
        {
          id: "guder-clinic",
          name: "Guder Campus Clinic",
          type: "health",
          googleMapsLink: "https://maps.app.goo.gl/i5613DnxGtjGGGCQ7",
          description: "Health clinic at Guder campus",
          hours: "Mon-Fri: 8AM-6PM, Sat: 9AM-2PM",
          category: "health"
        },
        {
          id: "guder-male-dorm",
          name: "Male Dormitory (Guder)",
          type: "housing",
          googleMapsLink: "https://maps.app.goo.gl/5hdaBhhpLWbqMx8e9",
          description: "Male student housing at Guder campus",
          hours: "24/7 with security",
          category: "housing"
        },
        {
          id: "guder-female-dorm",
          name: "Female Dormitory (Guder)",
          type: "housing",
          googleMapsLink: "https://maps.app.goo.gl/taavLsrHMF6T9tmWA",
          description: "Female student housing at Guder campus",
          hours: "24/7 with security",
          category: "housing"
        },
        {
          id: "guder-police-dorm",
          name: "Police Dormitory (Guder)",
          type: "housing",
          googleMapsLink: "https://maps.app.goo.gl/NaP8g2fub6nA6bXd7",
          description: "Housing for police personnel at Guder campus",
          hours: "Restricted access",
          category: "housing"
        },
        {
          id: "guder-cafe",
          name: "Guder Campus Café",
          type: "dining",
          googleMapsLink: "https://maps.app.goo.gl/wywJWYUDCaBsr86YA",
          description: "Coffee shop and snack bar at Guder campus",
          hours: "7AM-9PM Daily",
          category: "food"
        },
        {
          id: "guder-registrar",
          name: "Registrar Office (Guder)",
          type: "administrative",
          googleMapsLink: "https://maps.app.goo.gl/f1zztkKG1g6HCZk66",
          description: "Registration services at Guder campus",
          hours: "Mon-Fri: 8AM-5PM",
          category: "administration"
        },
        {
          id: "guder-launch",
          name: "Guder Campus Cafeteria",
          type: "dining",
          googleMapsLink: "https://maps.app.goo.gl/DXu8WSjWMJMgY5Qm9",
          description: "Dining hall at Guder campus",
          hours: "6:30AM-8:30PM Daily",
          category: "food"
        }
      ]
    },
    {
      id: "techno-campus",
      name: "Techno Campus (Hachaluu Hundessa)",
      description: "Technology and engineering focused campus",
      locations: [
        {
          id: "techno-cafe",
          name: "AU HHC Café",
          type: "dining",
          googleMapsLink: "https://maps.app.goo.gl/H4XLnciNzB8htg6WA",
          description: "Café at Techno Campus (Hachaluu Hundessa)",
          hours: "7AM-10PM Daily",
          category: "food"
        },
        {
          id: "techno-registrar",
          name: "Registrar Office (Techno Campus)",
          type: "administrative",
          googleMapsLink: "https://maps.app.goo.gl/JZXoy3MH5rbbV34d8",
          description: "Registration services at Techno Campus",
          hours: "Mon-Fri: 8AM-5PM",
          category: "administration"
        },
        {
          id: "techno-lounge",
          name: "Student Lounge (Techno Campus)",
          type: "student-life",
          googleMapsLink: "https://maps.app.goo.gl/9BLDZeuADFFXxboo7",
          description: "Student relaxation and study lounge",
          hours: "8AM-10PM Daily",
          category: "student-life"
        },
        {
          id: "techno-girls-dorm",
          name: "Female Dormitory (Techno Campus)",
          type: "housing",
          googleMapsLink: "https://maps.app.goo.gl/as3s3MWEYdQmg9PF7",
          description: "Female student housing at Techno Campus",
          hours: "24/7 with security",
          category: "housing"
        },
        {
          id: "techno-boys-dorm",
          name: "Male Dormitory (Techno Campus)",
          type: "housing",
          googleMapsLink: "https://maps.app.goo.gl/z1NomQ2TpsC2iByaA",
          description: "Male student housing at Techno Campus",
          hours: "24/7 with security",
          category: "housing"
        },
        {
          id: "techno-library",
          name: "Library (Techno Campus)",
          type: "academic",
          googleMapsLink: "https://maps.app.goo.gl/rxreD8ZFmNkkkPy68",
          description: "Library at Techno Campus",
          hours: "Mon-Sat: 8AM-10PM, Sun: 10AM-6PM",
          category: "academic"
        },
        {
          id: "techno-clinic",
          name: "Health Clinic (Techno Campus)",
          type: "health",
          googleMapsLink: "https://maps.app.goo.gl/wNSmMkBefsRv5tgP9",
          description: "Medical clinic at Techno Campus",
          hours: "Mon-Fri: 8AM-6PM",
          category: "health"
        },
        {
          id: "techno-market",
          name: "Campus Market (Techno Campus)",
          type: "shopping",
          googleMapsLink: "https://maps.app.goo.gl/AGd2R7L7gDDzJhyy5",
          description: "Convenience store at Techno Campus",
          hours: "7AM-9PM Daily",
          category: "shopping"
        }
      ]
    }
  ],
  
  // Transportation hubs
  transportation: [
    {
      id: "city-bus-station",
      name: "City Bus Station",
      type: "transportation",
      googleMapsLink: "https://maps.app.goo.gl/2AaSDouvxES7NGpu5",
      description: "Main city bus station for inter-city transportation",
      hours: "24/7",
      category: "transportation"
    },
    {
      id: "techno-bus-station",
      name: "Bus Station near Techno Campus",
      type: "transportation",
      googleMapsLink: "https://maps.app.goo.gl/Fe2AJinRiSENrL67A",
      description: "Local bus station serving Techno Campus area",
      hours: "5AM-10PM",
      category: "transportation"
    },
    {
      id: "guder-bus-station",
      name: "Guder Bus Station",
      type: "transportation",
      googleMapsLink: "https://maps.app.goo.gl/ANu3gtUzjKWc7M6L6",
      description: "Bus station serving Guder campus area",
      hours: "5AM-10PM",
      category: "transportation"
    }
  ],
  
  // Nearby community locations
  community: [
    {
      id: "main-orthodox-church",
      name: "Orthodox Church (Main Campus Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/fqBT2bqWHoJeaZfJA",
      description: "Orthodox church near main campus",
      hours: "Varies by service",
      category: "religious"
    },
    {
      id: "main-protestant-church",
      name: "Protestant Church (Main Campus Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/rN1U8Lxx1v8d4oMSA",
      description: "Protestant church near main campus",
      hours: "Varies by service",
      category: "religious"
    },
    {
      id: "main-mosque",
      name: "Mosque (Main Campus Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/eMjQ3LDGBk2Vg5BfA",
      description: "Mosque near main campus",
      hours: "Prayer times",
      category: "religious"
    },
    {
      id: "techno-orthodox-church",
      name: "Orthodox Church (Techno Campus Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/yC4QJJw5AAQymSQt7",
      description: "Orthodox church near Techno Campus",
      hours: "Varies by service",
      category: "religious"
    },
    {
      id: "techno-church",
      name: "Church (Techno Campus Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/9teALy84N6uMWL79A",
      description: "Church near Techno Campus",
      hours: "Varies by service",
      category: "religious"
    },
    {
      id: "techno-mosque",
      name: "Mosque (Techno Campus Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/jdFaTk6g5YB7pu3D9",
      description: "Mosque near Techno Campus",
      hours: "Prayer times",
      category: "religious"
    },
    {
      id: "guder-orthodox-church",
      name: "Orthodox Church (Guder Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/N3BywoVnEPdVwvSV6",
      description: "Orthodox church in Guder area",
      hours: "Varies by service",
      category: "religious"
    },
    {
      id: "guder-protestant-church",
      name: "Protestant Church (Guder Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/qhzZ8fqkF2gd6XESA",
      description: "Protestant church in Guder area",
      hours: "Varies by service",
      category: "religious"
    },
    {
      id: "guder-mosque",
      name: "Mosque (Guder Area)",
      type: "religious",
      googleMapsLink: "https://maps.app.goo.gl/ELVQSW5aXt4VLX548",
      description: "Mosque in Guder area",
      hours: "Prayer times",
      category: "religious"
    }
  ],
  
  // Healthcare facilities
  healthcare: [
    {
      id: "techno-hospital",
      name: "Hospital near Techno Campus",
      type: "healthcare",
      googleMapsLink: "https://maps.app.goo.gl/Fp1isk3YDHfq2Tjq7",
      description: "General hospital serving Techno Campus area",
      hours: "24/7 Emergency",
      category: "healthcare"
    },
    {
      id: "guder-hospital",
      name: "Hospital (Guder Area)",
      type: "healthcare",
      googleMapsLink: "https://maps.app.goo.gl/...", // Add if available
      description: "Hospital serving Guder area",
      hours: "24/7 Emergency",
      category: "healthcare"
    }
  ],
  
  // Commercial locations
  commercial: [
    {
      id: "techno-hotel",
      name: "Hotel near Techno Campus",
      type: "accommodation",
      googleMapsLink: "https://maps.app.goo.gl/m3FQDhfbnEDkqZgV8",
      description: "Hotel accommodation near Techno Campus",
      hours: "24/7 Reception",
      category: "commercial"
    },
    {
      id: "techno-marketplace",
      name: "Market Place (Techno Campus Area)",
      type: "shopping",
      googleMapsLink: "https://maps.app.goo.gl/km6tZCRBK1eNc96i9",
      description: "Local market and shopping area",
      hours: "7AM-8PM Daily",
      category: "commercial"
    },
    {
      id: "restaurant",
      name: "Restaurant",
      type: "dining",
      googleMapsLink: "https://maps.app.goo.gl/H4XLnciNzB8htg6WA", // Same as AU HHC Café
      description: "Restaurant serving various meals",
      hours: "7AM-10PM Daily",
      category: "food"
    }
  ],
  
  // Departments information
  departments: [
    {
      id: "computer-science",
      name: "Computer Science Department",
      head: "To be updated",
      email: "cs@university.edu.et",
      building: "Technology Building, Main Campus",
      phone: "+251-XXX-XXXXXX",
      courses: ["CS101", "CS201", "CS301", "CS401"],
      description: "Department of Computer Science and Engineering"
    },
    {
      id: "engineering",
      name: "Engineering Department",
      head: "To be updated",
      email: "engineering@university.edu.et",
      building: "Engineering Complex, Main Campus",
      phone: "+251-XXX-XXXXXX",
      courses: ["ENG101", "MECH201", "CIVIL301", "ELEC401"],
      description: "Various engineering disciplines"
    }
  ],
  
  // Emergency contacts
  emergencyContacts: [
    {
      id: "campus-security",
      name: "Campus Security",
      phone: "+251-XXX-XXXXXX",
      description: "24/7 campus security emergency line",
      type: "emergency"
    },
    {
      id: "ambulance",
      name: "Ambulance Service",
      phone: "907",
      description: "Emergency medical services",
      type: "emergency"
    },
    {
      id: "fire",
      name: "Fire Department",
      phone: "939",
      description: "Emergency fire services",
      type: "emergency"
    },
    {
      id: "police",
      name: "Police Emergency",
      phone: "911",
      description: "Police emergency services",
      type: "emergency"
    }
  ],
  
  // Administrative contacts
  contacts: [
    {
      id: "admissions",
      department: "Admissions Office",
      phone: "+251-XXX-XXXXXX",
      email: "admissions@university.edu.et",
      hours: "Mon-Fri: 8:30AM-5:30PM, Sat: 9AM-1PM",
      location: "Administration Building, Main Campus",
      description: "Student admissions and enrollment"
    },
    {
      id: "registrar",
      department: "Registrar Office",
      phone: "+251-XXX-XXXXXX",
      email: "registrar@university.edu.et",
      hours: "Mon-Fri: 8AM-5PM",
      location: "Multiple campuses (see campus locations)",
      description: "Student records and registration"
    },
    {
      id: "finance",
      department: "Finance Office",
      phone: "+251-XXX-XXXXXX",
      email: "finance@university.edu.et",
      hours: "Mon-Fri: 8:30AM-4:30PM",
      location: "Administration Building, Main Campus",
      description: "Tuition fees and financial matters"
    },
    {
      id: "student-affairs",
      department: "Student Affairs",
      phone: "+251-XXX-XXXXXX",
      email: "studentaffairs@university.edu.et",
      hours: "Mon-Fri: 8:30AM-5:30PM",
      location: "Student Center, Main Campus",
      description: "Student life, activities, and support"
    }
  ],
  
  // Frequently Asked Questions
  faqs: [
    {
      question: "How do I apply for admission?",
      answer: "Visit the Admissions Office in the Administration Building or apply online through the university portal. Required documents include completed application form, previous academic records, identification documents, and passport photos."
    },
    {
      question: "What are the tuition fees?",
      answer: "Tuition fees vary by program and student category. Contact the Finance Office for current fee structures and payment options. Payment plans and financial aid may be available for eligible students."
    },
    {
      question: "Where can I find accommodation?",
      answer: "The university provides dormitory accommodation on all campuses. Apply through the Student Affairs office. Off-campus housing options are also available in surrounding areas."
    },
    {
      question: "What medical services are available?",
      answer: "Each campus has a health clinic providing basic medical care. Emergency services are available 24/7 at the Main Campus clinic. For serious medical issues, nearby hospitals are accessible."
    },
    {
      question: "How do I get a student ID card?",
      answer: "Student ID cards are issued by the Registrar's office after registration is complete. Bring your admission letter and two passport photos to the Registrar's office at your campus."
    },
    {
      question: "Are there prayer facilities on campus?",
      answer: "Yes, prayer rooms are available on all campuses. Specific prayer times and facilities for different faiths are accommodated. See the Student Affairs office for more information."
    }
  ]
};