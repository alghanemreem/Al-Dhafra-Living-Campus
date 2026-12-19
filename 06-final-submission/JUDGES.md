# Al Dhafra Living Campus — Working MVP

**Tatweer Hackathon 2026 | Track 2: Community**  
*Beyond the classroom. Beyond the festival.*

## 1. Open the working prototype

- **[Live website](https://alghanemreem.github.io/Al-Dhafra-Living-Campus/)**
- **[Demonstration video](https://drive.google.com/file/d/1RRS-XdCrYj-Q9I9k6Nnb-cELYuVQ4jAn/view?usp=sharing)**
- [Website source code](05-website/)
- [Supporting research and collaboration evidence](03-proof-of-concept/)

Our MVP is a web-based platform connecting university communities with educational and recreational experiences in Al Dhafra, while providing an enquiry channel for local guides and businesses. The website is functional and deployed, with real enquiry collection through Google Forms and a simulated reservation workflow. No physical hardware is required.

## 2. What judges can try

| Feature | Where to test | Expected behaviour |
|---|---|---|
| Experience discovery | [Home](https://alghanemreem.github.io/Al-Dhafra-Living-Campus/#experiences) | Browse eight experiences, select Learn, Explore or Unwind, and search for destinations. Searching for `Shams` with All experiences selected should show the solar power plant. |
| Academic field trips | [Learn](https://alghanemreem.github.io/Al-Dhafra-Living-Campus/learn.html) | View ecology, heritage and renewable energy experiences, suggested assignments and the university trip enquiry link. |
| Recreational group trips | [Explore](https://alghanemreem.github.io/Al-Dhafra-Living-Campus/explore.html#recreational-trip) | View outings and open the request form intended for university teams, Student Affairs and clubs. |
| Discount calculator | [Unwind](https://alghanemreem.github.io/Al-Dhafra-Living-Campus/unwind.html#calculator) | Change the reference price and numbers of students and companions to estimate group costs and savings. |
| Reservation demonstration | [Unwind — reservation](https://alghanemreem.github.io/Al-Dhafra-Living-Campus/unwind.html#reservation) | Transfer the estimate, choose a preferred date, acknowledge the simulation and create a demonstration reservation reference. |
| Local collaboration | [Join Us](https://alghanemreem.github.io/Al-Dhafra-Living-Campus/join.html) | View guide eligibility criteria and open the guide or business interest form. |
| Contact | [Contact Us](https://alghanemreem.github.io/Al-Dhafra-Living-Campus/#contact) | Open the external Google Form for enquiries and feedback. Submitted responses are collected for the project team. |

### Suggested calculator demonstration

Enter AED 499, one student and two companions, then select **Calculate total**.

| Output | Expected amount (before VAT) |
|---|---:|
| Original group price | AED 1,497.00 |
| Student subtotal (30% proposed discount) | AED 349.30 |
| Companion subtotal (20% proposed discount) | AED 798.40 |
| Discounted total | AED 1,147.70 |
| Estimated savings | AED 349.30 |

Select **Use this estimate in reservation** and follow the reservation steps. No actual booking or payment is made. These figures demonstrate the prototype's pricing model, not a confirmed commercial offer.

## 3. How it works — data flow

```mermaid
flowchart TD
    A[GitHub Pages] --> B[HTML pages, CSS and JavaScript]
    B --> C[Experience cards in HTML]
    C --> D[Browser search and category filters]
    D --> E[Matching experiences]
    B --> F[Price and group-size inputs]
    F --> G[Browser discount calculation]
    G --> H[Group estimate and savings]
    H --> I[Simulated reservation form]
    I --> J[Demo reservation result]
    B --> K[Enquiry and collaboration links]
    K --> L[External Google Form]
    L --> M[Real responses collected in Google Forms]
    M --> N[Project team reviews and follows up manually]
```

The website is a static front-end application. Experience discovery and pricing interactions run in the browser. Google Forms is the functional external data collection mechanism: users submit genuine enquiries, which are collected in Google Forms for the project team to review and follow up manually. This supports real enquiry collection without requiring a custom backend. Provider availability and operational arrangements require manual confirmation.

### Data structure

| Data | Structure and location |
|---|---|
| Experience catalogue | HTML experience cards with `data-category`, `data-search`, unique section IDs, titles, locations, descriptions, images, displayed prices and links. |
| Calculator inputs | Numeric fields for original price, student count and companion count. |
| Calculator outputs | Original total, student subtotal, companion subtotal, discounted total and savings displayed in dedicated HTML elements. |
| Reservation inputs | Selected estimate, preferred date, full-day duration and acknowledgement that the booking is simulated. |
| Enquiries | A shared external Google Form collects actual responses from contact, trip request and collaboration links. Response collection is external to the static website. |

There is no custom database or live provider inventory integration demonstrated by this MVP. Catalogue entries and reference prices are maintained in the website files.

## 4. Technical notes and running the code

**Stack:** HTML5, CSS, vanilla JavaScript, GitHub Pages and Google Forms.

| File or directory | Responsibility |
|---|---|
| `index.html` | Homepage, experience catalogue, search/filter controls and contact link. |
| `learn.html` | Educational experiences, assignment resources and academic trip requests. |
| `explore.html` | Recreational experiences and university group trip requests. |
| `unwind.html` | Offers, calculator and simulated reservation interface. |
| `join.html` | Local guide eligibility and business collaboration enquiries. |
| `css/style.css` | Shared visual styling and layout. |
| `js/main.js` | Shared website scripting. |
| `js/home.js` | Homepage-specific scripting for the discovery interface. |
| `js/unwind.js` | Unwind-specific scripting for the calculator and reservation workflow. |
| `images/`, `resources/` | Referenced visual assets, assignment guide and photo credits. |

The calculator uses the following pricing model:

- Original total = original price × (students + companions)
- Student subtotal = original price × 0.70 × students
- Companion subtotal = original price × 0.80 × companions
- Discounted total = student subtotal + companion subtotal
- Savings = original total − discounted total

### Run locally

1. Download or clone the repository.
2. Open the `05-website` directory (or the directory containing `index.html` and its accompanying assets).
3. Run `python -m http.server 8000` from that directory using Python 3.
4. Open `http://localhost:8000/` in a browser with JavaScript enabled.

Keep the CSS, JavaScript, images and resources in their original relative directories. Internet access is needed for Google Forms, external information links and remotely hosted images. No package installation or custom backend is required for the static website.

## 5. Novelty and Differentiation

Al Dhafra Living Campus introduces a university-focused approach to regional tourism by integrating academic field trips, university-organised recreational outings, independent student travel, student and companion discounts, and local collaboration within a single platform.

Unlike conventional tourism platforms that primarily target general visitors, or educational trip providers that commonly focus on school students, our initiative specifically addresses the academic, recreational and financial needs of university students.

### Key Differentiating Features

- **Academic integration:** Field trips connected to university disciplines, supported by suggested learning activities and post-trip assignments that lecturers can adapt to their courses.
- **Academic and non-academic experiences:** A unified platform serving lecturers, academic departments, Student Affairs, student clubs and independent student travellers.
- **Student and companion discounts:** A pricing approach that encourages students to visit Al Dhafra with friends and family, extending the potential economic benefits beyond university-organised trips.
- **Local guide and business network:** A dedicated channel for qualified local guides and businesses to express interest in providing educational experiences and student offers.
- **Recurring tourism demand:** Utilising existing university networks and academic calendars to encourage visits beyond festival periods.
- **Repeat-visit potential:** Introducing students to Al Dhafra through organised university trips while encouraging subsequent independent visits.

### Where Judges Can See the Novelty

| MVP feature | Location |
|---|---|
| Academic experiences and assignment resources | Learn |
| University-organised recreational outings | Explore |
| Student and companion discount calculator | Unwind |
| Independent student travel and simulated reservations | Unwind |
| Local guide and business collaboration | Join Us |
| Integrated experience discovery and filtering | Home |

The originality of the initiative lies in its university-centred model and the integration of these complementary services into one platform designed specifically for Al Dhafra. Rather than introducing a new technical algorithm, the project applies existing digital technologies to a distinct community and economic development opportunity.

## 6. What is real and what is simulated?

| Component | Status |
|---|---|
| Website and experience catalogue | Published front-end MVP; real destinations, manually curated content. |
| Search, filtering and calculator | Functional browser-based interactions, using manually curated catalogue data and proposed pricing. |
| Assignment guide | Educational resource linked from Learn; suggested activities, not university-approved coursework. |
| Contact and feedback | Functional Google Forms integration; actual responses are collected. |
| Academic and recreational trip requests | Functional enquiry collection through Google Forms; trip arrangements require manual follow-up. |
| Guide and business expressions of interest | Functional enquiry collection through Google Forms; no automated approval or onboarding. |
| Reservation workflow | Simulation only; no confirmed reservation, live availability or payment processing. |
| Educational trip fees and leisure discounts | Proposed/reference figures used for demonstration; not guaranteed provider rates. |
| Local guide network | Interest and eligibility interface; no verified guide marketplace or automated matching. |
| Business cooperation | Real discussions and supporting correspondence; commercial arrangements remain subject to confirmation. |

**Pricing clarification:** Soon Holidays subsequently supplied a separate combined wildlife and heritage package quotation (20% student and 12.5% accompanying adult discounts). The website retains its original illustrative pricing model; it does not represent that quotation or a confirmed booking. Bab Al Nojoum accommodation terms remain subject to confirmation.

## 7. Validation and supporting evidence

Our project research includes a preliminary survey of 50 students, academic consultation, business discussions and qualitative MVP feedback from four individuals outside the project team.

Reviewers highlighted the platform's usability, student-focused concept, clear information and interactive discount calculator. They recommended improving transportation information, trip durations, itineraries, availability and adding an FAQ section.

The full [MVP evaluation and user feedback]([03-proof-of-concept/README.md]([https://github.com/alghanemreem/Al-Dhafra-Living-Campus/tree/main/03-proof-of-concept)](https://github.com/alghanemreem/Al-Dhafra-Living-Campus/blob/main/03-proof-of-concept/README.md)) documents all four reviews, key findings and proposed improvements. This represents preliminary usability feedback rather than large-scale validation.

Supporting documents and business correspondence are available in the [proof-of-concept folder]([03-proof-of-concept/](https://github.com/alghanemreem/Al-Dhafra-Living-Campus/tree/main/03-proof-of-concept)). The [demonstration video](https://drive.google.com/file/d/1RRS-XdCrYj-Q9I9k6Nnb-cELYuVQ4jAn/view?usp=sharing) provides a walkthrough alongside the live website.

AI tools assisted with research, documentation and website development. The team directed the project, conducted surveys and consultations, evaluated outputs and made final project decisions.
