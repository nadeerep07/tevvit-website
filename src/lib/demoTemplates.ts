import type { DemoIndustry } from "./demoSession";

export type DemoStatus =
  | "NEW"
  | "QUOTED"
  | "IN_PROGRESS"
  | "READY"
  | "COMPLETED";

export type DemoQuoteState = "NONE" | "SENT" | "APPROVED" | "DECLINED";

export type DemoPromise = { label: string; late: boolean };

export type DemoOrder = {
  id: string;
  customer: string;
  customerPhone: string;
  category: string;
  item: string;
  issue: string;
  technician: string;
  status: DemoStatus;
  quoteState: DemoQuoteState;
  approvedVia?: "whatsapp" | "shop";
  /** The estimate. It counts as agreed only after the customer said yes. */
  amount: number;
  paid: boolean;
  /** True once the visitor did something with it. Everything before that is older. */
  changed?: boolean;
  createdAt: string;
  promised: DemoPromise | null;
  photos?: string[];
};

export type DemoActivityEvent = {
  id: string;
  orderId: string;
  title: string;
  time: string;
};

export type DemoDraft = {
  customer: string;
  customerPhone: string;
  category: string;
  item: string;
  issue: string;
  promised: DemoPromise | null;
  /** Addresses of pictures on the visitor's device. */
  photos?: string[];
};

export type IndustryTemplate = {
  itemTerm: string;
  categories: string[];
  technicians: string[];
  sampleDraft: DemoDraft;
  suggestedPrice: number;
  /** Sample money collected on the six days before today. */
  previousDays: number[];
};

type SampleJob = {
  category: string;
  item: string;
  issue: string;
  technician: string;
  amount: number;
};

type IndustrySample = IndustryTemplate & {
  /** One job per sample order below, in the same order. */
  jobs: [SampleJob, SampleJob, SampleJob, SampleJob, SampleJob];
};

const TECHNICIANS = ["Bilal Ahmed", "Sana Kapoor", "Faisal Al Harbi"];

/** Made-up customers. The phone numbers are placeholders, not real lines. */
const SAMPLE_ORDERS: (Pick<
  DemoOrder,
  | "customer"
  | "customerPhone"
  | "status"
  | "quoteState"
  | "createdAt"
  | "promised"
> & { number: number })[] = [
  {
    number: 42,
    customer: "Tariq Al Mansoori",
    customerPhone: "+971 50 000 0142",
    status: "NEW",
    quoteState: "NONE",
    createdAt: "Today, 09:15",
    promised: { label: "Due tomorrow", late: false },
  },
  {
    number: 41,
    customer: "Nadia Al Hashimi",
    customerPhone: "+971 50 000 0141",
    status: "QUOTED",
    quoteState: "SENT",
    createdAt: "Today, 08:40",
    promised: { label: "Due tomorrow", late: false },
  },
  {
    number: 40,
    customer: "Omar Al Suwaidi",
    customerPhone: "+971 50 000 0140",
    status: "IN_PROGRESS",
    quoteState: "APPROVED",
    createdAt: "3 days ago, 16:20",
    promised: { label: "1 day late", late: true },
  },
  {
    number: 39,
    customer: "Maya Thomas",
    customerPhone: "+971 50 000 0139",
    status: "READY",
    quoteState: "APPROVED",
    createdAt: "Yesterday, 11:05",
    promised: { label: "Due today", late: false },
  },
  {
    number: 38,
    customer: "Rami Haddad",
    customerPhone: "+971 50 000 0138",
    status: "COMPLETED",
    quoteState: "APPROVED",
    createdAt: "2 days ago, 14:10",
    promised: null,
  },
];

const NEXT_ORDER_NUMBER = 43;

