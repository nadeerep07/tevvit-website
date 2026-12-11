import type { DemoIndustry } from "./demoSession";
import { formatAed } from "./currency";

export type DemoStatus =
  | "NEW"
  | "QUOTED"
  | "IN_PROGRESS"
  | "READY"
  | "COMPLETED";

export type DemoQuoteState = "NONE" | "SENT" | "APPROVED" | "DECLINED";

export type DemoOrder = {
  id: string;
  customer: string;
  customerPhone: string;
  category: string;
  brand: string;
  item: string;
  issue: string;
  technician: string;
  status: DemoStatus;
  quoteState: DemoQuoteState;
  quoteVersion: number;
  amount: number;
  paid: boolean;
  whatsappEnabled: boolean;
  progressUpdatesEnabled: boolean;
  createdAt: string;
  updatedAt: string;
  priority: "Standard" | "Priority";
};

export type DemoActivityEvent = {
  id: string;
  orderId: string;
  title: string;
  detail: string;
  time: string;
  channel: "staff" | "whatsapp" | "payment" | "system";
};

export type IndustryTemplate = {
  itemTerm: string;
  serviceCenterLabel: string;
  categories: string[];
  technicians: {
    name: string;
    role: string;
    initials: string;
    completedWeek: number;
  }[];
  sampleDraft: {
    customer: string;
    customerPhone: string;
    category: string;
    brand: string;
    item: string;
    issue: string;
    technician: string;
    whatsappEnabled: boolean;
    progressUpdatesEnabled: boolean;
  };
  defaultQuoteAmount: number;
  weeklyBaseline: {
    day: string;
    revenue: number;
    completed: number;
  }[];
  seedOrders: DemoOrder[];
  seedActivities: DemoActivityEvent[];
};

