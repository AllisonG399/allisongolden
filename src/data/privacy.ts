// Privacy notice content shown in the PrivacyPolicy modal.
// Update PRIVACY_LAST_UPDATED whenever the wording changes.

export const PRIVACY_LAST_UPDATED = "November 29, 2026";
export const PRIVACY_CONTACT_EMAIL = "adgolden301@gmail.com";

export type PrivacySection = {
    heading: string;
    paragraphs?: string[];
    items?: { label: string; text: string }[];
};

export const privacySections: PrivacySection[] = [
    {
        heading: "What I collect",
        paragraphs: [
            "When you use the contact form, I receive your name, email address, subject (if you add one), and message.",
            "Like any website, the servers that host this site also receive basic technical details such as your IP address and browser type. These are used for security and to prevent spam.",
        ],
    },
    {
        heading: "How I use it",
        paragraphs: [
            "Your information is only used to read and reply to your message. I don't add you to mailing lists, sell your information, or share it for marketing.",
        ],
    },
    {
        heading: "Services that handle it",
        items: [
            {
                label: "EmailJS",
                text: "delivers contact form messages to my inbox.",
            },
            {
                label: "Google (Gmail)",
                text: "is where messages are received and stored.",
            },
            {
                label: "Vercel",
                text: "hosts this website. Its servers process each visit and may log IP addresses. Vercel Web Analytics counts page visits anonymously and does not use cookies.",
            },
        ],
    },
    {
        heading: "Cookies",
        paragraphs: [
            "This site does not use cookies for tracking or advertising.",
        ],
    },
    {
        heading: "How long I keep it",
        paragraphs: [
            "Messages are kept only as long as needed to respond and follow up, then deleted. IP addresses used to limit spam are held in memory for about a minute and are not saved.",
        ],
    },
    {
        heading: "Your choices",
        paragraphs: [
            "You can ask what information I have from you, or ask me to correct or delete it, by emailing me. I'll respond within 30 days.",
        ],
    },
    {
        heading: "Children",
        paragraphs: [
            "This site is not directed to children under 13, and I don't knowingly collect their information.",
        ],
    },
    {
        heading: "Changes",
        paragraphs: [
            "If this notice changes, the date at the top will be updated.",
        ],
    },
];
