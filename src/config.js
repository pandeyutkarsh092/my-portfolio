export const siteConfig = {
  name: "Utkarsh",
  fullName: "Utkarsh Pandey",
  brand: "UTKARSH",
  role: "Full Stack Web Developer",
  location: "Lucknow, India",

  phone: "+919839370266",
  whatsappNumber: "919839370266",
  email: "pandeyutkarsh092@gmail.com",
  instagram: "https://www.instagram.com/utkars_h08?lqvp=MXE5MnozMXowNTc0cQ==",
  github: "https://github.com/pandeyutkarsh092",
  linkedin: "https://www.linkedin.com/in/utkarsh-pandey-46a403330/",

  // Optional: set to true after adding public/resume.pdf.
  showResume: false,
  resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,

  // Add your real photo at public/images/profile.jpg.
  profileImage: `${import.meta.env.BASE_URL}images/profile.jpg`,

  // Edit prices here; the pricing cards read from this object.
  pricing: [
    {
      name: "Starter",
      price: "₹4,999",
      description: "A professional online presence for a small business.",
      features: [
        "One-page responsive website",
        "Business introduction and services",
        "Contact and WhatsApp buttons",
        "Google Maps integration",
        "Basic on-page SEO",
        "One revision round",
      ],
    },
    {
      name: "Business",
      price: "₹9,999",
      popular: true,
      description: "A complete website to help your business grow online.",
      features: [
        "Up to 5 website pages",
        "Custom premium design",
        "WhatsApp enquiry or booking",
        "Contact form",
        "Google Maps integration",
        "Basic SEO and social links",
        "Two revision rounds",
      ],
    },
    {
      name: "Premium",
      price: "₹19,999",
      description: "More pages and tailored functionality for growing brands.",
      features: [
        "Up to 10 website pages",
        "Advanced custom design",
        "Advanced website functionality",
        "WhatsApp integration",
        "SEO-ready page structure",
        "Social media integration",
        "Post-launch support",
      ],
    },
  ],

  // Keep this empty until you have permission to publish genuine testimonials.
  testimonials: [],

  services: [
    {
      number: "01",
      title: "Business Websites",
      description:
        "Professional websites that explain your business, showcase your services and make it easy for customers to contact you.",
    },
    {
      number: "02",
      title: "Restaurant Websites",
      description:
        "Restaurant websites with menus, location details, opening information and direct customer enquiries.",
    },
    {
      number: "03",
      title: "Online Menu + QR Code",
      description:
        "A mobile-friendly digital menu that customers can open by scanning a QR code.",
    },
    {
      number: "04",
      title: "WhatsApp Ordering & Booking",
      description:
        "Simple enquiry, booking and ordering flows that take customers directly to WhatsApp.",
    },
    {
      number: "05",
      title: "Google Business Profile Setup",
      description:
        "Help setting up or improving your business profile and connecting your website with your location.",
    },
    {
      number: "06",
      title: "Basic SEO",
      description:
        "Search-friendly page titles, descriptions, headings and a clean website structure.",
    },
    {
      number: "07",
      title: "Logo & Social Media Creatives",
      description:
        "Starter visual assets to help keep your website and social media presence consistent.",
    },
    {
      number: "08",
      title: "E-commerce & Custom Web Apps",
      description:
        "Product catalogues, shopping experiences and custom web applications built around your requirements.",
    },
    {
      number: "09",
      title: "Monthly Maintenance",
      description:
        "Ongoing content updates, small improvements and basic website maintenance.",
    },
  ],

  skills: [
    { name: "HTML5", icon: "html" },
    { name: "CSS3", icon: "css" },
    { name: "JavaScript", icon: "javascript" },
    { name: "React", icon: "react" },
    { name: "Node.js", icon: "node" },
    { name: "Express", icon: "express" },
    { name: "MongoDB", icon: "mongodb" },
    { name: "Git", icon: "git" },
    { name: "GitHub", icon: "github" },
  ],

  faqs: [
    {
      question: "How does the demo-first process work?",
      answer:
        "We first discuss your business and the website you need. I then prepare a demo direction for you to review. The project scope, final price and next steps are agreed before paid development begins.",
    },
    {
      question: "How long does a website take?",
      answer:
        "A simple website may take around 7 days after the content and requirements are finalised. Larger websites or custom features can take longer. I will confirm the timeline before starting.",
    },
    {
      question: "Can I request changes?",
      answer:
        "Yes. Each package includes a stated number of revision rounds. Additional changes or new features outside the agreed scope can be quoted separately.",
    },
    {
      question: "Are domain and hosting included?",
      answer:
        "Domain names, paid hosting, premium plugins and third-party services are not automatically included. Their cost and ownership will be discussed before the project begins.",
    },
    {
      question: "Will my website work on mobile?",
      answer:
        "Yes. The website layout is designed to adapt to mobile phones, tablets and desktop screens.",
    },
    {
      question: "Do you provide support after launch?",
      answer:
        "Yes. The agreed post-launch support period and any optional monthly maintenance plan will be explained in your project quote.",
    },
  ],
};
