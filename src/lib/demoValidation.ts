export interface CountryDialOption {
  code: string;
  dial: string;
  label: string;
  placeholder: string;
  minLocal: number;
  maxLocal: number;
  /** Optional regex matched against local digits (after stripping leading trunk 0). */
  localPattern?: RegExp;
  hint: string;
}

export const COUNTRY_DIAL_OPTIONS: CountryDialOption[] = [
  {
    code: "AE",
    dial: "+971",
    label: "UAE (+971)",
    placeholder: "50 482 1930",
    minLocal: 9,
    maxLocal: 9,
    localPattern: /^(5[024568]|5\d|[234679])\d{7}$/,
    hint: "Enter a valid 9-digit UAE number (e.g. 50 482 1930).",
  },
  {
    code: "SA",
    dial: "+966",
    label: "Saudi Arabia (+966)",
    placeholder: "50 482 1930",
    minLocal: 9,
    maxLocal: 9,
    localPattern: /^(5|1)\d{8}$/,
    hint: "Enter a valid 9-digit Saudi number (e.g. 50 482 1930).",
  },
  {
    code: "IN",
    dial: "+91",
    label: "India (+91)",
    placeholder: "98472 61304",
    minLocal: 10,
    maxLocal: 10,
    localPattern: /^[6-9]\d{9}$/,
    hint: "Enter a valid 10-digit Indian mobile number.",
  },
  {
    code: "QA",
    dial: "+974",
    label: "Qatar (+974)",
    placeholder: "5518 2940",
    minLocal: 8,
    maxLocal: 8,
    localPattern: /^[3-7]\d{7}$/,
    hint: "Enter a valid 8-digit Qatar number.",
  },
  {
    code: "KW",
    dial: "+965",
    label: "Kuwait (+965)",
    placeholder: "5184 2930",
    minLocal: 8,
    maxLocal: 8,
    localPattern: /^[2569]\d{7}$/,
    hint: "Enter a valid 8-digit Kuwait number.",
  },
  {
    code: "OM",
    dial: "+968",
    label: "Oman (+968)",
    placeholder: "9184 2930",
    minLocal: 8,
    maxLocal: 8,
    localPattern: /^[279]\d{7}$/,
    hint: "Enter a valid 8-digit Oman number.",
  },
  {
    code: "BH",
    dial: "+973",
    label: "Bahrain (+973)",
    placeholder: "3618 2940",
    minLocal: 8,
    maxLocal: 8,
    localPattern: /^[1367]\d{7}$/,
    hint: "Enter a valid 8-digit Bahrain number.",
  },
  {
    code: "PK",
    dial: "+92",
    label: "Pakistan (+92)",
    placeholder: "300 4821930",
    minLocal: 10,
    maxLocal: 10,
    localPattern: /^3\d{9}$/,
    hint: "Enter a valid 10-digit Pakistan mobile number.",
  },
  {
    code: "EG",
    dial: "+20",
    label: "Egypt (+20)",
    placeholder: "10 2849 1630",
    minLocal: 10,
    maxLocal: 10,
    localPattern: /^1[0125]\d{8}$/,
    hint: "Enter a valid 10-digit Egypt mobile number.",
  },
  {
    code: "GB",
    dial: "+44",
    label: "United Kingdom (+44)",
    placeholder: "7700 900123",
    minLocal: 10,
    maxLocal: 10,
    localPattern: /^[1237]\d{9}$/,
    hint: "Enter a valid 10-digit UK number.",
  },
  {
    code: "US",
    dial: "+1",
    label: "US / Canada (+1)",
    placeholder: "415 555 2671",
    minLocal: 10,
    maxLocal: 10,
    localPattern: /^[2-9]\d{2}[2-9]\d{6}$/,
    hint: "Enter a valid 10-digit US/Canada number.",
  },
  {
    code: "OTHER",
    dial: "+",
    label: "Other (+)",
    placeholder: "+65 8149 2730",
    minLocal: 8,
    maxLocal: 15,
    hint: "Include country code starting with + (8 to 15 digits total).",
  },
];

const BLOCKED_BUSINESS_NAMES = new Set([
  "test",
  "testing",
  "tester",
  "demo",
  "sample",
  "asdf",
  "asdfg",
  "asdfgh",
  "asdfghjkl",
  "qwerty",
  "qwert",
  "zxcv",
  "zxcvb",
  "hjkl",
  "abc",
  "abcd",
  "abcde",
  "xyz",
  "none",
  "null",
  "na",
  "n/a",
  "nil",
  "fake",
  "random",
  "unknown",
  "company",
  "business",
  "shop",
  "hello",
  "hi",
  "aaa",
  "xxx",
  "zzz",
]);

