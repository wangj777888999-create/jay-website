export type EducationItem = {
  school: string
  degree: string
  period: string
}

export type ExperienceItem = {
  company: string
  title: string
  period: string
  description: string
}

export type Profile = {
  name: string
  title: string
  intro: string
  location: string
  email: string
  github: string
  linkedin: string
  skills: string[]
  education: EducationItem[]
  experience: ExperienceItem[]
  strengths: string[]
}

