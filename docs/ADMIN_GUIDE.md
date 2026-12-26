# Admin guide

Open `/admin` on the website. On your computer: `http://localhost:3000/admin`.

## Everyday work
| To do this | Go to |
| --- | --- |
| Read and follow up messages | Enquiries. Set a status, add private notes, or reply by email |
| Write or edit an article | Blog posts |
| Change the text on a main page | Pages, or Main services |
| Change one platform or specific service | Service pages |
| Add a simple text page | Extra pages, then link to it from Menus |
| Add people, quotes or agency logos | Team, Testimonials, Agency logos |
| Change the menu bar, dropdowns or footer links | Menus |
| Change contact details, social links or company numbers | Site settings |

## Saving
- **Save Draft** keeps your changes private. **Publish changes** makes them live within a few seconds.
- The arrow button beside Save Draft opens a preview with your drafts showing.
- **Versions** lists earlier copies. Open one to compare it or restore it.
- Deleted posts, pages and people go to the trash first, where they can be restored.
- Team, testimonials, logos, menus and settings have no drafts. They go live when you save.

## Rules built into the admin
- **Permission.** Team members, testimonials, logos and case studies stay hidden until you tick the permission box.
- **Prices.** Every plan says "Price on request" until you tick **Show prices** on that page. The figures already there are samples: correct them first.
- **Privacy and Terms.** Both stay hidden until every detail is filled in and the approval box is ticked. Have a legal professional review them first. The text says who receives enquiries and that there are no analytics cookies, so update it if either changes.
- **Addresses.** If you change the address of a published page, visitors to the old one are redirected. For links to your previous website, add them under Redirects.

## Still changed in code
Illustrations, button text on most pages, a few short linking sentences, and the one illustrated section that is unique to each main service page.

## Users
- **Admin**: everything. **Editor**: content and enquiries, but not users, Site settings or Privacy and Terms.
- Passwords need at least 12 characters. Five wrong attempts lock an account for 15 minutes.
- Forgotten password: the link on the sign-in page needs email to be set up. Without it, run `npm run cms:password` on the server.

## Email alerts for enquiries
1. Add the `SMTP_` details to the server's environment (see `.env.example`) and restart.
2. In Site settings, open Enquiries and add who should be emailed.
3. Send a test message from the Contact page.

Every enquiry is saved in the admin, whether or not the email arrives.