const BLOCKED_EMAIL_DOMAINS = new Set([
  "test.com",
  "example.com",
  "example.org",
  "example.net",
  "fake.com",
  "asdf.com",
  "abc.com",
  "xyz.com",
  "a.com",
  "mailinator.com",
  "yopmail.com",
  "guerrillamail.com",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "trashmail.com",
  "sharklasers.com",
]);

function hasLongSequentialRun(digits: string, minRun = 6): boolean {
  let asc = 1;
  let desc = 1;
  for (let i = 1; i < digits.length; i++) {
    const prev = digits.charCodeAt(i - 1);
    const curr = digits.charCodeAt(i);
    if (curr === prev + 1) {
      asc += 1;
      desc = 1;
    } else if (curr === prev - 1) {
      desc += 1;
      asc = 1;
    } else {
      asc = 1;
      desc = 1;
    }
    if (asc >= minRun || desc >= minRun) return true;
  }
  return false;
}

function isJunkDigitSequence(localDigits: string): boolean {
  if (!localDigits) return true;
  // All identical digits (e.g. 555555555, 000000000)
  if (/^(\d)\1+$/.test(localDigits)) return true;
  // Only 2 distinct digits across 7+ digits (e.g. 505050505, 500000000, 511111111)
  if (localDigits.length >= 7 && new Set(localDigits).size <= 2) return true;
  // Repeated half/pattern (e.g. 12341234, 567567567)
  if (localDigits.length >= 8) {
    for (const unit of [2, 3, 4]) {
      if (localDigits.length % unit === 0) {
        const chunk = localDigits.slice(0, unit);
        if (chunk.repeat(localDigits.length / unit) === localDigits) {
          return true;
        }
      }
    }
  }
  // Long ascending or descending sequential runs (e.g. 501234567, 987654321)
  if (hasLongSequentialRun(localDigits, 6)) return true;
  return false;
}

function formatNormalizedPhone(dial: string, local: string): string {
  if (dial === "+971" || dial === "+966") {
    return `${dial} ${local.slice(0, 2)} ${local.slice(2, 5)} ${local.slice(5)}`;
  }
  if (dial === "+91" || dial === "+92" || dial === "+20" || dial === "+44" || dial === "+1") {
    return `${dial} ${local.slice(0, 3)} ${local.slice(3, 6)} ${local.slice(6)}`;
  }
  if (dial === "+974" || dial === "+965" || dial === "+968" || dial === "+973") {
    return `${dial} ${local.slice(0, 4)} ${local.slice(4)}`;
  }
  return `+${local}`;
}

export function validateBusinessName(raw: string): {
  valid: boolean;
  value: string;
  error?: string;
} {
  const cleaned = raw.trim().replace(/\s+/g, " ");
  if (!cleaned) {
    return { valid: false, value: cleaned, error: "Please enter your business name." };
  }
  if (cleaned.length < 2 || cleaned.length > 80) {
    return {
      valid: false,
      value: cleaned,
      error: "Business name must be between 2 and 80 characters.",
    };
  }
  // Must contain at least 2 alphabetic letters (Latin or Arabic)
  const letters = cleaned.match(/[A-Za-z\u0600-\u06FF]/g) ?? [];
  if (letters.length < 2) {
    return {
      valid: false,
      value: cleaned,
      error: "Please enter a real business name (not numbers or symbols).",
    };
  }
  const normalizedLetters = letters.join("").toLowerCase();
  // Reject repeated single character (e.g. "aaaa", "xxxxxx")
  if (/^(.)\1+$/.test(normalizedLetters)) {
    return {
      valid: false,
      value: cleaned,
      error: "Please enter your actual business name.",
    };
  }
  // Reject obvious placeholder/keyboard-smash values
  if (BLOCKED_BUSINESS_NAMES.has(cleaned.toLowerCase())) {
    return {
      valid: false,
      value: cleaned,
      error: "Please enter your actual business name to personalize the demo.",
    };
  }
  return { valid: true, value: cleaned };
}

