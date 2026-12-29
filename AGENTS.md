# Project rules

- Keep audit input validation in a browser-safe schema module shared by the server function and its tests, so validation can be tested without sending email.
- Scope the coach landing CSS and client DOM queries to `.coachs-page`; restore any document scrolling overrides on unmount so preserved routes retain their design.
- Keep the coach questionnaire client-side with browser-safe identity validation; its summary is shared manually and must not call the audit email function.
- Reuse the scoped coach stylesheet for the legal, contact and audit pages and isolate their layout overrides in their own stylesheets, so existing pages retain their appearance.
- Keep the site address, share image and default description in one browser-safe module read by every route head, so share tags stay absolute and consistent.
- Keep first-call duration bounds in a browser-safe module used by the homepage and its test, so the announced booking duration has a concrete regression check.