# [Your Name] Portfolio Website — Technical Documentation

**Institution:** Caraga State University — College of Computing and Information Sciences  
**Course:** IT110 Web Systems and Technologies  
**Version:** 1.0  

| Field | Details |
| :--- | :--- |
| **Prepared by** | [Full Name] |
| **Course and Section** | [e.g. BSIT 2-A] |
| **Instructor** | [Instructor's Name] |
| **Date Submitted** | [Month Day, Year] |
| **Live Website** | [https://yourname.vercel.app] |
| **GitHub Repository** | [https://github.com/username/portfolio] |

---

## 1. Introduction

### 1.1 Purpose and Scope
This document describes the design, development, deployment, and testing of [Your Name]'s portfolio website, a responsive web application built with Nuxt 3 and PHP that presents the developer's profile, technical skills, academic/personal projects, and contact information to prospective employers, OJT coordinators, and clients.

**Out of scope:** user accounts, a full database management system, and an admin panel.

### 1.2 Objectives
1. To design a minimalist, responsive interface using semantic HTML5 and CSS3.
2. To implement interactive features—including a mobile menu and light/dark mode toggle—using Nuxt 3 (Vue 3) and TypeScript.
3. To build a secure contact form handler using PHP 8.
4. To manage the source code using Git and GitHub, and deploy the application online.
5. To test the website for functionality, cross-browser compatibility, accessibility, and performance.

### 1.3 Definitions and Acronyms
| Term | Definition |
| :--- | :--- |
| **HTML / CSS / JS** | Structure / style and layout / behavior of a web page |
| **Nuxt 3** | Vue-based full-stack web framework used for components and routing |
| **PHP** | Server-side scripting language used to process contact form submissions |
| **Responsive** | A layout that adapts cleanly to different screen sizes (360 px to 1920 px) |
| **FR / NFR** | Functional Requirement / Non-Functional Requirement |

---

## 2. Requirements Specification

### 2.1 Users and Operating Environment
The primary users are employers, OJT coordinators, and freelance clients evaluating the developer's qualifications and projects. The website runs on modern browsers (Chrome, Edge, Firefox, Safari) across smartphones (360 px) up to desktop monitors (1920 px). It was developed on a Windows laptop using VS Code, Git, Chrome DevTools, Node.js, and PHP 8.2.

### 2.2 Functional Requirements
| ID | Requirement | Priority |
| :--- | :--- | :--- |
| **FR-01** | The system shall display the developer's name, photo, and introduction. | High |
| **FR-02** | The system shall provide a navigation menu linking to every section. | High |
| **FR-03** | The system shall display at least 3 projects with description, image, and link. | High |
| **FR-04** | The system shall allow visitors to contact the developer via a PHP-backed form and email link. | High |
| **FR-05** | The system shall allow switching between light and dark mode. | Medium |

### 2.3 Non-Functional Requirements
| ID | Category | Requirement |
| :--- | :--- | :--- |
| **NFR-01** | Usability | The layout shall adapt from 360 px to 1920 px with no horizontal scrolling. |
| **NFR-02** | Performance | The home page shall load within 3 seconds on 4G. |
| **NFR-03** | Compatibility | The system shall work on the latest Chrome, Edge, Firefox, and Safari. |
| **NFR-04** | Accessibility | All images shall have alt text; text shall maintain at least 4.5:1 contrast. |

---

## 3. System Design

### 3.1 Architecture and Site Map
Code is authored in VS Code, versioned in Git/GitHub, and built with Nuxt 3, while contact form requests are routed to `api/contact.php`. The single-page layout connects five sections: `#home`, `#about`, `#skills`, `#projects`, and `#contact`.

*(Insert Figure 1: Architecture and site map diagram before final PDF export)*

### 3.2 User Interface Design
The Home section places the developer photo on the left and the introduction on the right on desktop viewports. On mobile devices, the layout stacks vertically with the photo above the introduction for comfortable single-hand reading.

*(Insert Figure 2: Desktop and mobile wireframes before final PDF export)*

### 3.3 Design System and Responsiveness
| Element | Value | Used for / Why |
| :--- | :--- | :--- |
| **Primary color** | `#1E2761` (Navy) / `#60A5FA` (Dark mode) | Headings, primary buttons, and active links for high contrast |
| **Accent color** | `#2563EB` (Blue) / `#EEF2FF` (Soft tint) | Focus rings, skill tags, and hover states |
| **Fonts** | Poppins / Inter | Poppins for clear headings; Inter for readable body copy |
| **Breakpoints** | `576 px`, `992 px` | 1 column on phone, 2 on tablet, 3 on desktop |
| **Layout technique** | CSS Grid, Flexbox, media queries | Clean alignment without horizontal overflow |

---

## 4. Implementation

### 4.1 Technology Stack and Project Structure
| Technology | Used for in my website |
| :--- | :--- |
| **HTML5** | Semantic structure: `header`, `nav`, `main`, `section`, `footer` |
| **CSS3** | Custom properties for light/dark themes, Grid/Flexbox, media queries |
| **Nuxt 3 / Vue 3 / TS** | Modular components, responsive menu state, dark mode composable |
| **PHP 8** | Server-side contact form validation, sanitization, and JSON persistence |
| **Tools / Hosting** | VS Code, Git, GitHub, XAMPP PHP, Vercel |

---

## 5. Version Control and Deployment
The source code is tracked with Git and hosted on GitHub. Commits are organized per feature (e.g., `Add responsive navbar`, `Implement dark mode toggle`, `Add PHP contact endpoint`).

---

## 6. Testing
*(Run the site in your browser and Chrome DevTools Lighthouse, then fill in actual results in Tables 6, 7, and 8 before exporting to PDF.)*

---

## 7. Conclusion and Recommendations
This project achieved all functional and non-functional objectives by delivering a minimalist, responsive Nuxt 3 and PHP portfolio with light/dark mode support. For future improvements, a custom domain, SMTP email delivery via PHPMailer, and a blog section can be added.
