import { monthly, project, type PriceSet } from "./types";

/* SAMPLE prices and quantities. See ./index.ts before changing. */
const spend = "Ad spend is separate and billed by the platform.";
export const marketing: Record<string, PriceSet> = {
  Design: project(["Number of unique layouts", "Whether a brand exists", "Rounds of revisions"], [
    ["Page design", "One landing page or key screen", 300, "1 page", "Desktop and phone", "Export-ready files"],
    ["Website design", "A complete site, ready to build", 1500, "Up to 8 layouts", "Wireframes", "Reusable parts", "Developer notes"],
    ["Brand and website", "A client starting from the beginning", 2800, "Up to 8 layouts", "Logo and colours", "Short brand guide", "Social templates"],
  ]),
  SEO: monthly(["Size and condition of the site", "Amount of new content", "Locations or product ranges"], [
    ["Foundation", "Small sites that need order", 400, "10 hours a month", "Technical fixes", "Page improvements", "Report"],
    ["Growth", "Clients ready to publish regularly", 900, "2 articles, 20 hours a month", "Keyword map", "Internal links", "Quarterly plan"],
    ["Scale", "Large sites and tough competition", 1800, "4 articles, 40 hours a month", "Outreach", "AI search checks", "Priority work list"],
  ]),
  "Paid advertising": monthly(["Number of ad platforms", "Monthly ad spend", "Creative and landing pages"], [
    ["Single channel", "One platform with a clear goal", 400, "1 platform", "Tracking checks", "Campaign updates", "Report"],
    ["Multi-channel", "Search and social working together", 850, "2 platforms", "Creative tests", "Audience reviews", "Change log"],
    ["Full funnel", "Bigger budgets and several offers", 1600, "4 platforms", "Landing page advice", "CRM lead feedback", "Planning call"],
  ], spend),
  "Social media": monthly(["Number of channels", "Amount of video", "Whether replies are included"], [
    ["Presence", "Keep a quiet channel active", 350, "8 posts a month", "Calendar", "Design and captions"],
    ["Growth", "Regular content in several formats", 700, "16 posts, 2 videos a month", "Carousels", "Scheduling", "Report"],
    ["Managed", "Content, video and community", 1400, "20 posts, 4 videos a month", "Comments and messages", "Channel versions", "Monthly planning"],
  ]),
  "AI SEO / GEO": monthly(["Number of questions tracked", "Pages that need rewriting", "Technical access problems"], [
    ["Visibility check", "See where a client stands", 300, "25 questions", "Several AI tools", "Source list", "First actions"],
    ["Improve", "Turn findings into better pages", 800, "50 questions, 4 pages", "Answer-ready rewrites", "Structured data", "Repeat tests"],
    ["Lead", "Competitive and research-heavy markets", 1500, "100 questions, 8 pages", "Original content", "Brand facts clean-up", "Competitor view"],
  ]),
  "AI SEO Reseller Program": monthly(["Number of client accounts", "Content per client", "Report format"], [
    ["Trial", "Test the offer with real clients", 600, "2 clients", "Package wording", "Sample reports"],
    ["Reseller", "A regular part of your services", 1500, "6 clients", "Monthly delivery", "Your-brand reports", "Sales question support"],
    ["Volume", "A large client base", 3300, "15 clients", "Shared work schedule", "Account summaries", "Named contact"],
  ]),
  "Local SEO": monthly(["Number of locations", "Existing listing problems", "Pages needed for each area"], [
    ["One location", "A single shop, clinic or office", 250, "1 location", "Business Profile care", "Listing corrections"],
    ["Active local", "A busy area with strong competitors", 500, "1 location, 2 pages a month", "Review process", "Area visibility checks", "Local content"],
    ["Multi-branch", "Several branches to keep in line", 1100, "Up to 5 locations", "Branch pages", "Duplicate control", "Comparison report"],
  ]),
  "Ecommerce SEO": monthly(["Catalogue size", "Filter and duplicate problems", "Category copy required"], [
    ["Core categories", "Smaller stores with a clear range", 500, "4 categories a month", "Page copy", "Product schema checks"],
    ["Growth", "Stores that rely too much on ads", 1100, "8 categories, 20 products a month", "Crawl control", "Internal links", "Revenue report"],
    ["Large catalogue", "Thousands of products and filters", 2200, "15 categories a month", "Template rules", "Indexing review", "Seasonal planning"],
  ]),
  "Google Ads": monthly(["Campaign types", "Search terms to review", "Product feed size"], [
    ["Search", "Local services and lead generation", 350, "Up to 3 campaigns", "Search term reviews", "Call and form tracking"],
    ["Search and more", "Shopping or Performance Max added", 750, "Up to 8 campaigns", "Feed checks", "Ad tests", "Budget planning"],
    ["Advanced", "Larger accounts with several regions", 1500, "Up to 20 campaigns", "Bid strategy tests", "CRM conversion import", "Weekly notes"],
  ], spend),
  "Meta Ads": monthly(["New creative each month", "Offers and audiences", "CRM lead follow-up"], [
    ["Starter", "One offer to a defined audience", 350, "4 ads a month", "Pixel and event checks", "Lead form"],
    ["Creative growth", "Accounts that need fresh ideas", 800, "10 ads a month", "Message tests", "Static and video", "Lead quality review"],
    ["Scale", "Stores and brands spending more", 1500, "20 ads a month", "Conversions API", "Creative library", "Landing page tests"],
  ], spend),
  "LinkedIn Ads": monthly(["Audience and company lists", "Lead content to produce", "CRM reporting"], [
    ["Pilot", "Find out if the numbers work", 500, "1 audience", "Break-even estimate", "Sponsored posts"],
    ["Lead programme", "A steady flow for a sales team", 950, "3 audiences", "Document ads", "Lead form setup", "Company report"],
    ["Target accounts", "High-value deals with named firms", 1700, "Up to 200 companies", "Account lists", "Expert posts", "Sales feedback call"],
  ], spend),
  "YouTube Ads": monthly(["Editing required", "Number of versions", "Audiences and regions"], [
    ["Launch", "One video that is nearly ready", 400, "2 video versions", "Channel link and setup", "Placement checks"],
    ["Test and learn", "Compare openings and lengths", 850, "6 video versions", "Script help", "Captions", "Viewer report"],
    ["Always on", "Regular reach across a region", 1600, "12 video versions", "Demand Gen campaigns", "Follow-up audiences", "Quarterly review"],
  ], spend),
  "ChatGPT Ads": project(["Country and category rules", "Number of offers tested", "Tracking setup"], [
    ["Eligibility check", "Find out if it is worth testing", 200, "1 client", "Current rules reviewed", "Go or wait advice"],
    ["Guided test", "One market and one offer", 900, "4-week test", "Ad copy", "Landing page checks", "Plain results report"],
    ["Extended test", "Compare messages with paid search", 1800, "8-week test", "Several messages", "Channel comparison", "Next-step plan"],
  ], spend),
  "Content Services": monthly(["Research and interviews", "Mix of writing and video", "Expert approval needed"], [
    ["Steady", "One useful piece at a time", 350, "2 articles a month", "Topic plan", "Editing"],
    ["Mixed", "Writing and video from one source", 850, "4 articles, 4 clips a month", "Client interview", "Captions", "Content refresh"],
    ["Content team", "Several clients or subjects", 1900, "10 articles, 10 clips a month", "Editorial calendar", "Tone guides", "Update schedule"],
  ]),
  "Content Writing": monthly(["Article length", "Depth of research", "Specialist subjects"], [
    ["Two a month", "A small, regular blog", 300, "2 articles a month", "Topic ideas", "Sources checked"],
    ["Four a month", "Building a useful library", 560, "4 articles a month", "Expert notes", "Internal links", "One update"],
    ["Ten a month", "Several clients or a content hub", 1300, "10 articles a month", "Content plan", "Shared tone guides", "Three updates"],
  ]),
  Copywriting: project(["Number of pages", "Customer research", "Clarity of the offer"], [
    ["Landing page", "One offer and one action", 200, "1 page", "Headline options", "Notes for the designer"],
    ["Website copy", "A complete business site", 900, "Up to 7 pages", "Review research", "Message guide", "Page titles"],
    ["Campaign set", "Ads, page and follow-up emails", 650, "1 page, 10 ads, 5 emails", "Several angles", "Matching message", "Platform limits"],
  ]),
  "Video Editing": monthly(["Length of raw footage", "Graphics and animation", "Turnaround needed"], [
    ["Clips", "Short videos for social channels", 300, "6 clips a month", "Captions", "Cover images"],
    ["Regular", "Weekly recordings to turn around", 700, "15 clips, 1 long video a month", "Sound clean-up", "Branded titles", "Three sizes"],
    ["Studio", "Several clients or video ads", 1500, "35 clips, 3 long videos a month", "Ad versions", "Motion graphics", "Shared file library"],
  ]),
  "Content Calendars": monthly(["Number of channels", "Captions included or not", "Approval stages"], [
    ["Plan only", "Your team writes and designs", 150, "1 calendar", "Topics and hooks", "Key dates"],
    ["Plan and captions", "Ready for your designer", 350, "1 calendar, 16 captions", "Channel versions", "Photo requests", "Results review"],
    ["Client bundle", "Plans for several accounts", 950, "4 calendars, 48 captions", "Separate tone notes", "Approval tracking", "Open slots for news"],
  ]),
  "Social Creatives": monthly(["Single posts or carousels", "Number of sizes", "Illustration and photo editing"], [
    ["Light", "A few good posts each week", 250, "12 designs a month", "Brand styling", "One revision round"],
    ["Regular", "Posts, carousels and stories", 550, "30 designs a month", "Two sizes", "Cover images", "Editable templates"],
    ["Studio", "Many clients or ad campaigns", 1200, "75 designs a month", "Separate brand folders", "Ad versions", "Priority queue"],
  ]),
  "Community Management": monthly(["Messages each day", "Hours and time zones", "Number of channels"], [
    ["Weekday care", "A manageable number of messages", 300, "Up to 150 replies a month", "Reply guide", "Complaint routing"],
    ["Active", "Busy pages with daily questions", 700, "Up to 500 replies a month", "Message sorting", "Lead handover", "Theme report"],
    ["Extended hours", "Evenings, weekends or launches", 1500, "Up to 1,200 replies a month", "Agreed cover hours", "Urgent contact plan", "Weekly summary"],
  ]),
};
