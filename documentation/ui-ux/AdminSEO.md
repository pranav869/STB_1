# Page Documentation: Admin SEO

## Page Information
- **Page Name**: SEO & Metadata Engine
- **Route**: `/admin/seo`
- **Module**: Admin Portal
- **User Role**: System Administrator
- **Access Permissions**: Authenticated Admin (Assigned `ADMIN` Role)
- **Purpose**: Manage the platform's search engine optimizations, meta tags, and open-graph parameters to optimize indexing and search rankings.

---

## Screen Overview
An administrative SEO control center. It lets admins manage search engine listings, configure meta descriptions and keywords, and update open-graph assets to optimize sharing on third-party channels (like WhatsApp, Facebook, etc.).

---

## User Goals
- Update search engine titles and key meta terms to drive organic visitor traffic.
- Configure open-graph image assets to ensure sharing previews look professional.
- Track index status and configure robots.txt parameters.

---

## Actions

### Primary Actions
- **Update Meta Tags**: Saves changed metadata titles, descriptions, and keywords.
- **Save OG Defaults**: Saves updated open-graph images and descriptions.

### Secondary Actions
- **Generate XML Sitemap**: Re-scans active packages and tours to compile a sitemap.
- **Inspect SEO Health**: Shows status diagnostics checks for tag compliance.

---

## Layout Structure

1. **Section Welcome Header**: Displays the title *"SEO & Meta Tags Editor"* and high-level health stats.
2. **Dynamic Preview Cards Grid**:
   - Displays real-time mock previews of search engine results (Google Search card mockup) and social sharing previews.
3. **Responsive SEO Forms**:
   - `Title Tag`: Standard title tag input.
   - `Meta Description`: Rich summary text area.
   - `Meta Keywords`: Split-pills keyword editor.
   - `Open-Graph Image URL`: Input field to set preview graphics assets.

---

## Form Specifications

### Meta Data Form
- **Fields**: Meta Title, Description, Keywords, OG Image, Canonical URL.
- **Validation**:
  - SEO Title: Recommended length is $50$ to $60$ characters.
  - SEO Description: Recommended length is $120$ to $160$ characters.
- **Feedback**: Shows real-time character counters that turn red if recommended lengths are exceeded, helping admins optimize titles for search engine result layouts.

---

## Technical Specifications
- **Backend APIs utilized**:
  - `GET /api/seo/metadata` (Loads metadata settings).
  - `PUT /api/seo/metadata` (Updates configuration file).
- **Database Tables**: Reads and writes to the `seo_meta` collection or updates static configuration files.
