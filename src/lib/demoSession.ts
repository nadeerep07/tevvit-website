export type DemoIndustry =
  | "Electronics repair"
  | "Home appliance services"
  | "General service business";

export type DemoConfig = {
  name: string;
  email: string;
  phone?: string;
  business: string;
  industry: DemoIndustry;
};

const STORAGE_KEY = "tevvit_demo_config_v1";

let activeConfig: DemoConfig | null = null;

export function setDemoConfig(config: DemoConfig) {
  activeConfig = config;
  if (typeof window !== "undefined") {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage errors in restricted browsing modes.
    }
  }
}

export function getDemoConfig(): DemoConfig | null {
  if (typeof window !== "undefined") {
    try {
      const raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DemoConfig>;
        if (
          parsed &&
          typeof parsed.business === "string" &&
          typeof parsed.industry === "string"
        ) {
          activeConfig = {
            name: typeof parsed.name === "string" ? parsed.name : "Demo visitor",
            email: typeof parsed.email === "string" ? parsed.email : "",
            phone: typeof parsed.phone === "string" ? parsed.phone : "",
            business: parsed.business,
            industry: parsed.industry as DemoIndustry,
          };
          return activeConfig;
        }
      }
    } catch {
      // Ignore malformed storage data and fall back to in-memory config.
    }
  }
  return activeConfig;
}
