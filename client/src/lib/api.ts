import axios from "axios";
import project1 from "@assets/generated_images/luxury_villa_with_pool.png";
import project2 from "@assets/generated_images/commercial_skyscraper_low_angle.png";
import project3 from "@assets/generated_images/modern_interior_living_room.png";
import client1 from "@assets/generated_images/professional_man_headshot.png";
import client2 from "@assets/generated_images/professional_woman_headshot.png";
import client3 from "@assets/generated_images/senior_executive_headshot.png";

// Types
export interface Project {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface Client {
  id: string;
  name: string;
  designation: string;
  description: string;
  image: string;
}

export interface Contact {
  id: string;
  fullName: string;
  email: string;
  mobileNumber: string;
  city: string;
  date: string;
}

export interface Subscriber {
  id: string;
  email: string;
  date: string;
}

// Initial Data
const INITIAL_PROJECTS: Project[] = [
  {
    id: "1",
    name: "Azure Villa",
    description: "A luxury waterfront villa with infinity pool and smart home integration.",
    image: project1,
  },
  {
    id: "2",
    name: "Skyline Tower",
    description: "Award-winning commercial high-rise in the financial district.",
    image: project2,
  },
  {
    id: "3",
    name: "The Loft",
    description: "Modern minimalist interior renovation for a penthouse apartment.",
    image: project3,
  },
];

const INITIAL_CLIENTS: Client[] = [
  {
    id: "1",
    name: "James Wilson",
    designation: "CEO, TechCorp",
    description: "Exceptional attention to detail. They transformed our vision into reality perfectly.",
    image: client1,
  },
  {
    id: "2",
    name: "Sarah Chen",
    designation: "Founder, Chen Designs",
    description: "Professional, timely, and incredibly talented. Highly recommended for any large scale project.",
    image: client2,
  },
  {
    id: "3",
    name: "Robert Fox",
    designation: "Director, Fox Estate",
    description: "The best construction and design firm we have worked with in over 20 years of business.",
    image: client3,
  },
];

// Mock API with LocalStorage
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

// Helper to get from local storage or default
const getStorage = <T>(key: string, defaultData: T): T => {
  const stored = localStorage.getItem(key);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(key, JSON.stringify(defaultData));
  return defaultData;
};

const setStorage = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// API Methods
export const api = {
  // Projects
  getProjects: async (): Promise<Project[]> => {
    await delay(500);
    return getStorage("projects", INITIAL_PROJECTS);
  },
  addProject: async (project: Omit<Project, "id">): Promise<Project> => {
    await delay(500);
    const projects = getStorage("projects", INITIAL_PROJECTS);
    const newProject = { ...project, id: Math.random().toString(36).substr(2, 9) };
    setStorage("projects", [...projects, newProject]);
    return newProject;
  },

  // Clients
  getClients: async (): Promise<Client[]> => {
    await delay(500);
    return getStorage("clients", INITIAL_CLIENTS);
  },
  addClient: async (client: Omit<Client, "id">): Promise<Client> => {
    await delay(500);
    const clients = getStorage("clients", INITIAL_CLIENTS);
    const newClient = { ...client, id: Math.random().toString(36).substr(2, 9) };
    setStorage("clients", [...clients, newClient]);
    return newClient;
  },

  // Contacts
  submitContact: async (contact: Omit<Contact, "id" | "date">): Promise<Contact> => {
    await delay(800);
    const contacts = getStorage("contacts", []);
    const newContact = { 
      ...contact, 
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString()
    };
    setStorage("contacts", [...contacts, newContact]);
    return newContact;
  },
  getContacts: async (): Promise<Contact[]> => {
    await delay(500);
    return getStorage("contacts", []);
  },

  // Newsletter
  subscribeNewsletter: async (email: string): Promise<Subscriber> => {
    await delay(600);
    const subscribers = getStorage("subscribers", []);
    const newSubscriber = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      date: new Date().toISOString()
    };
    setStorage("subscribers", [...subscribers, newSubscriber]);
    return newSubscriber;
  },
  getSubscribers: async (): Promise<Subscriber[]> => {
    await delay(500);
    return getStorage("subscribers", []);
  }
};
