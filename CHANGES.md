# CDAXX website: changes made from "Website Improvement Suggestions"

## Fill these in before going live (search the project for the file names)
| What | Where |
|---|---|
| Phone number, WhatsApp number, social links | `src/config/site.js` (also Play Store / App Store links) |
| Course duration and fees (empty = shows "Contact us") | `src/data/courses.js` |
| Combo packages (SAMPLES, edit or delete) | `src/data/courses.js` -> `packages` |
| Trainer profiles (page shows a placeholder until added) | `src/data/trainers.js` |
| Real student reviews / video reviews | `src/data/reviews.js` |
| FAQ answers, review before launch | `src/data/faqs.js` |
| Terms / payment / refund wording, review with a legal advisor | `src/pages/Terms.jsx` |
| Verified partner logos / credentials | `src/components/TrustPoints.jsx` |
| Blog articles | `src/data/blog.js` |

## Email / WhatsApp confirmation
The form still posts to your existing Google Apps Script. To email the visitor a confirmation,
add this inside your script's `doPost(e)` after you parse the data:

    const d = JSON.parse(e.postData.contents);
    MailApp.sendEmail(d.email, "We received your CDAXX request",
      "Hi " + d.name + ",\n\nThanks for your interest in " + d.courseName +
      ". Our team will contact you shortly.\n\nCDAXX");

Extra fields now sent: `type` (enquiry, demo, brochure, webinar, call, expert) and `source` (page path).
The `message` field is prefixed with the type, e.g. "[Free demo]".

## Run
    npm install
    npm start        (or npm run build)
