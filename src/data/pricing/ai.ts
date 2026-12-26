import { monthly, project, type PriceSet } from "./types";

/* SAMPLE prices and quantities. See ./index.ts before changing. */
const usage = "AI usage and software subscriptions are billed separately.";
export const ai: Record<string, PriceSet> = {
  "AI solutions": project(["Steps and exceptions", "Tools to connect", "Testing and data rules"], [
    ["First automation", "One repeated task", 600, "1 workflow", "Workflow map", "Error alerts"],
    ["Assistant", "Answers for customers or staff", 1500, "1 assistant", "Approved content", "Handover to a person", "Test questions"],
    ["Connected system", "Several tools and teams", 4000, "Up to 5 workflows", "CRM connection", "Approval steps", "Running cost plan"],
  ], usage),
  "AI Assistants": project(["Amount of source material", "Private data and access rules", "Where people will use it"], [
    ["Knowledge check", "Find out if the documents are ready", 350, "Up to 50 documents", "Conflicts and gaps listed", "Suggested first job"],
    ["Single assistant", "One team or one customer need", 1800, "Up to 200 documents", "Source links", "Trial group", "Update guide"],
    ["Connected assistant", "Answers that need live information", 4200, "Up to 3 systems", "User permissions", "Follow-up actions", "Usage report"],
  ], usage),
  "Website Chatbots": project(["Questions and languages", "Booking or CRM connection", "Handover method"], [
    ["FAQ bot", "The same few questions every day", 500, "Up to 25 answers", "Brand colours", "Callback form"],
    ["Enquiry bot", "Questions that turn into leads", 1100, "Up to 75 answers", "CRM connection", "Refusal tests", "Review of early chats"],
    ["Service bot", "Bookings, orders and support", 2600, "Up to 200 answers", "Live system link", "Human handover", "Two languages"],
  ], usage),
  "Lead Qualification": project(["Lead sources", "Scoring rules", "CRM plan and access"], [
    ["Better form", "Improve the questions first", 400, "1 form", "Lead definition", "Email routing"],
    ["Sort and send", "Daily leads from several places", 1300, "Up to 3 sources", "Lead summaries", "CRM routing", "Urgent alerts"],
    ["Full loop", "Link sales results back to ads", 2700, "Up to 6 sources", "Reasons for each score", "Won and lost feedback", "Monthly rule review"],
  ], usage),
  "AI Automation": project(["How often the task runs", "Cost of a mistake", "Quality of existing data"], [
    ["Process review", "Choose the right task first", 350, "Up to 10 tasks", "Time and risk ranking", "Short action plan"],
    ["One process", "A daily job from start to finish", 1400, "1 process", "AI step with approval", "Failure alerts", "Plain guide"],
    ["Department", "Several linked jobs in one team", 3800, "Up to 4 processes", "Shared logs", "Manual fallback", "Time comparison"],
  ], usage),
  "Workflow Automation": monthly(["Number of workflows", "Monthly task volume", "Condition of current setups"], [
    ["Build one", "A new workflow now and then", 250, "1 workflow a month", "One-page map", "Launch test"],
    ["Build and care", "Steady improvements for one client", 600, "3 workflows a month", "Error checks", "Small changes", "Usage report"],
    ["Agency", "Automation across several clients", 1400, "8 workflows a month", "Reusable templates", "Repairs", "Connection records"],
  ], "Zapier, Make or n8n plans are separate."),
  "CRM & Tool Integrations": project(["Fields and record types", "One-way or two-way updates", "Duplicate records"], [
    ["Simple link", "One form into one CRM", 300, "1 connection", "Field matching", "Source tracking"],
    ["Joined-up leads", "All enquiries in one place", 1200, "Up to 4 connections", "Duplicate rules", "Failure alerts", "Two-week total check"],
    ["Custom sync", "Records that change in both systems", 3500, "Up to 3 systems", "API development", "Sync log", "Retry controls"],
  ], "Software plans and connector fees are separate."),
  "Custom AI Workflows": project(["Accuracy required", "Examples available", "Privacy and hosting needs"], [
    ["Trial", "Find out if AI is good enough", 900, "1 task, 20 examples", "Agreed pass mark", "Scored results"],
    ["Working tool", "A proven trial made usable", 4500, "1 tool", "Staff screens", "Review and approval", "Cost tracking"],
    ["Private setup", "Sensitive data or strict rules", 9000, "1 tool", "Private cloud options", "Access controls", "Audit history"],
  ], usage),
};
