export interface Service {
  id: number;
  title: string;
  description: string;
  iconName: string;
  symptoms: string[];
}

export interface Review {
  id: number;
  author: string;
  stars: number;
  text: string;
  date: string;
}

export interface FAQ {
  id: number;
  question: string;
  answer: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "bot";
  content: string;
  timestamp: Date;
}

export interface BookingFormData {
  fullName: string;
  mobileNumber: string;
  age: string;
  problem: string;
  preferredDate: string;
}
