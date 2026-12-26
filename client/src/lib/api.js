import project1 from "../assets/generated_images/luxury_villa_with_pool.png";
import project2 from "../assets/generated_images/commercial_skyscraper_low_angle.png";
import project3 from "../assets/generated_images/modern_interior_living_room.png";

import client1 from "../assets/generated_images/professional_man_headshot.png";
import client2 from "../assets/generated_images/professional_woman_headshot.png";
import client3 from "../assets/generated_images/senior_executive_headshot.png";

// Initial Data
const INITIAL_PROJECTS = [
  {
    id: "1",
    name: "Azure Villa",
    description:
      "A luxury waterfront villa with infinity pool and smart home integration.",
    image: project1,
  },
  {
    id: "2",
    name: "Skyline Tower",
    description:
      "Award-winning commercial high-rise in the financial district.",
    image: project2,
  },
  {
    id: "3",
    name: "The Loft",
    description:
      "Modern minimalist interior renovation for a penthouse apartment.",
    image: project3,
  },
];

const INITIAL_CLIENTS = [
  {
    id: "1",
    name: "James Wilson",
    designation: "CEO, TechCorp",
    description:
      "Exceptional attention to detail. They transformed our vision into reality perfectly.",
    image: client1,
  },
  {
    id: "2",
    name: "Sarah Chen",
    designation: "Founder, Chen Designs",
    description:
      "Professional, timely, and incredibly talented. Highly recommended for any large scale project.",
    image: client2,
  },
  {
    id: "3",
    name: "Robert Fox",
    designation: "Director, Fox Estate",
    description:
      "The best construction and design firm we have worked with in over 20 years of business.",
    image: client3,
  },
];

// Mock API with LocalStorage
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getStorage = (key, defaultData) => {
  const stored = localStorage.getItem(key);

  if (stored) {
    const data = JSON.parse(stored);

    if (key === "projects" || key === "clients") {
      return data.map((item) => {
        const original = defaultData.find(
          (entry) => entry.id === item.id
        );

        return original
          ? { ...item, image: original.image }
          : item;
      });
    }

    return data;
  }

  localStorage.setItem(key, JSON.stringify(defaultData));
  return defaultData;
};

const setStorage = (key, data) => {
  localStorage.setItem(key, JSON.stringify(data));
};

// API Methods
export const api = {
  getProjects: async () => {
    await delay(500);
    return getStorage("projects", INITIAL_PROJECTS);
  },

  addProject: async (project) => {
    await delay(500);
    const projects = getStorage("projects", INITIAL_PROJECTS);
    const newProject = {
      ...project,
      id: Math.random().toString(36).substr(2, 9),
    };
    setStorage("projects", [...projects, newProject]);
    return newProject;
  },

  getClients: async () => {
    await delay(500);
    return getStorage("clients", INITIAL_CLIENTS);
  },

  addClient: async (client) => {
    await delay(500);
    const clients = getStorage("clients", INITIAL_CLIENTS);
    const newClient = {
      ...client,
      id: Math.random().toString(36).substr(2, 9),
    };
    setStorage("clients", [...clients, newClient]);
    return newClient;
  },

  submitContact: async (contact) => {
    await delay(800);
    const contacts = getStorage("contacts", []);
    const newContact = {
      ...contact,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString(),
    };
    setStorage("contacts", [...contacts, newContact]);
    return newContact;
  },

  getContacts: async () => {
    await delay(500);
    return getStorage("contacts", []);
  },

  subscribeNewsletter: async (email) => {
    await delay(600);
    const subscribers = getStorage("subscribers", []);
    const newSubscriber = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      date: new Date().toISOString(),
    };
    setStorage("subscribers", [...subscribers, newSubscriber]);
    return newSubscriber;
  },

  getSubscribers: async () => {
    await delay(500);
    return getStorage("subscribers", []);
  },
};
