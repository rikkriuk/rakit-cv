import type { FieldStepFormConfig } from "../components/StepForm";

export const STEPS = [
   { title: "Personal Info", subtitle: "Informasi dasar tentang kamu" },
   { title: "Online Presence", subtitle: "Profil & link online kamu" },
   { title: "About You", subtitle: "Foto & bio singkat" },
   { title: "Work Preference", subtitle: "Preferensi pekerjaan kamu" },
   { title: "Education", subtitle: "Latar belakang pendidikan" },
]

export const STEP_FIELDS: FieldStepFormConfig[][] = [
   [
      { key: "fullName", label: "Nama Lengkap", placeholder: "John Doe" },
      { key: "jobTitle", label: "Pekerjaan", placeholder: "Software Developer" },
      { key: "phone", label: "Nomor HP", placeholder: "085795392188", type: "text" },
      { key: "city", label: "Kota / Lokasi", placeholder: "Bandung, Jawa Barat" },
   ],
   [
      { key: "linkedin", label: "LinkedIn", placeholder: "https://linkedin.com/in/username" },
      { key: "portfolio", label: "Portfolio URL", placeholder: "https://yourportfolio.com" },
      { key: "github", label: "GitHub (Opsional)", placeholder: "https://github.com/username", sideLabel: "Developer profile" },
      { key: "publicEmail", label: "Public Email (Opsional)", placeholder: "hello@example.com", sideLabel: "For direct contact" },
   ],
   [
      {
         key: "bio",
         label: "Bio Singkat",
         placeholder: "Ceritakan sedikit tentang dirimu...",
         type: "textarea"
      }
   ],
   [
      { key: "experienceLevel", label: "Level Pengalaman", placeholder: "Fresh Graduate / 1-3 thn / 3+ thn" },
      { key: "workType", label: "Tipe Kerja", placeholder: "Remote / Onsite / Hybrid" },
      { key: "industry", label: "Industri", placeholder: "Technology, Design, dll" },
   ],
   [
      { key: "lastEducation", label: "Pendidikan Terakhir", placeholder: "S1" },
      { key: "major", label: "Jurusan", placeholder: "Teknik Informatika" },
      { key: "university", label: "Universitas", placeholder: "Universitas Padjadjaran" },
      { key: "graduationYear", label: "Tahun Lulus", placeholder: "2024", type: "text" },
   ],
];