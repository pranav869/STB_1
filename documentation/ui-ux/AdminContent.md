# Page Documentation: Admin Content

## Page Information
- **Page Name**: CMS Content Manager
- **Route**: `/admin/content`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Manage the copy, headings, hero image banners, and slogans displayed across the public front face of the application.

---

## Screen Overview
An administrative CMS control center. It lets admins update website content (e.g., hero slogans, banner paths, and features highlights) in real-time without editing source code.

---

## User Goals
- Update website slogans and announcements for upcoming holiday travel sales.
- Change landing page hero images or feature section assets easily.
- Edit terms of service, privacy policies, or FAQ articles.

---

## Actions

### Primary Actions
- **Update Hero Slogans**: Saves updated text for main titles, subtitles, and welcome messages.
- **Publish FAQ Item**: Adds or edits questions and answers in the help directories.

### Secondary Actions
- **Upload Image Asset**: Saves new static image assets to the asset database.
- **Discard Draft**: Reverts uncommitted text edits to past published values.

---

## Layout Structure

1. **Section Welcome Header**: Displays the title *"Website Content Editor (CMS)"* and a list of editable sections.
2. **CMS Workspace Tabs**:
   - `Hero Section`: Headline, sub-headline, and banner image fields.
   - `Feature Cards`: Grid headers, descriptions, and icon mappings.
   - `Footer Details`: Copy, license, privacy terms, and social links.
3. **Responsive Forms Panel**: Input fields matched to the active tab, complete with preview panels.

---

## Form Specifications

### Hero Text Form
- **Fields**:
  - `Hero Title` (Input, Required, e.g., *"Premium Chauffeur & Tour Booking"*)
  - `Hero Subtitle` (Textarea, Required)
  - `Primary CTA Button Target` (Input, Required)
- **Validation**: Enforce minimum lengths to maintain hero layouts and design grids.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/content/homepage` (Retrieves website landing text assets).
  - `PUT /api/content/homepage` (Saves homepage adjustments).
- **Database Tables**: Directly targets rows inside the `site_content` or `cms_variables` collections.
