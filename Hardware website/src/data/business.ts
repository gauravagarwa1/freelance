export const BUSINESS_INFO = {
  name: "Agarwal Hardware",
  legalEntity: "Agarwal Hardware (Proprietorship)",
  gstin: "18AUFPA7001E1Z9",
  estdYear: "2014",
  tagline: "Wholesaler · Retailer · Contractor Supply · Guwahati",
  locationBadge: "Ulubari · Guwahati",
  address: {
    line1: "Dr. B.K. Kakati Road (Opposite Guru Nanak School)",
    line2: "Ulubari / Sarabhati Area, Guwahati, Assam – 781008",
    full: "Agarwal Hardware, Dr. B.K. Kakati Road (Opposite Guru Nanak School), Ulubari / Sarabhati Area, Guwahati, Assam – 781008",
    city: "Guwahati",
    state: "Assam",
    postalCode: "781008",
  },
  hours: {
    summary: "Mon–Sat: 9:00 AM – 7:00 PM | Sun: Closed",
    openDays: "Monday – Saturday",
    openTimeLabel: "9:00 AM – 7:00 PM",
    closedDay: "Closed on Sundays",
    openHourIST: 9,
    closeHourIST: 19,
  },
  contact: {
    phoneDisplay: "+91 92070 16976",
    phoneHref: "tel:+919207016976",
    whatsappDigits: "917670016976",
    whatsappDisplay: "+91 76700 16976",
    isPlaceholderNumber: false,
    email: "agarwalhardware007@gmail.com",
  },
  grievanceOfficer: {
    designation: "Grievance Officer (Store Proprietor)",
    name: "Store Proprietor, Agarwal Hardware",
    email: "agarwalhardware007@gmail.com",
    phone: "+91 92070 16976",
    address:
      "Dr. B.K. Kakati Road (Opposite Guru Nanak School), Ulubari, Guwahati, Assam – 781008",
    timings: "Mon–Sat, 10:00 AM – 6:00 PM IST",
    sla: "Acknowledgement within 48 hours; resolution within 30 days under Indian IT & Consumer Rules.",
  },
  socials: [
    {
      id: "instagram",
      label: "Instagram",
      href: "https://www.instagram.com/",
    },
    {
      id: "facebook",
      label: "Facebook",
      href: "https://www.facebook.com/",
    },
    {
      id: "youtube",
      label: "YouTube",
      href: "https://www.youtube.com/",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
    },
  ],
  maps: {
    embedUrl:
      "https://maps.google.com/maps?q=Dr+B+K+Kakati+Road+Opposite+Guru+Nanak+School+Ulubari+Guwahati+781008&t=&z=16&ie=UTF8&iwloc=&output=embed",
    directionsUrl:
      "https://www.google.com/maps/search/?api=1&query=Agarwal+Hardware,+Dr.+B.K.+Kakati+Road,+Opposite+Guru+Nanak+School,+Ulubari,+Guwahati,+Assam+781008",
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${BUSINESS_INFO.contact.whatsappDigits}?text=${encoded}`;
}
