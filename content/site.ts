// Central source for verified profile details, consultation information and site navigation.

export type Publication = {
  type: "Articles" | "Talks" | "Studies";
  t: string;
  m: string;
};

export const site = {
  name: "Dr. Susheel Tyagi",
  role: "Consultant Physician · Internal Medicine & Diabetes Care",
  tagline: "MD in Internal Medicine and researcher providing diabetes care and adult medical consultations in Indirapuram, Ghaziabad.",

  phone: "+91 9625878756",
  whatsapp: "+91 9625878756",
  email: "",
  address: "Plot No.-14/3, Near SwarnJayanti Park, Niti Khand-2, Indirapuram, Ghaziabad-201014, Uttar Pradesh, India",
  hours: "Mon–Sat:-  12:30 PM–3:00 PM & 5:30 PM–7:00 PM   Sunday:-  12:00 PM–2:00 PM",
  map: "https://maps.google.com/?q=Indirapuram+Ghaziabad",
  chips: ["Thousands of patients cared for", "FACP (USA)", "16+ years of clinical experience"],
  slots: ["Afternoon", "Evening"],
  conditions: [
  {
    "icon": "stethoscope",
    "t": "Internal Medicine",
    "d": "Adult medical assessment and coordinated care.",
    "detail": "Review persistent symptoms, medical history and multiple conditions together."
  },
  {
    "icon": "drop",
    "t": "Diabetes",
    "d": "Individualised diabetes assessment and follow-up.",
    "detail": "Discuss glucose readings, medicines, monitoring and prevention of complications."
  },
  {
    "icon": "microbe",
    "t": "Infectious diseases",
    "d": "Assessment of suspected infections.",
    "detail": "Discuss fever, symptom duration, exposures and relevant investigations."
  },
  {
    "icon": "scale",
    "t": "Metabolic Health & Obesity",
    "d": "Medical assessment of metabolic and weight-related risks.",
    "detail": "Review weight history, blood glucose, lipids, blood pressure and realistic health goals."
  },
  {
    "icon": "stomach",
    "t": "Gastroenteritis",
    "d": "Assessment of vomiting, diarrhoea and digestive symptoms.",
    "detail": "Review symptom duration, hydration and possible exposures. Severe dehydration or blood in stool requires urgent assessment."
  },
  {
    "icon": "lungs",
    "t": "Respiratory",
    "d": "Assessment of cough and breathing-related concerns.",
    "detail": "Discuss cough, wheezing, triggers and previous respiratory reports. Sudden severe breathing difficulty requires emergency care."
  },
  {
    "icon": "pressure",
    "t": "Hypertension",
    "d": "Blood pressure assessment and ongoing monitoring.",
    "detail": "Review home blood pressure readings, medicines and cardiovascular risk factors."
  }
],
  steps: [
    { icon: "calendar", t: "1. Request a visit", d: "Book online or message the clinic on WhatsApp." },
    { icon: "user", t: "2. Share your history", d: "Bring past reports, current medicines and any glucose readings." },
    { icon: "stethoscope", t: "3. Consultation", d: "Review, examination and tests, as advised by the doctor." },
    { icon: "check", t: "4. Plan & follow-up", d: "A clear plan with a follow-up schedule you can keep to." },
  ],
  includes: [],
  glance: [
    { icon: "stethoscope", t: "Clinical focus", d: "Internal medicine and diabetes care" },
    { icon: "pin", t: "Practice", d: "Mediix Clinic, Indirapuram, Ghaziabad" },
    { icon: "clock", t: "Experience", d: "Over 16 years of clinical experience" },
  ],
  philosophy: [
    { icon: "user", t: "Listen first", d: "Your story, routine and worries shape the plan." },
    { icon: "book", t: "Explain clearly", d: "Plain-language explanations so you understand every step." },
    { icon: "check", t: "Plan together", d: "Realistic goals agreed with you, reviewed at every visit." },
  ],
  ethics: ["Consultations are guided by each patient's individual history and clinical needs.", "Patients should bring relevant reports and current medication details.", "Treatment decisions should be discussed directly with the treating clinician."],
  milestones: [
    { icon: "grad", y: "Medical degree", t: "MBBS and MD (Internal Medicine)", d: "Medical education including MD from King George's Medical University (KGMU)." },
    { icon: "stethoscope", y: "Specialist training", t: "Postgraduate Diploma", d: "PG Diploma, Royal College of Physicians, United Kingdom." },
    { icon: "award", y: "National & international fellowships", t: "Professional fellowships", d: "Fellow of the American College of Physicians (ACP), USA." },
    { icon: "pin", y: "Current clinical practice", t: "Mediix Clinic, Indirapuram", d: "Consultant physician serving patients in Indirapuram, Ghaziabad." },
  ],
  affiliations: [],
  interests: [],
  // publications: [],
  publications: [] as Publication[],
  testimonials: [],
  faqs: [
    { q: "Which health concerns can I discuss during a consultation?", a: "Consultation areas include type 1 and type 2 diabetes, hypertension, obesity, metabolic health and adult internal medicine. The doctor will advise whether your concern is within the scope of the clinic." },
    { q: "Where is Mediix Clinic located?", a: "Mediix Clinic is at 14/3, Niti Khand-2, Indirapuram, near Swarn Jayanti Park, Ghaziabad, Uttar Pradesh 201014." },
    { q: "What should I bring to my first appointment?", a: "Bring previous medical reports, a list of current medicines, relevant prescriptions and any home blood-glucose or blood-pressure readings." },
    { q: "How can I request an appointment?", a: "Use the Book Appointment option on this website, or contact the clinic by phone or WhatsApp to enquire about an appointment." },
    { q: "Can I discuss my home blood sugar or blood pressure readings?", a: "Yes. Bring any readings you have recorded at home, along with the dates and times if available, so the doctor can review them during your consultation." },
  ],
  reach: [],
  nav: [
    ["Home", "/"], ["Specialities", "/specialities"], ["Research & Vision", "/research-vision"], ["About", "/about"], ["Contact", "/contact"],
  ] as [string, string][],
};
