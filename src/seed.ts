import { getPayload } from "payload";
import config from "./payload.config";

const categories = [
  {
    name: "All",
    slug: "all",
  },
  {
    name: "Business & Money",
    slug: "business-money",
    color: "#FFB347",
    subcategories: [
      { name: "Accounting", slug: "accounting" },
      { name: "Entrepreneurship", slug: "entrepreneurship" },
      { name: "Gigs & Side Projects", slug: "gigs-side-projects" },
      { name: "Investing", slug: "investing" },
      { name: "Management & Leadership", slug: "management-leadership" },
      { name: "Marketing & Sales", slug: "marketing-sales" },
      { name: "Careers & Job Hunting", slug: "careers-job-hunting" },
      { name: "Personal Finance", slug: "personal-finance" },
      { name: "Real Estate", slug: "real-estate" },
    ],
  },
  {
    name: "Creative & Design",
    slug: "creative-design",
    color: "#87CEEB",
    subcategories: [
      { name: "Graphic Design", slug: "graphic-design" },
      { name: "UI/UX Design", slug: "ui-ux-design" },
      { name: "Illustration", slug: "illustration" },
      { name: "Photography", slug: "photography" },
      { name: "Video Editing", slug: "video-editing" },
      { name: "Presentation Templates", slug: "presentation-templates" },
      { name: "Fonts & Typography", slug: "fonts-typography" },
    ],
  },
  {
    name: "Development & Programming",
    slug: "development-programming",
    color: "#98FB98",
    subcategories: [
      { name: "Web Development", slug: "web-development" },
      { name: "Mobile Development", slug: "mobile-development" },
      { name: "DevOps & Infrastructure", slug: "devops-infrastructure" },
      { name: "APIs & Integrations", slug: "apis-integrations" },
      { name: "SaaS Boilerplates", slug: "saas-boilerplates" },
      { name: "AI & ML Projects", slug: "ai-ml-projects" },
      { name: "Game Development", slug: "game-development" },
    ],
  },
  {
    name: "Education & Learning",
    slug: "education-learning",
    color: "#FFD700",
    subcategories: [
      { name: "Online Courses", slug: "online-courses" },
      { name: "Study Guides", slug: "study-guides" },
      { name: "Language Learning", slug: "language-learning" },
      { name: "Productivity Tools", slug: "productivity-tools" },
      { name: "Exam Prep (SAT, GRE, etc.)", slug: "exam-prep" },
      { name: "Teaching Resources", slug: "teaching-resources" },
    ],
  },
  {
    name: "Writing & Content",
    slug: "writing-content",
    color: "#FF69B4",
    subcategories: [
      { name: "eBooks", slug: "ebooks" },
      { name: "Blog Templates", slug: "blog-templates" },
      { name: "Copywriting Resources", slug: "copywriting-resources" },
      { name: "Notion Templates", slug: "notion-templates" },
      { name: "Course Materials", slug: "course-materials" },
    ],
  },
  {
    name: "Health & Lifestyle",
    slug: "health-lifestyle",
    color: "#20B2AA",
    subcategories: [
      { name: "Fitness Programs", slug: "fitness-programs" },
      { name: "Meal Plans", slug: "meal-plans" },
      { name: "Mental Health Guides", slug: "mental-health-guides" },
      { name: "Self-Improvement", slug: "self-improvement" },
      { name: "Productivity Planners", slug: "productivity-planners" },
    ],
  },
  {
    name: "Finance & Legal",
    slug: "finance-legal",
    color: "#A9A9A9",
    subcategories: [
      { name: "Contract Templates", slug: "contract-templates" },
      { name: "Legal Guides", slug: "legal-guides" },
      { name: "Tax Resources", slug: "tax-resources" },
      { name: "Freelance Invoicing", slug: "freelance-invoicing" },
    ],
  },
  {
    name: "Marketing Tools",
    slug: "marketing-tools",
    color: "#DDA0DD",
    subcategories: [
      { name: "Email Templates", slug: "email-templates" },
      { name: "Social Media Kits", slug: "social-media-kits" },
      { name: "Ad Creatives", slug: "ad-creatives" },
      { name: "SEO Resources", slug: "seo-resources" },
      { name: "Funnels & Lead Magnets", slug: "funnels-lead-magnets" },
    ],
  },
];

const tags = [
  { name: "New Arrival" },
  { name: "Best Seller" },
  { name: "Staff Pick" },
  { name: "Limited Time Offer" },
  { name: "Back in Stock" },
  { name: "Pre-order" },
  { name: "Free Resource" },
  { name: "Discounted" },
  { name: "Ebook" },
  { name: "Template" },
  { name: "Checklist" },
  { name: "Guide" },
  { name: "Video Course" },
  { name: "Spreadsheet" },
  { name: "Source Code" },
  { name: "For Freelancers" },
  { name: "Productivity" },
  { name: "Marketing Tools" },
  { name: "Client Management" },
  { name: "Business Planning" },
];

async function seed() {
  const payload = await getPayload({ config });

  // Create super admin user
  await payload.create({
    collection: "users",
    data: {
      email: "admin@funroad.com",
      username: "admin",
      password: "admin",
      roles: ["super-admin"],
    },
  });

  console.log("Seeding categories...");

  for (const category of categories) {
    const parentCategory = await payload.create({
      collection: "categories",
      data: {
        name: category.name,
        slug: category.slug,
        color: category.color,
        parent: null,
      },
    });

    for (const subcategory of category.subcategories || []) {
      await payload.create({
        collection: "categories",
        data: {
          name: subcategory.name,
          slug: subcategory.slug,
          parent: parentCategory.id,
        },
      });
    }
  }

  console.log("Categories seeded successfully");

  console.log("Seeding tags...");

  for (const tag of tags) {
    await payload.create({
      collection: "tags",
      data: {
        name: tag.name,
      },
    });
  }

  console.log("Tags seeded successfully");
}

seed().then(() => {
  process.exit(0);
});