export function validateDemoPhone(
  rawInput: string,
  countryCode: string
): {
  valid: boolean;
  e164: string;
  formatted: string;
  error?: string;
} {
  const trimmed = rawInput.trim();
  if (!trimmed) {
    return {
      valid: false,
      e164: "",
      formatted: "",
      error: "Please enter your phone number.",
    };
  }

  // Allow only digits, spaces, hyphens, parentheses, dots, and an optional leading +
  if (!/^\+?[\d\s\-().]+$/.test(trimmed)) {
    return {
      valid: false,
      e164: "",
      formatted: "",
      error: "Phone number should contain digits only (no letters or random text).",
    };
  }

  const compact = trimmed.replace(/[\s\-().]/g, "");
  const country =
    COUNTRY_DIAL_OPTIONS.find((c) => c.code === countryCode) ??
    COUNTRY_DIAL_OPTIONS[0];

  // Handle user pasting full international number with + or 00
  if (country.code === "OTHER" || compact.startsWith("+") || compact.startsWith("00")) {
    const e164 = compact.startsWith("+")
      ? compact
      : compact.startsWith("00")
      ? `+${compact.slice(2)}`
      : "";

    if (!e164) {
      return {
        valid: false,
        e164: "",
        formatted: "",
        error: "Include your country code starting with + (e.g. +971 50 123 4567).",
      };
    }

    if (!/^\+[1-9]\d{7,14}$/.test(e164)) {
      return {
        valid: false,
        e164: "",
        formatted: "",
        error: "Enter a valid international phone number (8 to 15 digits including country code).",
      };
    }

    // If it matches one of our known dial prefixes, apply that country's exact rules
    const matchedKnown = COUNTRY_DIAL_OPTIONS.find(
      (c) => c.code !== "OTHER" && e164.startsWith(c.dial)
    );
    if (matchedKnown) {
      const localDigits = e164.slice(matchedKnown.dial.length);
      if (
        localDigits.length < matchedKnown.minLocal ||
        localDigits.length > matchedKnown.maxLocal ||
        (matchedKnown.localPattern && !matchedKnown.localPattern.test(localDigits))
      ) {
        return {
          valid: false,
          e164: "",
          formatted: "",
          error: matchedKnown.hint,
        };
      }
      if (isJunkDigitSequence(localDigits)) {
        return {
          valid: false,
          e164: "",
          formatted: "",
          error: "Please enter a real, reachable phone number.",
        };
      }
      return {
        valid: true,
        e164,
        formatted: formatNormalizedPhone(matchedKnown.dial, localDigits),
      };
    }

    // Generic E.164 anti-junk check on the subscriber part (skip 1–3 digit country code)
    const allDigits = e164.slice(1);
    const subscriberGuess = allDigits.length > 10 ? allDigits.slice(2) : allDigits.slice(1);
    if (isJunkDigitSequence(subscriberGuess) || isJunkDigitSequence(allDigits)) {
      return {
        valid: false,
        e164: "",
        formatted: "",
        error: "Please enter a real, reachable phone number.",
      };
    }

    return {
      valid: true,
      e164,
      formatted: formatNormalizedPhone("+", allDigits),
    };
  }

  // Known country selected from dropdown
  const dialDigits = country.dial.slice(1);
  let localDigits = compact;

  // If user pasted the country dial code without +, strip it cleanly
  if (
    localDigits.startsWith(dialDigits) &&
    localDigits.length >= dialDigits.length + country.minLocal
  ) {
    localDigits = localDigits.slice(dialDigits.length);
  }

  // Strip a single trunk leading 0 (e.g. "050 123 4567" -> "501234567")
  if (localDigits.startsWith("0") && localDigits.length === country.maxLocal + 1) {
    localDigits = localDigits.slice(1);
  }

  if (
    !/^\d+$/.test(localDigits) ||
    localDigits.length < country.minLocal ||
    localDigits.length > country.maxLocal ||
    (country.localPattern && !country.localPattern.test(localDigits))
  ) {
    return {
      valid: false,
      e164: "",
      formatted: "",
      error: country.hint,
    };
  }

  if (isJunkDigitSequence(localDigits)) {
    return {
      valid: false,
      e164: "",
      formatted: "",
      error: "Please enter a real, reachable phone number.",
    };
  }

  return {
    valid: true,
    e164: `${country.dial}${localDigits}`,
    formatted: formatNormalizedPhone(country.dial, localDigits),
  };
}

export function validateOptionalEmail(raw: string): {
  valid: boolean;
  value: string;
  error?: string;
} {
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) {
    return { valid: true, value: "" };
  }
  if (
    trimmed.length > 254 ||
    trimmed.includes("..") ||
    !/^[a-z0-9._%+-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(trimmed)
  ) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter a valid email address (or leave it blank).",
    };
  }
  const [localPart, domain] = trimmed.split("@");
  const tld = domain.split(".").pop() ?? "";
  if (
    !localPart ||
    localPart.length < 2 ||
    tld.length < 2 ||
    BLOCKED_EMAIL_DOMAINS.has(domain)
  ) {
    return {
      valid: false,
      value: trimmed,
      error: "Please enter a real business or personal email (or leave it blank).",
    };
  }
  return { valid: true, value: trimmed };
}
