export const mockData = {
  company: {
    name: "Crimsons System",
    tagline: "Innovative Software Solutions for Tomorrow",
    description: "Leading software company in Jabalpur, Madhya Pradesh, delivering cutting-edge web, mobile, and custom software solutions.",
    location: "Jabalpur, Madhya Pradesh",
    email: "info@crimsonssystem.com",
    phone: "+91 98765 43210"
  },
  
  services: [
    {
      id: 1,
      title: "Web Development",
      description: "Custom websites and web applications built with modern technologies. From responsive designs to complex enterprise solutions.",
      icon: "Code",
      features: ["Responsive Design", "SEO Optimized", "Fast Performance", "Scalable Architecture"]
    },
    {
      id: 2,
      title: "Mobile Apps",
      description: "Native and cross-platform mobile applications for iOS and Android that deliver exceptional user experiences.",
      icon: "Smartphone",
      features: ["iOS & Android", "Cross-platform", "Cloud Integration", "Push Notifications"]
    },
    {
      id: 3,
      title: "Custom Software",
      description: "Tailored software solutions designed specifically for your business needs and workflows.",
      icon: "Settings",
      features: ["Custom Solutions", "Enterprise Grade", "API Integration", "Ongoing Support"]
    },
    {
      id: 4,
      title: "UI/UX Design",
      description: "Beautiful, intuitive interfaces that users love. We create designs that combine aesthetics with functionality.",
      icon: "Palette",
      features: ["User Research", "Wireframing", "Prototyping", "User Testing"]
    }
  ],
  
  projects: [
    {
      id: 1,
      title: "E-Commerce Platform",
      category: "Web Development",
      description: "A comprehensive online marketplace with real-time inventory management and secure payment processing.",
      image: "https://images.unsplash.com/photo-1579403124614-197f69d8187b",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"]
    },
    {
      id: 2,
      title: "Healthcare App",
      category: "Mobile Apps",
      description: "Mobile application connecting patients with doctors for virtual consultations and health monitoring.",
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713",
      technologies: ["React Native", "Firebase", "WebRTC"]
    },
    {
      id: 3,
      title: "Inventory Management",
      category: "Custom Software",
      description: "Enterprise-grade inventory tracking system with barcode scanning and predictive analytics.",
      image: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6",
      technologies: ["Python", "PostgreSQL", "React", "TensorFlow"]
    },
    {
      id: 4,
      title: "Banking Dashboard",
      category: "UI/UX Design",
      description: "Modern banking interface with intuitive navigation and real-time transaction monitoring.",
      image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
      technologies: ["Figma", "React", "D3.js"]
    },
    {
      id: 5,
      title: "Food Delivery Platform",
      category: "Web Development",
      description: "Full-stack food ordering system with real-time tracking and restaurant management.",
      image: "https://images.unsplash.com/photo-1605379399642-870262d3d051",
      technologies: ["Vue.js", "Express", "MongoDB", "Socket.io"]
    },
    {
      id: 6,
      title: "Fitness Tracker",
      category: "Mobile Apps",
      description: "Cross-platform fitness app with workout tracking, nutrition planning, and social features.",
      image: "https://images.unsplash.com/photo-1610563166150-b34df4f3bcd6",
      technologies: ["Flutter", "Firebase", "HealthKit"]
    }
  ],
  
  technologies: [
    { name: "React", category: "Frontend", icon: "Atom" },
    { name: "Angular", category: "Frontend", icon: "Layers" },
    { name: "Vue.js", category: "Frontend", icon: "Box" },
    { name: "Node.js", category: "Backend", icon: "Server" },
    { name: "Python", category: "Backend", icon: "Code2" },
    { name: "Java", category: "Backend", icon: "Coffee" },
    { name: "MongoDB", category: "Database", icon: "Database" },
    { name: "PostgreSQL", category: "Database", icon: "HardDrive" },
    { name: "AWS", category: "Cloud", icon: "Cloud" },
    { name: "Docker", category: "DevOps", icon: "Container" },
    { name: "React Native", category: "Mobile", icon: "Smartphone" },
    { name: "Flutter", category: "Mobile", icon: "Zap" }
  ],
  
  testimonials: [
    {
      id: 1,
      name: "Rajesh Kumar",
      company: "TechVision Solutions",
      position: "CEO",
      content: "Crimsons System delivered an exceptional e-commerce platform that exceeded our expectations. Their attention to detail and technical expertise is remarkable.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1600880292089-90a7e086ee0c"
    },
    {
      id: 2,
      name: "Priya Sharma",
      company: "HealthCare Plus",
      position: "Product Manager",
      content: "The healthcare app developed by Crimsons System has transformed how we connect with patients. Highly professional team with excellent communication.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5"
    },
    {
      id: 3,
      name: "Amit Patel",
      company: "RetailMart",
      position: "CTO",
      content: "Outstanding work on our inventory management system. The solution is robust, scalable, and has significantly improved our operations.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c"
    }
  ],
  
  pricing: [
    {
      id: 1,
      name: "Starter",
      price: "₹49,999",
      period: "one-time",
      description: "Perfect for small businesses and startups",
      features: [
        "Basic Website (5 pages)",
        "Responsive Design",
        "SEO Optimization",
        "3 Months Support",
        "Basic Analytics"
      ],
      highlighted: false
    },
    {
      id: 2,
      name: "Professional",
      price: "₹1,99,999",
      period: "one-time",
      description: "Ideal for growing businesses",
      features: [
        "Custom Web Application",
        "Advanced Features",
        "Database Integration",
        "6 Months Support",
        "Advanced Analytics",
        "API Integration",
        "Admin Dashboard"
      ],
      highlighted: true
    },
    {
      id: 3,
      name: "Enterprise",
      price: "Custom",
      period: "quote",
      description: "For large-scale applications",
      features: [
        "Full-Stack Solution",
        "Mobile Apps",
        "Cloud Infrastructure",
        "12 Months Support",
        "Dedicated Team",
        "24/7 Monitoring",
        "Custom Integrations",
        "Priority Support"
      ],
      highlighted: false
    }
  ],
  
  teamMembers: [
    {
      id: 1,
      name: "Vikram Singh",
      position: "Founder & CEO",
      image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952",
      bio: "10+ years of experience in software development and business strategy."
    },
    {
      id: 2,
      name: "Sneha Verma",
      position: "Head of Design",
      image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
      bio: "Award-winning UI/UX designer with a passion for creating intuitive interfaces."
    },
    {
      id: 3,
      name: "Rahul Mehta",
      position: "Lead Developer",
      image: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg",
      bio: "Full-stack expert specializing in scalable web and mobile applications."
    }
  ],
  
  stats: [
    { label: "Projects Completed", value: "150+" },
    { label: "Happy Clients", value: "120+" },
    { label: "Team Members", value: "25+" },
    { label: "Years Experience", value: "8+" }
  ]
};