const TEMPLATES: Record<DemoIndustry, IndustryTemplate> = {
  "Electronics repair": {
    itemTerm: "device",
    serviceCenterLabel: "Main Service Center",
    categories: ["Smartphones", "Laptops", "Televisions", "Audio & Tablets"],
    technicians: [
      {
        name: "Bilal Ahmed",
        role: "Display & Board Specialist",
        initials: "BA",
        completedWeek: 14,
      },
      {
        name: "Sana Kapoor",
        role: "Diagnostics Technician",
        initials: "SK",
        completedWeek: 11,
      },
      {
        name: "Faisal Al Harbi",
        role: "Mobile & Audio Technician",
        initials: "FH",
        completedWeek: 9,
      },
    ],
    sampleDraft: {
      customer: "Khalid Al Nuaimi",
      customerPhone: "+971 50 412 0198",
      category: "Smartphones",
      brand: "Apple",
      item: "iPhone 15 Pro",
      issue: "Cracked OLED display and touch response intermittent after drop",
      technician: "Bilal Ahmed",
      whatsappEnabled: true,
      progressUpdatesEnabled: true,
    },
    defaultQuoteAmount: 640,
    weeklyBaseline: [
      { day: "Sat", revenue: 2850, completed: 5 },
      { day: "Sun", revenue: 3620, completed: 7 },
      { day: "Mon", revenue: 4480, completed: 8 },
      { day: "Tue", revenue: 3290, completed: 6 },
      { day: "Wed", revenue: 5120, completed: 9 },
      { day: "Thu", revenue: 4190, completed: 7 },
    ],
    seedOrders: [
      {
        id: "WO-1042",
        customer: "Tariq Al Mansoori",
        customerPhone: "+971 50 482 1930",
        category: "Televisions",
        brand: "Samsung",
        item: 'Samsung 65" QLED Q80C',
        issue: "No picture after power surge; audio plays normally",
        technician: "Bilal Ahmed",
        status: "NEW",
        quoteState: "NONE",
        quoteVersion: 0,
        amount: 780,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Today, 09:15",
        updatedAt: "12 mins ago",
        priority: "Priority",
      },
      {
        id: "WO-1041",
        customer: "Nadia Al Hashimi",
        customerPhone: "+971 55 319 4820",
        category: "Smartphones",
        brand: "Apple",
        item: "iPhone 14 Pro Max",
        issue: "Display glass replacement & True Tone calibration",
        technician: "Sana Kapoor",
        status: "QUOTED",
        quoteState: "SENT",
        quoteVersion: 1,
        amount: 490,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Today, 08:40",
        updatedAt: "28 mins ago",
        priority: "Standard",
      },
      {
        id: "WO-1040",
        customer: "Omar Al Suwaidi",
        customerPhone: "+971 52 910 3342",
        category: "Laptops",
        brand: "Dell",
        item: "Dell XPS 15 9530",
        issue: "USB-C charging port repair and thermal repaste",
        technician: "Faisal Al Harbi",
        status: "IN_PROGRESS",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 540,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Yesterday, 16:20",
        updatedAt: "1 hr ago",
        priority: "Standard",
      },
      {
        id: "WO-1039",
        customer: "Maya Thomas",
        customerPhone: "+971 56 774 1209",
        category: "Audio & Tablets",
        brand: "Apple",
        item: 'iPad Pro 12.9" M2',
        issue: "Battery replacement & diagnostics check",
        technician: "Sana Kapoor",
        status: "READY",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 460,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Yesterday, 11:05",
        updatedAt: "2 hrs ago",
        priority: "Standard",
      },
      {
        id: "WO-1038",
        customer: "Rami Haddad",
        customerPhone: "+971 50 661 8432",
        category: "Laptops",
        brand: "Apple",
        item: "MacBook Air M2",
        issue: "Trackpad module replacement & full cleaning",
        technician: "Bilal Ahmed",
        status: "COMPLETED",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 620,
        paid: true,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "08 Dec, 14:10",
        updatedAt: "Yesterday",
        priority: "Standard",
      },
    ],
    seedActivities: [
      {
        id: "act-1",
        orderId: "WO-1042",
        title: "Work order registered",
        detail: 'Tariq Al Mansoori — Samsung 65" QLED Q80C logged at intake.',
        time: "09:15",
        channel: "staff",
      },
      {
        id: "act-2",
        orderId: "WO-1041",
        title: "Quotation sent via WhatsApp",
        detail: `${formatAed(490)} estimate delivered to Nadia Al Hashimi (simulated).`,
        time: "08:52",
        channel: "whatsapp",
      },
      {
        id: "act-3",
        orderId: "WO-1039",
        title: "Ready for collection alert",
        detail: "Maya Thomas notified that iPad Pro M2 is ready for pickup.",
        time: "Yesterday",
        channel: "whatsapp",
      },
      {
        id: "act-4",
        orderId: "WO-1038",
        title: "Payment collected & handover",
        detail: `${formatAed(620)} settled for MacBook Air M2.`,
        time: "Yesterday",
        channel: "payment",
      },
    ],
  },

  "Home appliance services": {
    itemTerm: "appliance",
    serviceCenterLabel: "Service Operations Desk",
    categories: [
      "Air Conditioning",
      "Washing Machines",
      "Refrigerators",
      "Kitchen Appliances",
    ],
    technicians: [
      {
        name: "Sana Kapoor",
        role: "HVAC & Cooling Specialist",
        initials: "SK",
        completedWeek: 15,
      },
      {
        name: "Bilal Ahmed",
        role: "Senior Appliance Technician",
        initials: "BA",
        completedWeek: 12,
      },
      {
        name: "Faisal Al Harbi",
        role: "Electrical & Motor Specialist",
        initials: "FH",
        completedWeek: 8,
      },
    ],
    sampleDraft: {
      customer: "Layla Al Mazrouei",
      customerPhone: "+971 50 823 4410",
      category: "Air Conditioning",
      brand: "Daikin",
      item: "Daikin Split AC 2.0T",
      issue: "Weak cooling performance and condensation dripping indoors",
      technician: "Sana Kapoor",
      whatsappEnabled: true,
      progressUpdatesEnabled: true,
    },
    defaultQuoteAmount: 380,
    weeklyBaseline: [
      { day: "Sat", revenue: 2420, completed: 5 },
      { day: "Sun", revenue: 3180, completed: 6 },
      { day: "Mon", revenue: 3960, completed: 8 },
      { day: "Tue", revenue: 2890, completed: 6 },
      { day: "Wed", revenue: 4640, completed: 9 },
      { day: "Thu", revenue: 3740, completed: 7 },
    ],
    seedOrders: [
      {
        id: "WO-1042",
        customer: "Omar Al Suwaidi",
        customerPhone: "+971 55 910 3342",
        category: "Air Conditioning",
        brand: "LG",
        item: "LG Dual Inverter Split AC",
        issue: "Low airflow and intermittent compressor cycling",
        technician: "Sana Kapoor",
        status: "NEW",
        quoteState: "NONE",
        quoteVersion: 0,
        amount: 420,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Today, 09:10",
        updatedAt: "15 mins ago",
        priority: "Priority",
      },
      {
        id: "WO-1041",
        customer: "Nadia Al Hashimi",
        customerPhone: "+971 50 319 4820",
        category: "Washing Machines",
        brand: "Bosch",
        item: "Bosch Serie 6 Front Load",
        issue: "Drain pump error E18 during final spin cycle",
        technician: "Bilal Ahmed",
        status: "QUOTED",
        quoteState: "SENT",
        quoteVersion: 1,
        amount: 450,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Today, 08:30",
        updatedAt: "35 mins ago",
        priority: "Standard",
      },
      {
        id: "WO-1040",
        customer: "Tariq Al Mansoori",
        customerPhone: "+971 52 482 1930",
        category: "Refrigerators",
        brand: "Samsung",
        item: "Samsung Twin Cooling Plus",
        issue: "Evaporator fan noise and freezer thermostat calibration",
        technician: "Sana Kapoor",
        status: "IN_PROGRESS",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 510,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Yesterday, 15:40",
        updatedAt: "1 hr ago",
        priority: "Standard",
      },
      {
        id: "WO-1039",
        customer: "Maya Thomas",
        customerPhone: "+971 56 774 1209",
        category: "Kitchen Appliances",
        brand: "Siemens",
        item: "Siemens iQ500 Built-in Oven",
        issue: "Heating element replacement and temperature check",
        technician: "Faisal Al Harbi",
        status: "READY",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 390,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Yesterday, 10:15",
        updatedAt: "2 hrs ago",
        priority: "Standard",
      },
      {
        id: "WO-1038",
        customer: "Rami Haddad",
        customerPhone: "+971 50 661 8432",
        category: "Washing Machines",
        brand: "LG",
        item: "LG Direct Drive 9kg",
        issue: "Door seal gasket replacement & balance test",
        technician: "Bilal Ahmed",
        status: "COMPLETED",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 520,
        paid: true,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "08 Dec, 13:20",
        updatedAt: "Yesterday",
        priority: "Standard",
      },
    ],
    seedActivities: [
      {
        id: "act-1",
        orderId: "WO-1042",
        title: "Service request logged",
        detail: "Omar Al Suwaidi — LG Dual Inverter Split AC registered.",
        time: "09:10",
        channel: "staff",
      },
      {
        id: "act-2",
        orderId: "WO-1041",
        title: "Quotation sent via WhatsApp",
        detail: `${formatAed(450)} estimate sent to Nadia Al Hashimi (simulated).`,
        time: "08:45",
        channel: "whatsapp",
      },
      {
        id: "act-3",
        orderId: "WO-1039",
        title: "Service ready notification",
        detail: "Maya Thomas notified that Siemens Oven is ready for handover.",
        time: "Yesterday",
        channel: "whatsapp",
      },
      {
        id: "act-4",
        orderId: "WO-1038",
        title: "Payment collected & closed",
        detail: `${formatAed(520)} settled for LG Direct Drive 9kg.`,
        time: "Yesterday",
        channel: "payment",
      },
    ],
  },

  "General service business": {
    itemTerm: "service item",
    serviceCenterLabel: "Operations Workspace",
    categories: [
      "Equipment Servicing",
      "Diagnostics & Repair",
      "Preventive Maintenance",
      "Component Replacement",
    ],
    technicians: [
      {
        name: "Bilal Ahmed",
        role: "Lead Service Technician",
        initials: "BA",
        completedWeek: 13,
      },
      {
        name: "Sana Kapoor",
        role: "Operations Specialist",
        initials: "SK",
        completedWeek: 11,
      },
      {
        name: "Faisal Al Harbi",
        role: "Field Service Engineer",
        initials: "FH",
        completedWeek: 10,
      },
    ],
    sampleDraft: {
      customer: "Khalid Al Nuaimi",
      customerPhone: "+971 50 412 0198",
      category: "Equipment Servicing",
      brand: "La Marzocco",
      item: "Commercial Espresso Unit",
      issue: "Boiler pressure drop and steam valve seal inspection required",
      technician: "Bilal Ahmed",
      whatsappEnabled: true,
      progressUpdatesEnabled: true,
    },
    defaultQuoteAmount: 480,
    weeklyBaseline: [
      { day: "Sat", revenue: 2640, completed: 5 },
      { day: "Sun", revenue: 3410, completed: 6 },
      { day: "Mon", revenue: 4220, completed: 8 },
      { day: "Tue", revenue: 3150, completed: 6 },
      { day: "Wed", revenue: 4890, completed: 9 },
      { day: "Thu", revenue: 3980, completed: 7 },
    ],
    seedOrders: [
      {
        id: "WO-1042",
        customer: "Tariq Al Mansoori",
        customerPhone: "+971 50 482 1930",
        category: "Diagnostics & Repair",
        brand: "Samsung",
        item: "Commercial Display Unit 55\"",
        issue: "Power supply module inspection and backlight diagnostics",
        technician: "Bilal Ahmed",
        status: "NEW",
        quoteState: "NONE",
        quoteVersion: 0,
        amount: 460,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Today, 09:20",
        updatedAt: "10 mins ago",
        priority: "Priority",
      },
      {
        id: "WO-1041",
        customer: "Nadia Al Hashimi",
        customerPhone: "+971 55 319 4820",
        category: "Preventive Maintenance",
        brand: "Daikin",
        item: "Split Cooling Unit",
        issue: "Seasonal servicing, filter replacement and airflow calibration",
        technician: "Sana Kapoor",
        status: "QUOTED",
        quoteState: "SENT",
        quoteVersion: 1,
        amount: 390,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Today, 08:35",
        updatedAt: "30 mins ago",
        priority: "Standard",
      },
      {
        id: "WO-1040",
        customer: "Omar Al Suwaidi",
        customerPhone: "+971 52 910 3342",
        category: "Component Replacement",
        brand: "Bosch",
        item: "Industrial Vacuum System",
        issue: "Motor carbon brush replacement and suction test",
        technician: "Faisal Al Harbi",
        status: "IN_PROGRESS",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 510,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Yesterday, 16:00",
        updatedAt: "1 hr ago",
        priority: "Standard",
      },
      {
        id: "WO-1039",
        customer: "Maya Thomas",
        customerPhone: "+971 56 774 1209",
        category: "Component Replacement",
        brand: "Apple",
        item: "Portable Workstation",
        issue: "Battery replacement and thermal servicing",
        technician: "Bilal Ahmed",
        status: "READY",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 550,
        paid: false,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "Yesterday, 11:30",
        updatedAt: "2 hrs ago",
        priority: "Standard",
      },
      {
        id: "WO-1038",
        customer: "Rami Haddad",
        customerPhone: "+971 50 661 8432",
        category: "Equipment Servicing",
        brand: "Epson",
        item: "POS Thermal Printer Fleet (x3)",
        issue: "Cutter blade servicing and printhead calibration",
        technician: "Sana Kapoor",
        status: "COMPLETED",
        quoteState: "APPROVED",
        quoteVersion: 1,
        amount: 490,
        paid: true,
        whatsappEnabled: true,
        progressUpdatesEnabled: true,
        createdAt: "08 Dec, 14:45",
        updatedAt: "Yesterday",
        priority: "Standard",
      },
    ],
    seedActivities: [
      {
        id: "act-1",
        orderId: "WO-1042",
        title: "Work order created",
        detail: "Tariq Al Mansoori — Commercial Display Unit logged.",
        time: "09:20",
        channel: "staff",
      },
      {
        id: "act-2",
        orderId: "WO-1041",
        title: "Quotation delivered",
        detail: `${formatAed(390)} estimate sent via WhatsApp to Nadia Al Hashimi.`,
        time: "08:50",
        channel: "whatsapp",
      },
      {
        id: "act-3",
        orderId: "WO-1039",
        title: "Ready for collection",
        detail: "Maya Thomas notified that Portable Workstation is ready.",
        time: "Yesterday",
        channel: "whatsapp",
      },
      {
        id: "act-4",
        orderId: "WO-1038",
        title: "Payment recorded & closed",
        detail: `${formatAed(490)} collected for POS Thermal Printer Fleet.`,
        time: "Yesterday",
        channel: "payment",
      },
    ],
  },
};

export function getIndustryTemplate(industry: DemoIndustry): IndustryTemplate {
  return TEMPLATES[industry] ?? TEMPLATES["General service business"];
}