const SAMPLES: Record<DemoIndustry, IndustrySample> = {
  "Electronics repair": {
    itemTerm: "device",
    categories: ["Smartphones", "Laptops", "Televisions", "Audio & Tablets"],
    technicians: TECHNICIANS,
    sampleDraft: {
      customer: "Khalid Al Nuaimi",
      customerPhone: "+971 50 000 0143",
      category: "Smartphones",
      item: "iPhone 15 Pro",
      issue: "Screen cracked after a fall, touch works only sometimes",
      promised: { label: "Due tomorrow", late: false },
    },
    suggestedPrice: 640,
    previousDays: [2850, 3620, 4480, 3290, 5120, 4190],
    jobs: [
      {
        category: "Televisions",
        item: 'Samsung 65" QLED TV',
        issue: "No picture after a power cut, sound works",
        technician: "Bilal Ahmed",
        amount: 780,
      },
      {
        category: "Smartphones",
        item: "iPhone 14 Pro Max",
        issue: "Screen glass is broken",
        technician: "Sana Kapoor",
        amount: 490,
      },
      {
        category: "Laptops",
        item: "Dell XPS 15",
        issue: "Does not charge, gets hot",
        technician: "Faisal Al Harbi",
        amount: 540,
      },
      {
        category: "Audio & Tablets",
        item: 'iPad Pro 12.9"',
        issue: "Battery empties quickly",
        technician: "Sana Kapoor",
        amount: 460,
      },
      {
        category: "Laptops",
        item: "MacBook Air M2",
        issue: "Trackpad does not click",
        technician: "Bilal Ahmed",
        amount: 620,
      },
    ],
  },

  "Home appliance services": {
    itemTerm: "appliance",
    categories: [
      "Air Conditioning",
      "Washing Machines",
      "Refrigerators",
      "Kitchen Appliances",
    ],
    technicians: TECHNICIANS,
    sampleDraft: {
      customer: "Layla Al Mazrouei",
      customerPhone: "+971 50 000 0143",
      category: "Air Conditioning",
      item: "Daikin split AC",
      issue: "Not cooling well, water drips inside",
      promised: { label: "Due tomorrow", late: false },
    },
    suggestedPrice: 380,
    previousDays: [2420, 3180, 3960, 2890, 4640, 3740],
    jobs: [
      {
        category: "Air Conditioning",
        item: "LG split AC",
        issue: "Weak air, compressor keeps stopping",
        technician: "Sana Kapoor",
        amount: 420,
      },
      {
        category: "Washing Machines",
        item: "Bosch front load washer",
        issue: "Stops before the last spin, error E18",
        technician: "Bilal Ahmed",
        amount: 450,
      },
      {
        category: "Refrigerators",
        item: "Samsung fridge",
        issue: "Loud fan, freezer not cold enough",
        technician: "Sana Kapoor",
        amount: 510,
      },
      {
        category: "Kitchen Appliances",
        item: "Siemens built-in oven",
        issue: "Does not heat up",
        technician: "Faisal Al Harbi",
        amount: 390,
      },
      {
        category: "Washing Machines",
        item: "LG washer 9 kg",
        issue: "Water leaks from the door",
        technician: "Bilal Ahmed",
        amount: 520,
      },
    ],
  },

  "General service business": {
    itemTerm: "item",
    categories: ["Equipment Service", "Repair", "Maintenance", "Parts"],
    technicians: TECHNICIANS,
    sampleDraft: {
      customer: "Khalid Al Nuaimi",
      customerPhone: "+971 50 000 0143",
      category: "Equipment Service",
      item: "Espresso machine",
      issue: "Low pressure, steam valve leaks",
      promised: { label: "Due tomorrow", late: false },
    },
    suggestedPrice: 480,
    previousDays: [2640, 3410, 4220, 3150, 4890, 3980],
    jobs: [
      {
        category: "Repair",
        item: '55" display screen',
        issue: "Turns off after a few minutes",
        technician: "Bilal Ahmed",
        amount: 460,
      },
      {
        category: "Maintenance",
        item: "Office cooling unit",
        issue: "Yearly service and new filters",
        technician: "Sana Kapoor",
        amount: 390,
      },
      {
        category: "Parts",
        item: "Industrial vacuum",
        issue: "Motor is weak and noisy",
        technician: "Faisal Al Harbi",
        amount: 510,
      },
      {
        category: "Parts",
        item: "Portable workstation",
        issue: "Battery replacement",
        technician: "Bilal Ahmed",
        amount: 550,
      },
      {
        category: "Equipment Service",
        item: "Receipt printer",
        issue: "Paper cutter gets stuck",
        technician: "Sana Kapoor",
        amount: 490,
      },
    ],
  },
};

export function getIndustryTemplate(industry: DemoIndustry): IndustryTemplate {
  return SAMPLES[industry] ?? SAMPLES["General service business"];
}

/** Order numbers start with the first three letters of the shop, e.g. ALM-000042. */
export function orderReference(business: string, number: number): string {
  const letters = business
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 3);
  const prefix = letters.length < 2 ? "WO" : letters;
  return `${prefix}-${String(number).padStart(6, "0")}`;
}

export function nextOrderReference(business: string, orderCount: number) {
  return orderReference(
    business,
    NEXT_ORDER_NUMBER + (orderCount - SAMPLE_ORDERS.length)
  );
}

function sampleTimeline(order: DemoOrder): DemoActivityEvent[] {
  const firstName = order.customer.split(" ")[0];
  const day = order.createdAt.split(", ")[0];
  const steps: [boolean, string, string][] = [
    [true, "Order received", order.createdAt],
    [order.quoteState !== "NONE", "Estimate sent on WhatsApp", day],
    [
      order.quoteState === "APPROVED",
      `${firstName} approved the estimate on WhatsApp`,
      day,
    ],
    [
      order.status === "READY" || order.status === "COMPLETED",
      "Ready for pickup, customer informed",
      order.status === "READY" ? "Today" : "Yesterday",
    ],
    [order.status === "COMPLETED", "Paid and handed over", "Yesterday"],
  ];
  return steps
    .filter(([happened]) => happened)
    .map(([, title, time], index) => ({
      id: `${order.id}-${index}`,
      orderId: order.id,
      title,
      time,
    }))
    .reverse();
}

/** A fresh set of sample orders for one shop. */
export function buildSampleOrders(
  industry: DemoIndustry,
  business: string
): { orders: DemoOrder[]; activities: DemoActivityEvent[] } {
  const { jobs } = SAMPLES[industry] ?? SAMPLES["General service business"];
  const orders = SAMPLE_ORDERS.map(
    ({ number, ...order }, index): DemoOrder => ({
      ...order,
      ...jobs[index],
      id: orderReference(business, number),
      approvedVia: order.quoteState === "APPROVED" ? "whatsapp" : undefined,
      paid: order.status === "COMPLETED",
    })
  );
  return { orders, activities: orders.flatMap(sampleTimeline) };
}
