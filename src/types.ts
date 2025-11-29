export interface Campus {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnings: string;
  video?: string;
  image?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
  profit: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}
