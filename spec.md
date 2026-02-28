# Specification

## Summary
**Goal:** Build TalentHubHire, a full-featured ATS + Recruiter Referral Tracking SaaS frontend with role-based access, open roles management, candidate submission flows, referral link tracking, recruiter and admin dashboards, commission management, and a premium SaaS visual design.

**Planned changes:**
- Add role-based access with Admin and Recruiter roles; role selector on app load; seed 2 recruiters and 1 admin; hide admin-only features from Recruiter view
- Build Open Roles page with role cards showing title, experience, location, CTC, and status, plus View Details, Submit Candidate, and Copy Referral Link buttons
- Implement Role Details modal/page displaying all fields including client name, JD, skills, notice period, interview process, commission range (20–50%), and status
- Build public Candidate Application page at `/apply?role={roleId}&ref={recruiterId}` with role details and application form; auto-assign candidate to referencing recruiter on submission
- Add Manual Candidate Submission form (triggered from role card or nav) pre-filling role, tagging source as "Manual", and immediately showing candidate in recruiter dashboard
- Build Recruiter Dashboard with stat cards (submissions, interviews, offers, closures, conversion rate, commission earned, commission %), candidate table with status, and Referral Link Performance section
- Build Admin Dashboard with platform-wide stat cards, Recruiter Performance table with metrics, and All Candidates section where admin can update candidate statuses via dropdown
- Implement Admin Role Management (add/edit/delete roles, toggle Active/Closed status); seed at least 4 sample roles with full realistic data
- Implement commission management: default 20%, admin-adjustable per recruiter (20–50%), auto-calculated commission earned based on closures
- Add Admin-only Global Theme Control panel with primary and accent color pickers that update CSS custom properties in real time
- Update footer with clickable mailto link to talenthubhire.hr@gmail.com and a WhatsApp Support button opening wa.me with pre-filled message
- Apply premium SaaS design system: deep navy, vibrant teal, soft gold palette; Inter/Playfair Display typography; rounded-xl corners, soft shadows, smooth hover effects across all pages
- Set up all routes using TanStack Router: `/`, `/roles`, `/apply`, `/recruiter/dashboard`, `/admin/dashboard`, `/admin/panel`

**User-visible outcome:** Users can switch between Admin and Recruiter roles, browse and manage job roles, submit candidates manually or via referral links, track candidate pipeline statuses, view commission earnings, and manage the platform — all within a polished, consistently themed SaaS interface.
