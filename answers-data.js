(function () {
  const raw = String.raw;

  window.ANSWER_SITE = {
    siteTitle: "Software Engineering Answer Studio",
    sections: [
      {
        id: "sdlc",
        shortTitle: "SDLC",
        page: "sdlc-process-models.html",
        title: "SDLC Process Models",
        subtitle: "Model diagrams, strengths, limitations, and exam-ready comparisons for common software life cycle approaches.",
        accent: "#0f766e",
        tags: ["Waterfall", "Spiral", "Prototype", "Agile", "V-Model"],
        questions: [
          {
            q: "Draw and explain the Waterfall Model. State two limitations.",
            parts: [
              { type: "flow", title: "Waterfall model", steps: ["Requirements", "System Design", "Implementation", "Testing", "Deployment", "Maintenance"] },
              { type: "p", text: "The Waterfall model is a linear SDLC model where each phase is completed, reviewed, and signed off before the next phase begins. It works best when requirements are stable and the team can define the solution clearly at the start." },
              { type: "ul", items: ["Requirements: collect user needs and prepare the SRS.", "System Design: convert requirements into architecture, database, interface, and module design.", "Implementation: write code according to the design.", "Testing: verify the product against the requirements.", "Deployment: deliver the product to users.", "Maintenance: fix defects, adapt to changes, and improve the product."] },
              { type: "callout", label: "Two limitations", text: "It is hard to accommodate requirement changes after sign-off, and working software appears late, so users may discover misunderstandings only near the end." }
            ]
          },
          {
            q: "Draw and explain the Spiral Model. Why is it considered risk-driven?",
            parts: [
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">Spiral cycle</div><div class=\"dfd-grid\"><div class=\"dfd-node\"><strong>1. Objectives</strong>Set goals, alternatives, constraints.</div><div class=\"dfd-node\"><strong>2. Risk Analysis</strong>Identify and reduce technical, cost, schedule, and requirement risks.</div><div class=\"dfd-node\"><strong>3. Engineering</strong>Develop prototype, design, code, and verify the increment.</div><div class=\"dfd-node\"><strong>4. Evaluation</strong>Customer reviews the result and planning starts for the next loop.</div></div></section>" },
              { type: "p", text: "The Spiral model combines iterative development with systematic risk management. The project is developed in repeated loops; each loop produces a more complete version of the software." },
              { type: "p", text: "It is called risk-driven because the amount of planning, prototyping, validation, and documentation in each loop is decided by the risks discovered in that loop. A risky requirement may lead to a prototype, a risky technology may lead to a proof of concept, and a risky schedule may lead to scope reduction." },
              { type: "ul", items: ["Suitable for large, costly, and complex projects.", "Customer feedback is collected at the end of each iteration.", "Risks are handled early instead of being discovered only during final testing."] }
            ]
          },
          {
            q: "Differentiate: Waterfall vs Spiral vs Prototype vs Agile/Incremental.",
            parts: [
              {
                type: "table",
                headers: ["Basis", "Waterfall", "Spiral", "Prototype", "Agile/Incremental"],
                rows: [
                  ["Development style", "Sequential phases", "Iterative loops with risk analysis", "Build a quick model first", "Small working increments delivered frequently"],
                  ["Best for", "Stable requirements", "Large and risky projects", "Unclear requirements or UI-heavy systems", "Changing requirements and fast feedback"],
                  ["Customer involvement", "High at start and acceptance", "At every spiral review", "Very high during prototype evaluation", "Continuous through reviews and backlog refinement"],
                  ["Risk handling", "Weak, mostly late", "Strong, explicit risk focus", "Reduces requirement misunderstanding", "Reduces product risk through frequent delivery"],
                  ["Working software", "Late", "At selected iterations", "Early prototype may not be production-ready", "Early and regular"],
                  ["Limitation", "Rigid", "Costly and management-heavy", "Users may mistake prototype for final product", "Needs disciplined team and active customer"]
                ]
              }
            ]
          },
          {
            q: "Draw the Prototype Model and explain throw-away vs evolutionary prototyping.",
            parts: [
              { type: "flow", title: "Prototype model", steps: ["Initial Requirements", "Quick Design", "Build Prototype", "User Evaluation", "Refine Prototype", "Final System"] },
              { type: "p", text: "The Prototype model is used when users cannot fully describe requirements at the beginning. A quick working model is created to clarify inputs, outputs, screens, reports, and workflow. Feedback is used to improve the requirements and design." },
              {
                type: "table",
                headers: ["Type", "Meaning", "When useful", "Risk"],
                rows: [
                  ["Throw-away prototype", "The prototype is discarded after learning the requirements. The final system is built separately using proper architecture.", "When the prototype is only for requirement discovery.", "Extra time is spent building something that will not be delivered."],
                  ["Evolutionary prototype", "The prototype is gradually improved until it becomes the final product.", "When early delivery matters and the architecture can grow safely.", "A badly designed quick prototype may become difficult to maintain."]
                ]
              }
            ]
          },
          {
            q: "Draw and explain the V-Model of software development.",
            parts: [
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">V-Model mapping</div><div class=\"v-model\"><div class=\"v-cell\"><strong>Requirements analysis</strong>Defines acceptance criteria.</div><div class=\"v-cell\"><strong>Acceptance testing</strong>Validates user needs.</div><div class=\"v-cell\"><strong>System design</strong>Defines complete system behavior.</div><div class=\"v-cell\"><strong>System testing</strong>Tests the complete system.</div><div class=\"v-cell\"><strong>Architecture design</strong>Defines components and interfaces.</div><div class=\"v-cell\"><strong>Integration testing</strong>Tests component interaction.</div><div class=\"v-cell\"><strong>Module design</strong>Defines internal logic of units.</div><div class=\"v-cell\"><strong>Unit testing</strong>Tests individual modules.</div><div class=\"v-cell v-center\">Coding at the bottom of the V</div></div></section>" },
              { type: "p", text: "The V-Model is a verification and validation model. The left side contains development phases and the right side contains matching test phases. Test planning begins early, so each requirement or design decision has a corresponding validation activity." },
              { type: "ul", items: ["Verification asks: Are we building the product right?", "Validation asks: Are we building the right product?", "It is useful for systems where quality, traceability, and early test planning are important."] }
            ]
          }
        ]
      },
      {
        id: "requirements",
        shortTitle: "SRS/DFD/ERD",
        page: "requirements-modelling.html",
        title: "Requirements & Modelling: SRS, DFD, ERD, Data Dictionary",
        subtitle: "Complete requirement templates, data-flow diagrams, entity models, assumptions, and structured analysis comparisons.",
        accent: "#c2410c",
        tags: ["SRS", "DFD", "ERD", "Data Dictionary", "UML"],
        questions: [
          {
            q: "Write an SRS with assumptions for a Library Management System.",
            parts: [
              { type: "p", text: "An SRS for a Library Management System defines what the system must do for members, librarians, and administrators. The answer below uses reasonable assumptions so the requirement boundary is clear." },
              { type: "callout", label: "Assumptions", text: "The library has registered members, each book has a unique accession number, borrowing rules are defined by the librarian, and the system is used inside one institution." },
              { type: "ul", items: ["Purpose: automate book cataloging, issue, return, fine calculation, and reports.", "Users: librarian, member/student, administrator.", "Functional requirements: register members, add/update/delete books, search books, issue books, return books, calculate fine, reserve books, generate overdue reports, and manage user login.", "Non-functional requirements: secure authentication, fast search response, backup support, audit log for issue/return transactions, and simple user interface.", "Constraints: issue limit, due date policy, fine per day, and unique ID for every book copy.", "Data requirements: Book, Member, Librarian, IssueTransaction, Fine, Reservation, Category, Publisher."] },
              { type: "p", text: "A good SRS should be complete, unambiguous, verifiable, consistent, modifiable, and traceable. For example, instead of saying search should be fast, write that search results should appear within two seconds for normal catalog size." }
            ]
          },
          {
            q: "Draw DFD Level 0, 1 and 2 for an Online Food Ordering System.",
            parts: [
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">Level 0: Context diagram</div><div class=\"dfd-grid\"><div class=\"dfd-node\"><strong>Customer</strong>Registration, order request, payment details, feedback.</div><div class=\"dfd-node\"><strong>Online Food Ordering System</strong>Accepts order, coordinates payment, restaurant, and delivery.</div><div class=\"dfd-node\"><strong>Restaurant</strong>Menu, availability, acceptance, preparation status.</div><div class=\"dfd-node\"><strong>Payment Gateway</strong>Payment authorization and confirmation.</div><div class=\"dfd-node\"><strong>Delivery Partner</strong>Pickup, delivery status, confirmation.</div></div></section>" },
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">Level 1: Major processes</div><div class=\"dfd-grid\"><div class=\"dfd-node\"><strong>1. Manage Account</strong>Register, login, profile, address.</div><div class=\"dfd-node\"><strong>2. Browse Menu</strong>Restaurant list, items, price, availability.</div><div class=\"dfd-node\"><strong>3. Manage Cart</strong>Add item, change quantity, remove item.</div><div class=\"dfd-node\"><strong>4. Place Order</strong>Validate cart and create order.</div><div class=\"dfd-node\"><strong>5. Process Payment</strong>Send payment request and receive status.</div><div class=\"dfd-node\"><strong>6. Fulfil Order</strong>Restaurant preparation and delivery tracking.</div></div></section>" },
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">Level 2: Decomposition of Place Order</div><div class=\"dfd-grid\"><div class=\"dfd-node\"><strong>4.1 Validate Cart</strong>Check items, quantities, address, and login.</div><div class=\"dfd-node\"><strong>4.2 Check Availability</strong>Confirm restaurant is open and items are available.</div><div class=\"dfd-node\"><strong>4.3 Calculate Bill</strong>Subtotal, tax, discount, packing, delivery fee.</div><div class=\"dfd-node\"><strong>4.4 Create Order</strong>Save order and order items.</div><div class=\"dfd-node\"><strong>4.5 Update Status</strong>Pending payment, accepted, preparing, dispatched.</div><div class=\"dfd-node\"><strong>4.6 Notify Parties</strong>Customer, restaurant, and delivery partner receive updates.</div></div></section>" },
              { type: "p", text: "Data stores normally include Customer, Restaurant, Menu, Cart, Order, Payment, and Delivery. External entities are not shown as database tables in DFDs; they are outside the system boundary." }
            ]
          },
          {
            q: "Draw an ER Diagram for an Online Food Ordering System with cardinalities.",
            parts: [
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">ERD entities and cardinalities</div><div class=\"entity-grid\"><div class=\"entity-card\"><strong>Customer</strong>customer_id, name, phone, email<br>1 customer places many orders.</div><div class=\"entity-card\"><strong>Restaurant</strong>restaurant_id, name, location<br>1 restaurant offers many menu items and receives many orders.</div><div class=\"entity-card\"><strong>MenuItem</strong>item_id, name, price, availability<br>Many items belong to 1 restaurant.</div><div class=\"entity-card\"><strong>Order</strong>order_id, date, status, total<br>1 order belongs to 1 customer and 1 restaurant.</div><div class=\"entity-card\"><strong>OrderItem</strong>order_id, item_id, quantity, price<br>Resolves many-to-many between Order and MenuItem.</div><div class=\"entity-card\"><strong>Payment</strong>payment_id, mode, amount, status<br>1 order has 0 or 1 payment depending on payment stage.</div><div class=\"entity-card\"><strong>Delivery</strong>delivery_id, address, status<br>1 order has 0 or 1 delivery record.</div><div class=\"entity-card\"><strong>DeliveryPartner</strong>partner_id, name, phone<br>1 partner delivers many orders.</div></div></section>" },
              { type: "table", headers: ["Relationship", "Cardinality"], rows: [["Customer - Order", "One customer can place many orders; each order belongs to one customer."], ["Restaurant - MenuItem", "One restaurant has many menu items; each menu item belongs to one restaurant."], ["Order - OrderItem", "One order has one or many order items."], ["MenuItem - OrderItem", "One menu item can appear in many order items."], ["Order - Payment", "One order has zero or one payment record until payment succeeds."], ["DeliveryPartner - Delivery", "One partner can be assigned to many deliveries."]] }
            ]
          },
          {
            q: "Construct a Data Dictionary for a Book entity in a Library Management System.",
            parts: [
              {
                type: "table",
                headers: ["Field", "Type/Size", "Description", "Constraint"],
                rows: [
                  ["book_id", "Integer", "Unique internal book identifier", "Primary key, not null"],
                  ["isbn", "Varchar(20)", "International standard book number", "Unique when available"],
                  ["title", "Varchar(150)", "Book title", "Not null"],
                  ["author", "Varchar(120)", "Primary author name", "Not null"],
                  ["publisher", "Varchar(120)", "Publisher name", "Optional"],
                  ["category", "Varchar(60)", "Subject or classification", "Not null"],
                  ["edition", "Varchar(30)", "Edition details", "Optional"],
                  ["year", "Integer", "Publication year", "Valid four digit year"],
                  ["price", "Decimal(8,2)", "Purchase price", ">= 0"],
                  ["status", "Varchar(20)", "Available, Issued, Reserved, Lost", "Controlled values"],
                  ["shelf_no", "Varchar(20)", "Physical shelf location", "Optional"],
                  ["added_on", "Date", "Date the copy was added", "System date by default"]
                ]
              },
              { type: "p", text: "The data dictionary removes ambiguity by defining each data item, its format, constraints, default values, and meaning. It supports database design, validation rules, reports, and maintenance." }
            ]
          },
          {
            q: "Differentiate Structured Analysis (DFD-based) from Object-Oriented Analysis (UML-based).",
            parts: [
              {
                type: "table",
                headers: ["Basis", "Structured Analysis", "Object-Oriented Analysis"],
                rows: [
                  ["Main focus", "Processes, data flows, and data stores", "Objects/classes, attributes, behavior, and relationships"],
                  ["Common models", "DFD, data dictionary, ERD, process specification", "Use case, class, sequence, activity, state diagrams"],
                  ["Decomposition", "Top-down functional decomposition", "Object and responsibility decomposition"],
                  ["Data and behavior", "Often modeled separately", "Encapsulated together inside objects/classes"],
                  ["Best suited for", "Transaction processing and data-flow intensive systems", "Systems with complex domain objects and reusable design"],
                  ["Design continuity", "May need transformation into modules", "Maps naturally to object-oriented design and languages"]
                ]
              }
            ]
          },
          {
            q: "Write an SRS with assumptions, functional and non-functional requirements for a Hospital Management System.",
            parts: [
              { type: "callout", label: "Assumptions", text: "The hospital has outpatient and inpatient services, registered doctors, departments, beds, laboratory services, pharmacy, billing, and role-based users." },
              { type: "ul", items: ["Purpose: manage patient registration, appointments, consultation records, admission, discharge, lab orders, pharmacy, billing, and reports.", "Actors: patient, receptionist, doctor, nurse, lab technician, pharmacist, accountant, administrator.", "Functional requirements: patient registration, appointment scheduling, doctor allocation, electronic medical record, admission and bed allocation, prescription entry, lab test ordering, test report upload, pharmacy issue, billing, discharge summary, and management reports.", "Non-functional requirements: privacy and access control, high availability during hospital hours, daily backup, audit trail for medical records, response time below three seconds for routine screens, and data validation for clinical and billing entries.", "Constraints: each patient has a unique patient ID; only authorized doctors can update diagnosis; billing must preserve invoice history; medical records must not be deleted without audit."] },
              { type: "p", text: "The SRS should separate critical clinical functions from administrative functions so testing, security, and traceability can be handled carefully." }
            ]
          },
          {
            q: "Draw DFD Level 0 and Level 1 for a Railway Reservation System.",
            parts: [
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">Level 0: Context diagram</div><div class=\"dfd-grid\"><div class=\"dfd-node\"><strong>Passenger</strong>Search, booking, cancellation, payment, ticket.</div><div class=\"dfd-node\"><strong>Railway Reservation System</strong>Manages train search, seat availability, booking, cancellation, and ticketing.</div><div class=\"dfd-node\"><strong>Payment Gateway</strong>Payment request and payment result.</div><div class=\"dfd-node\"><strong>Railway Admin</strong>Train schedule, fare, coach, quota, route.</div></div></section>" },
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">Level 1: Major processes</div><div class=\"dfd-grid\"><div class=\"dfd-node\"><strong>1. Search Train</strong>Source, destination, date, class, quota.</div><div class=\"dfd-node\"><strong>2. Check Availability</strong>Seats, waitlist, fare, coach class.</div><div class=\"dfd-node\"><strong>3. Register Passenger</strong>Passenger details and identity.</div><div class=\"dfd-node\"><strong>4. Book Ticket</strong>Create PNR and reserve seat/waitlist.</div><div class=\"dfd-node\"><strong>5. Process Payment</strong>Online or counter payment confirmation.</div><div class=\"dfd-node\"><strong>6. Cancel Ticket</strong>Release seat and calculate refund.</div><div class=\"dfd-node\"><strong>7. Generate Ticket</strong>PNR, train, coach, seat, status.</div></div></section>" },
              { type: "p", text: "Important data stores are Train, Schedule, SeatAvailability, Passenger, Reservation, Payment, Cancellation, and Fare." }
            ]
          },
          {
            q: "Draw an ER Diagram for a Hospital Management System with cardinalities.",
            parts: [
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">Hospital ERD entities</div><div class=\"entity-grid\"><div class=\"entity-card\"><strong>Patient</strong>patient_id, name, age, gender, phone<br>1 patient can have many appointments and admissions.</div><div class=\"entity-card\"><strong>Doctor</strong>doctor_id, name, specialization<br>1 doctor handles many appointments.</div><div class=\"entity-card\"><strong>Department</strong>dept_id, name<br>1 department has many doctors.</div><div class=\"entity-card\"><strong>Appointment</strong>appt_id, date, time, status<br>Connects one patient with one doctor.</div><div class=\"entity-card\"><strong>Admission</strong>admission_id, admit_date, discharge_date<br>One patient may have many admissions.</div><div class=\"entity-card\"><strong>Room/Bed</strong>bed_id, ward, bed_no, status<br>One admission uses one bed at a time.</div><div class=\"entity-card\"><strong>Prescription</strong>prescription_id, date<br>One appointment may produce many medicines.</div><div class=\"entity-card\"><strong>LabTest</strong>test_id, name, result, status<br>One patient can have many lab tests.</div><div class=\"entity-card\"><strong>Bill</strong>bill_id, amount, status<br>One appointment/admission can generate bills.</div></div></section>" },
              { type: "table", headers: ["Relationship", "Cardinality"], rows: [["Department - Doctor", "One department has many doctors; each doctor belongs to one department."], ["Patient - Appointment", "One patient can book many appointments."], ["Doctor - Appointment", "One doctor attends many appointments."], ["Patient - Admission", "One patient can have many admissions."], ["Admission - Bed", "One admission is assigned one bed; a bed can be reused over time."], ["Appointment - Prescription", "One appointment may have zero or one prescription, and a prescription has many medicine lines."], ["Patient - LabTest", "One patient can have many lab test records."], ["Patient - Bill", "One patient can have many bills."]] }
            ]
          }
        ]
      },
      {
        id: "modular",
        shortTitle: "Modules",
        page: "modular-design.html",
        title: "Modular Design & Structure Charts",
        subtitle: "Hierarchy charts, coupling, cohesion, and top-down versus bottom-up design with practical examples.",
        accent: "#4338ca",
        tags: ["Structure Chart", "Coupling", "Cohesion", "Top-down", "Bottom-up"],
        questions: [
          {
            q: "Draw a Structure Chart for Process Order in an Online Food Ordering System.",
            parts: [
              { type: "tree", title: "Structure chart: Process Order", tree: { label: "Process Order", children: [{ label: "Validate Customer", children: [{ label: "Check Login" }, { label: "Validate Address" }] }, { label: "Validate Cart", children: [{ label: "Check Item Availability" }, { label: "Check Quantity" }] }, { label: "Calculate Bill", children: [{ label: "Compute Subtotal" }, { label: "Apply Tax/Discount" }, { label: "Add Delivery Fee" }] }, { label: "Process Payment", children: [{ label: "Send Payment Request" }, { label: "Receive Payment Status" }] }, { label: "Create Order", children: [{ label: "Save Order" }, { label: "Save Order Items" }, { label: "Generate Order ID" }] }, { label: "Notify Stakeholders", children: [{ label: "Notify Customer" }, { label: "Notify Restaurant" }, { label: "Notify Delivery Partner" }] }] } },
              { type: "p", text: "A structure chart shows module hierarchy and control flow. The top module coordinates the order workflow while lower modules perform specific tasks. Good design keeps each module focused and reduces unnecessary dependence between modules." }
            ]
          },
          {
            q: "Explain Coupling and Cohesion with examples; rank coupling types from best to worst.",
            parts: [
              { type: "p", text: "Coupling measures how much one module depends on another module. Lower coupling is better because changes in one module are less likely to break another. Cohesion measures how strongly the responsibilities inside a module belong together. Higher cohesion is better because the module has one clear purpose." },
              { type: "ul", items: ["Low coupling example: calculateFine(daysLate, rate) receives only required data and returns the fine.", "High coupling example: IssueBook directly changes global variables used by ReturnBook and FineModule.", "High cohesion example: ValidateLogin only validates credentials.", "Low cohesion example: UtilityModule contains login, invoice printing, date conversion, and report generation together."] },
              { type: "table", headers: ["Coupling rank", "Meaning"], rows: [["1. Data coupling", "Best common procedural coupling; modules pass only required data."], ["2. Stamp coupling", "A whole record/structure is passed though only some fields are needed."], ["3. Control coupling", "One module passes a flag that controls another module's logic."], ["4. External coupling", "Modules depend on external file format, protocol, or device interface."], ["5. Common coupling", "Modules share global data."], ["6. Content coupling", "Worst; one module uses or modifies the internal code/data of another module."]] },
              { type: "callout", label: "Exam line", text: "Aim for low coupling and high cohesion. Functional cohesion is the best cohesion type because every part of the module contributes to one well-defined task." }
            ]
          },
          {
            q: "Draw a Structure Chart for Issue Book module in a Library Management System.",
            parts: [
              { type: "tree", title: "Structure chart: Issue Book", tree: { label: "Issue Book", children: [{ label: "Read Issue Request", children: [{ label: "Get Member ID" }, { label: "Get Book ID" }] }, { label: "Validate Member", children: [{ label: "Check Membership" }, { label: "Check Issue Limit" }, { label: "Check Fine Due" }] }, { label: "Validate Book", children: [{ label: "Check Book Exists" }, { label: "Check Availability" }] }, { label: "Create Issue Transaction", children: [{ label: "Set Issue Date" }, { label: "Set Due Date" }, { label: "Save Transaction" }] }, { label: "Update Book Status", children: [{ label: "Mark as Issued" }, { label: "Update Copy Count" }] }, { label: "Print/Send Receipt" }] } },
              { type: "p", text: "The Issue Book module should not perform unrelated duties such as catalog maintenance. It should coordinate validation, transaction creation, status update, and receipt generation." }
            ]
          },
          {
            q: "Differentiate Top-down design from Bottom-up design with a suitable example.",
            parts: [
              {
                type: "table",
                headers: ["Basis", "Top-down design", "Bottom-up design"],
                rows: [
                  ["Approach", "Start with the complete system and decompose it into smaller modules.", "Start with small reusable components and combine them into larger subsystems."],
                  ["Focus", "Control hierarchy and main workflow.", "Reusable utilities, services, and low-level modules."],
                  ["Testing support", "Uses stubs for lower modules not yet built.", "Uses drivers to test lower modules before top modules exist."],
                  ["Advantage", "Clear architecture and early understanding of the complete system.", "Promotes reuse and early testing of core services."],
                  ["Risk", "Low-level constraints may be discovered late.", "Overall system structure may become unclear if not planned."]
                ]
              },
              { type: "p", text: "Example: In a Library Management System, top-down design starts from Manage Library, then breaks into Manage Books, Manage Members, Issue Book, Return Book, and Reports. Bottom-up design may first build reusable modules such as DateUtility, FineCalculator, BookRepository, and MemberRepository, then combine them into Issue Book and Return Book workflows." }
            ]
          }
        ]
      },
      {
        id: "estimation",
        shortTitle: "Metrics",
        page: "estimation-metrics.html",
        title: "Software Estimation & Metrics",
        subtitle: "Person-month estimation, Basic COCOMO calculations, Function Points, and average staffing formulas.",
        accent: "#b08900",
        tags: ["COCOMO", "Effort", "Cost", "Function Point", "Staffing"],
        questions: [
          {
            q: "Estimate effort and cost for a Library Management System using PM-based estimation, state your own assumptions.",
            parts: [
              { type: "callout", label: "Assumptions", text: "Library Management System size is 20 KLOC. Team productivity is 2 KLOC per person-month. Average loaded cost per person-month is Rs. 80,000. Add 15 percent management and testing overhead." },
              { type: "formula", text: "Base effort = Size / Productivity = 20 KLOC / 2 KLOC per PM = 10 PM" },
              { type: "formula", text: "Adjusted effort = 10 PM + 15% overhead = 11.5 PM" },
              { type: "formula", text: "Estimated cost = 11.5 PM x Rs. 80,000 = Rs. 9,20,000" },
              { type: "p", text: "If a team of 3 people works on the project, approximate duration is 11.5 / 3 = 3.8 months. The estimate should be revised after detailed requirements because reports, barcode integration, online access, and migration can increase effort." }
            ]
          },
          {
            q: "Apply Basic COCOMO to estimate effort and development time for a 30 KLOC Organic-mode project.",
            parts: [
              { type: "p", text: "Basic COCOMO uses Effort E = a(KLOC)^b person-months and Development Time T = c(E)^d months. For Organic mode, a = 2.4, b = 1.05, c = 2.5, d = 0.38." },
              { type: "formula", text: "E = 2.4 x (30)^1.05 = 85.3 person-months" },
              { type: "formula", text: "T = 2.5 x (85.3)^0.38 = 13.5 months" },
              { type: "formula", text: "Average staffing = 85.3 / 13.5 = 6.3 people" },
              { type: "p", text: "Organic mode fits relatively small, familiar, and less complex projects handled by experienced teams in a stable environment." }
            ]
          },
          {
            q: "Apply Basic COCOMO to estimate effort and development time for a 50 KLOC Semi-detached project.",
            parts: [
              { type: "p", text: "For Semi-detached mode in Basic COCOMO, a = 3.0, b = 1.12, c = 2.5, d = 0.35. This mode fits medium-complexity projects with mixed team experience." },
              { type: "formula", text: "E = 3.0 x (50)^1.12 = 239.9 person-months" },
              { type: "formula", text: "T = 2.5 x (239.9)^0.35 = 17.0 months" },
              { type: "formula", text: "Average staffing = 239.9 / 17.0 = 14.1 people" },
              { type: "p", text: "The result is only a first approximation. Intermediate or detailed COCOMO would adjust it using cost drivers such as reliability, database size, complexity, tools, schedule pressure, and team capability." }
            ]
          },
          {
            q: "What is Function Point Analysis? Why is it used over LOC-based estimation?",
            parts: [
              { type: "p", text: "Function Point Analysis estimates software size from user-visible functionality rather than source-code length. It counts external inputs, external outputs, external inquiries, internal logical files, and external interface files, then adjusts for complexity and general system characteristics." },
              { type: "ul", items: ["It can be applied before coding starts because it depends on requirements, not final code.", "It is independent of programming language, coding style, and developer verbosity.", "It supports productivity comparison across technologies.", "It is more useful for business applications where functionality matters more than physical lines of code."] },
              { type: "p", text: "LOC-based estimation can be misleading because the same feature may need different line counts in C, Java, Python, or a low-code platform. Function Points focus on what the software does for users." }
            ]
          },
          {
            q: "Calculate average staffing required given Effort and Development Time from COCOMO.",
            parts: [
              { type: "formula", text: "Average staffing = Effort / Development Time" },
              { type: "p", text: "Effort is measured in person-months and development time is measured in months. The result gives the average number of people required across the project, not the exact team size in every phase." },
              { type: "ul", items: ["For 85.3 PM and 13.5 months: staffing = 85.3 / 13.5 = 6.3, so about 6 to 7 people.", "For 239.9 PM and 17.0 months: staffing = 239.9 / 17.0 = 14.1, so about 14 people.", "Actual staffing usually starts small during requirements, increases during coding/testing, and reduces during deployment."] }
            ]
          }
        ]
      },
      {
        id: "cbank",
        shortTitle: "C Bank",
        page: "c-programming-bank.html",
        title: "C Programming Bank",
        subtitle: "Complete C programs with clean input handling, clear logic, and stylish copy-ready code boards.",
        accent: "#0f766e",
        tags: ["Arrays", "Strings", "Structures", "Files", "Linked List", "Stack"],
        questions: [
          {
            q: "Write a C program to generate the Fibonacci series up to N terms.",
            parts: [
              { type: "p", text: "The Fibonacci series starts with 0 and 1. Every next term is the sum of the previous two terms." },
              { type: "code", title: "Fibonacci series", lang: "c", content: raw`#include <stdio.h>

int main(void) {
    int n;
    long long first = 0, second = 1, next;

    printf("Enter number of terms: ");
    scanf("%d", &n);

    if (n <= 0) {
        printf("Number of terms must be positive.\n");
        return 0;
    }

    printf("Fibonacci series: ");
    for (int i = 1; i <= n; i++) {
        if (i == 1) {
            next = first;
        } else if (i == 2) {
            next = second;
        } else {
            next = first + second;
            first = second;
            second = next;
        }
        printf("%lld ", next);
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to check whether a string is a palindrome without using a library reverse function.",
            parts: [
              { type: "p", text: "A string is a palindrome when it reads the same from left to right and right to left. The program compares characters from both ends." },
              { type: "code", title: "Palindrome string", lang: "c", content: raw`#include <stdio.h>

int main(void) {
    char text[100];
    int left = 0, right = 0, isPalindrome = 1;

    printf("Enter a string: ");
    fgets(text, sizeof(text), stdin);

    while (text[right] != '\0' && text[right] != '\n') {
        right++;
    }
    right--;

    while (left < right) {
        if (text[left] != text[right]) {
            isPalindrome = 0;
            break;
        }
        left++;
        right--;
    }

    if (isPalindrome) {
        printf("Palindrome\n");
    } else {
        printf("Not palindrome\n");
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to sort an array of integers using Bubble Sort.",
            parts: [
              { type: "p", text: "Bubble Sort repeatedly compares adjacent elements and swaps them if they are in the wrong order. After each pass, the largest remaining element moves to its final position." },
              { type: "code", title: "Bubble sort", lang: "c", content: raw`#include <stdio.h>

int main(void) {
    int n, a[100];

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter elements: ");
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (a[j] > a[j + 1]) {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
            }
        }
    }

    printf("Sorted array: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", a[i]);
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to perform Binary Search on a sorted array.",
            parts: [
              { type: "p", text: "Binary Search works only on a sorted array. It compares the key with the middle element and discards half of the search space each time." },
              { type: "code", title: "Binary search", lang: "c", content: raw`#include <stdio.h>

int main(void) {
    int n, a[100], key;
    int low, high, mid, found = 0;

    printf("Enter number of elements: ");
    scanf("%d", &n);

    printf("Enter sorted elements: ");
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    printf("Enter element to search: ");
    scanf("%d", &key);

    low = 0;
    high = n - 1;

    while (low <= high) {
        mid = low + (high - low) / 2;

        if (a[mid] == key) {
            printf("Element found at position %d\n", mid + 1);
            found = 1;
            break;
        } else if (key < a[mid]) {
            high = mid - 1;
        } else {
            low = mid + 1;
        }
    }

    if (!found) {
        printf("Element not found\n");
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to store and display student records using structures.",
            parts: [
              { type: "code", title: "Student records with structure", lang: "c", content: raw`#include <stdio.h>

struct Student {
    int rollNo;
    char name[50];
    float marks;
};

int main(void) {
    struct Student students[50];
    int n;

    printf("Enter number of students: ");
    scanf("%d", &n);

    for (int i = 0; i < n; i++) {
        printf("\nStudent %d\n", i + 1);
        printf("Roll number: ");
        scanf("%d", &students[i].rollNo);
        printf("Name: ");
        scanf(" %49[^\n]", students[i].name);
        printf("Marks: ");
        scanf("%f", &students[i].marks);
    }

    printf("\nStudent Records\n");
    for (int i = 0; i < n; i++) {
        printf("Roll: %d, Name: %s, Marks: %.2f\n",
               students[i].rollNo,
               students[i].name,
               students[i].marks);
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to multiply two matrices.",
            parts: [
              { type: "p", text: "Matrix multiplication is possible only when columns of the first matrix equal rows of the second matrix." },
              { type: "code", title: "Matrix multiplication", lang: "c", content: raw`#include <stdio.h>

int main(void) {
    int a[10][10], b[10][10], product[10][10];
    int r1, c1, r2, c2;

    printf("Enter rows and columns of first matrix: ");
    scanf("%d %d", &r1, &c1);
    printf("Enter rows and columns of second matrix: ");
    scanf("%d %d", &r2, &c2);

    if (c1 != r2) {
        printf("Multiplication not possible.\n");
        return 0;
    }

    printf("Enter first matrix:\n");
    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c1; j++) {
            scanf("%d", &a[i][j]);
        }
    }

    printf("Enter second matrix:\n");
    for (int i = 0; i < r2; i++) {
        for (int j = 0; j < c2; j++) {
            scanf("%d", &b[i][j]);
        }
    }

    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c2; j++) {
            product[i][j] = 0;
            for (int k = 0; k < c1; k++) {
                product[i][j] += a[i][k] * b[k][j];
            }
        }
    }

    printf("Product matrix:\n");
    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c2; j++) {
            printf("%d ", product[i][j]);
        }
        printf("\n");
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to compute factorial using recursion.",
            parts: [
              { type: "code", title: "Recursive factorial", lang: "c", content: raw`#include <stdio.h>

long long factorial(int n) {
    if (n == 0 || n == 1) {
        return 1;
    }
    return n * factorial(n - 1);
}

int main(void) {
    int n;

    printf("Enter a non-negative integer: ");
    scanf("%d", &n);

    if (n < 0) {
        printf("Factorial is not defined for negative numbers.\n");
    } else {
        printf("Factorial of %d = %lld\n", n, factorial(n));
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to implement a singly linked list with insert and display operations.",
            parts: [
              { type: "code", title: "Singly linked list", lang: "c", content: raw`#include <stdio.h>
#include <stdlib.h>

struct Node {
    int data;
    struct Node *next;
};

struct Node *head = NULL;

void insertEnd(int value) {
    struct Node *newNode = malloc(sizeof(struct Node));
    if (newNode == NULL) {
        printf("Memory allocation failed.\n");
        return;
    }

    newNode->data = value;
    newNode->next = NULL;

    if (head == NULL) {
        head = newNode;
        return;
    }

    struct Node *temp = head;
    while (temp->next != NULL) {
        temp = temp->next;
    }
    temp->next = newNode;
}

void display(void) {
    struct Node *temp = head;
    if (temp == NULL) {
        printf("List is empty.\n");
        return;
    }

    printf("Linked list: ");
    while (temp != NULL) {
        printf("%d -> ", temp->data);
        temp = temp->next;
    }
    printf("NULL\n");
}

int main(void) {
    int choice, value;

    do {
        printf("\n1. Insert\n2. Display\n3. Exit\nEnter choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                printf("Enter value: ");
                scanf("%d", &value);
                insertEnd(value);
                break;
            case 2:
                display();
                break;
            case 3:
                printf("Exiting...\n");
                break;
            default:
                printf("Invalid choice.\n");
        }
    } while (choice != 3);

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to add two matrices with dimension validation.",
            parts: [
              { type: "code", title: "Matrix addition with validation", lang: "c", content: raw`#include <stdio.h>

int main(void) {
    int a[10][10], b[10][10], sum[10][10];
    int r1, c1, r2, c2;

    printf("Enter rows and columns of first matrix: ");
    scanf("%d %d", &r1, &c1);
    printf("Enter rows and columns of second matrix: ");
    scanf("%d %d", &r2, &c2);

    if (r1 != r2 || c1 != c2) {
        printf("Addition not possible. Dimensions must be same.\n");
        return 0;
    }

    printf("Enter first matrix:\n");
    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c1; j++) {
            scanf("%d", &a[i][j]);
        }
    }

    printf("Enter second matrix:\n");
    for (int i = 0; i < r2; i++) {
        for (int j = 0; j < c2; j++) {
            scanf("%d", &b[i][j]);
        }
    }

    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c1; j++) {
            sum[i][j] = a[i][j] + b[i][j];
        }
    }

    printf("Sum matrix:\n");
    for (int i = 0; i < r1; i++) {
        for (int j = 0; j < c1; j++) {
            printf("%d ", sum[i][j]);
        }
        printf("\n");
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to print all prime numbers in a given range.",
            parts: [
              { type: "code", title: "Prime numbers in range", lang: "c", content: raw`#include <stdio.h>

int isPrime(int n) {
    if (n <= 1) {
        return 0;
    }

    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            return 0;
        }
    }
    return 1;
}

int main(void) {
    int start, end;

    printf("Enter start and end of range: ");
    scanf("%d %d", &start, &end);

    if (start > end) {
        int temp = start;
        start = end;
        end = temp;
    }

    printf("Prime numbers: ");
    for (int n = start; n <= end; n++) {
        if (isPrime(n)) {
            printf("%d ", n);
        }
    }

    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to write and read student records using file handling.",
            parts: [
              { type: "code", title: "Student records with file handling", lang: "c", content: raw`#include <stdio.h>

struct Student {
    int rollNo;
    char name[50];
    float marks;
};

int main(void) {
    FILE *fp;
    struct Student s;
    int n;

    fp = fopen("students.dat", "wb");
    if (fp == NULL) {
        printf("Unable to open file for writing.\n");
        return 1;
    }

    printf("Enter number of students: ");
    scanf("%d", &n);

    for (int i = 0; i < n; i++) {
        printf("\nStudent %d\n", i + 1);
        printf("Roll number: ");
        scanf("%d", &s.rollNo);
        printf("Name: ");
        scanf(" %49[^\n]", s.name);
        printf("Marks: ");
        scanf("%f", &s.marks);
        fwrite(&s, sizeof(s), 1, fp);
    }
    fclose(fp);

    fp = fopen("students.dat", "rb");
    if (fp == NULL) {
        printf("Unable to open file for reading.\n");
        return 1;
    }

    printf("\nRecords from file\n");
    while (fread(&s, sizeof(s), 1, fp) == 1) {
        printf("Roll: %d, Name: %s, Marks: %.2f\n",
               s.rollNo, s.name, s.marks);
    }

    fclose(fp);
    return 0;
}` }
            ]
          },
          {
            q: "Write a C program to implement a Stack using an array with Push and Pop operations.",
            parts: [
              { type: "code", title: "Array stack", lang: "c", content: raw`#include <stdio.h>
#define MAX 5

int stack[MAX];
int top = -1;

void push(int value) {
    if (top == MAX - 1) {
        printf("Stack overflow.\n");
        return;
    }
    stack[++top] = value;
    printf("%d pushed.\n", value);
}

void pop(void) {
    if (top == -1) {
        printf("Stack underflow.\n");
        return;
    }
    printf("%d popped.\n", stack[top--]);
}

void display(void) {
    if (top == -1) {
        printf("Stack is empty.\n");
        return;
    }

    printf("Stack: ");
    for (int i = top; i >= 0; i--) {
        printf("%d ", stack[i]);
    }
    printf("\n");
}

int main(void) {
    int choice, value;

    do {
        printf("\n1. Push\n2. Pop\n3. Display\n4. Exit\nEnter choice: ");
        scanf("%d", &choice);

        switch (choice) {
            case 1:
                printf("Enter value: ");
                scanf("%d", &value);
                push(value);
                break;
            case 2:
                pop();
                break;
            case 3:
                display();
                break;
            case 4:
                printf("Exiting...\n");
                break;
            default:
                printf("Invalid choice.\n");
        }
    } while (choice != 4);

    return 0;
}` }
            ]
          }
        ]
      },
      {
        id: "quality",
        shortTitle: "Quality",
        page: "quality-reliability.html",
        title: "Quality vs Reliability Trap",
        subtitle: "Clear examples showing why correct, reliable, maintainable, and high-quality are related but different ideas.",
        accent: "#fb7185",
        tags: ["Correctness", "Reliability", "Maintainability", "McCall"],
        questions: [
          {
            q: "Identify why result = a / b; with no check for b == 0 is correct but not reliable. Justify.",
            parts: [
              { type: "p", text: "The statement result = a / b; is correct for the valid input domain where b is non-zero. It implements division exactly as required for normal values." },
              { type: "p", text: "It is not reliable because it does not handle an expected failure condition. If b is zero, integer division by zero causes undefined behavior or a runtime crash. A reliable program should continue to behave safely under invalid, boundary, or unexpected inputs." },
              { type: "code", title: "Reliable version", lang: "c", content: raw`if (b == 0) {
    printf("Error: division by zero is not allowed.\n");
} else {
    result = a / b;
    printf("Result = %d\n", result);
}` },
              { type: "callout", label: "Conclusion", text: "Correctness means the code gives the right result for specified valid input. Reliability means the code keeps working safely and predictably over time and across possible input conditions." }
            ]
          },
          {
            q: "Identify why a working program with unused variables, poor naming, and no indentation is correct but poor quality. Justify.",
            parts: [
              { type: "p", text: "A program can be correct if it produces the expected output for the required inputs. However, software quality also includes maintainability, readability, testability, efficiency, portability, and usability." },
              { type: "ul", items: ["Unused variables confuse readers and may hide incomplete logic.", "Poor names make it difficult to understand purpose.", "No indentation makes control structures hard to trace.", "Such code is harder to debug, review, test, and extend."] },
              { type: "p", text: "Therefore the program may satisfy functional correctness today, but it has poor internal quality and creates technical debt for future maintenance." }
            ]
          },
          {
            q: "Give an example of code that is correct and reliable but not maintainable. Explain your fix.",
            parts: [
              { type: "p", text: "The code below works and handles invalid marks, so it can be correct and reliable. But the repeated conditions and magic numbers make it hard to maintain if grading rules change." },
              { type: "code", title: "Correct but not maintainable", lang: "c", content: raw`if (marks >= 90 && marks <= 100) {
    grade = 'A';
} else if (marks >= 80 && marks < 90) {
    grade = 'B';
} else if (marks >= 70 && marks < 80) {
    grade = 'C';
} else if (marks >= 60 && marks < 70) {
    grade = 'D';
} else if (marks >= 0 && marks < 60) {
    grade = 'F';
} else {
    printf("Invalid marks.\n");
}` },
              { type: "code", title: "More maintainable version", lang: "c", content: raw`char gradeForMarks(int marks) {
    if (marks < 0 || marks > 100) {
        return 'X';
    }
    if (marks >= 90) return 'A';
    if (marks >= 80) return 'B';
    if (marks >= 70) return 'C';
    if (marks >= 60) return 'D';
    return 'F';
}` },
              { type: "p", text: "The fix extracts a function, removes repeated upper-bound checks, and gives the rule a meaningful name. If grading changes, there is one place to update." }
            ]
          },
          {
            q: "List and explain McCall's Quality Factors relevant to software evaluation.",
            parts: [
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">McCall's quality factors</div><div class=\"factor-grid\"><div class=\"factor-card\"><strong>Product operation</strong>Correctness, reliability, efficiency, integrity, usability.</div><div class=\"factor-card\"><strong>Product revision</strong>Maintainability, flexibility, testability.</div><div class=\"factor-card\"><strong>Product transition</strong>Portability, reusability, interoperability.</div></div></section>" },
              { type: "ul", items: ["Correctness: degree to which software satisfies requirements.", "Reliability: probability of failure-free operation for a specified time and environment.", "Efficiency: effective use of CPU, memory, storage, and network resources.", "Integrity: protection from unauthorized access or modification.", "Usability: ease of learning and using the system.", "Maintainability: ease of finding and fixing faults.", "Flexibility: ease of modifying the system for new needs.", "Testability: ease of verifying the software.", "Portability: ease of moving to another platform.", "Reusability: ability to reuse components in other systems.", "Interoperability: ability to work with other systems."] }
            ]
          }
        ]
      },
      {
        id: "testing",
        shortTitle: "Testing",
        page: "software-testing.html",
        title: "Software Testing & Test Case Design",
        subtitle: "Boundary value analysis, equivalence partitioning, testing levels, path coverage, and practical test cases.",
        accent: "#0891b2",
        tags: ["BVA", "EP", "White Box", "Black Box", "Path Coverage"],
        questions: [
          {
            q: "Design test cases for Matrix Addition using Boundary Value Analysis.",
            parts: [
              { type: "callout", label: "Assumption", text: "Rows and columns for each matrix are allowed from 1 to 10. Matrix addition is valid only when both matrices have the same dimensions." },
              { type: "table", headers: ["Test case", "Input dimensions", "Expected result"], rows: [["Minimum valid", "A: 1x1, B: 1x1", "Accept and add one element."], ["Maximum valid", "A: 10x10, B: 10x10", "Accept and add all 100 elements."], ["Below lower boundary", "A: 0x5, B: 0x5", "Reject invalid dimension."], ["Above upper boundary", "A: 11x5, B: 11x5", "Reject invalid dimension."], ["Mismatch rows", "A: 2x3, B: 3x3", "Reject because dimensions differ."], ["Mismatch columns", "A: 3x2, B: 3x3", "Reject because dimensions differ."], ["Element boundary low", "Use smallest allowed element value if range is defined", "Sum should be correct without underflow for chosen data type."], ["Element boundary high", "Use largest allowed element value if range is defined", "Sum should be correct or overflow should be handled."]] },
              { type: "p", text: "Boundary Value Analysis focuses on values at, just below, and just above boundaries because defects often occur at the edges of valid input ranges." }
            ]
          },
          {
            q: "Design test cases for Binary Search using Equivalence Partitioning.",
            parts: [
              { type: "table", headers: ["Class", "Test input", "Expected result"], rows: [["Valid: key present", "Sorted array [2, 4, 6, 8], key 6", "Found at correct index."], ["Valid: key absent", "Sorted array [2, 4, 6, 8], key 5", "Not found."], ["Valid boundary: first element", "Sorted array [2, 4, 6, 8], key 2", "Found at first index."], ["Valid boundary: last element", "Sorted array [2, 4, 6, 8], key 8", "Found at last index."], ["Valid: empty array", "[], key 10", "Not found without crash."], ["Valid: one element present", "[7], key 7", "Found."], ["Valid: one element absent", "[7], key 3", "Not found."], ["Invalid class", "Unsorted array [8, 2, 6, 4], key 6", "Reject input or document that result is undefined unless sorted."]] },
              { type: "p", text: "Equivalence Partitioning divides input into classes that should behave similarly. Testing one or two representatives from each class gives strong coverage without testing every possible value." }
            ]
          },
          {
            q: "Differentiate White Box, Black Box, and Grey Box Testing.",
            parts: [
              { type: "table", headers: ["Testing type", "Tester knows code?", "Focus", "Examples"], rows: [["White Box", "Yes", "Internal logic, branches, loops, paths, statements", "Unit test each branch of a function."], ["Black Box", "No", "Inputs, outputs, requirements, user behavior", "Test login with valid and invalid credentials."], ["Grey Box", "Partial", "External behavior guided by some design/database/API knowledge", "Test a web form while knowing database constraints and API flow."]] },
              { type: "p", text: "White box is structure-based, black box is specification-based, and grey box combines both perspectives." }
            ]
          },
          {
            q: "Differentiate Alpha, Beta, Unit, Integration, and System Testing.",
            parts: [
              { type: "table", headers: ["Testing type", "Meaning", "Performed by"], rows: [["Unit testing", "Tests individual functions, classes, or modules.", "Developers or testers."], ["Integration testing", "Tests interaction between combined modules.", "Developers/testers."], ["System testing", "Tests the complete integrated system against requirements.", "Testing team."], ["Alpha testing", "Internal acceptance-like testing at developer site before public release.", "Internal users/testers."], ["Beta testing", "Real users test the near-final product in real environment.", "Selected external users."]] }
            ]
          },
          {
            q: "What is Path Coverage in White Box Testing? Illustrate with a flow graph for an if-else block.",
            parts: [
              { type: "p", text: "Path coverage is a white box testing criterion that requires executing all possible independent paths through a program's control flow. It is stronger than statement coverage and branch coverage, but complete path coverage may be impossible for loops with many iterations." },
              { type: "html", html: "<section class=\"diagram\"><div class=\"diagram-title\">Flow graph for if-else</div><div class=\"dfd-grid\"><div class=\"dfd-node\"><strong>1. Start</strong>Read input.</div><div class=\"dfd-node\"><strong>2. Condition</strong>if marks >= 40?</div><div class=\"dfd-node\"><strong>3. True path</strong>Print Pass.</div><div class=\"dfd-node\"><strong>4. False path</strong>Print Fail.</div><div class=\"dfd-node\"><strong>5. End</strong>Both paths join.</div></div></section>" },
              { type: "ul", items: ["Path 1: Start -> Condition true -> Pass -> End.", "Path 2: Start -> Condition false -> Fail -> End.", "Test cases: marks = 50 covers true path; marks = 30 covers false path."] }
            ]
          },
          {
            q: "Design test cases for a Bubble Sort program covering normal, boundary, and edge cases.",
            parts: [
              { type: "table", headers: ["Category", "Input", "Expected output"], rows: [["Normal", "[5, 2, 9, 1]", "[1, 2, 5, 9]"], ["Already sorted", "[1, 2, 3, 4]", "[1, 2, 3, 4]"], ["Reverse sorted", "[4, 3, 2, 1]", "[1, 2, 3, 4]"], ["Duplicates", "[3, 1, 3, 2]", "[1, 2, 3, 3]"], ["Single element", "[7]", "[7]"], ["Empty array", "[]", "[] or reject gracefully, depending on specification."], ["Negative values", "[-2, 5, 0, -9]", "[-9, -2, 0, 5]"], ["All equal", "[4, 4, 4]", "[4, 4, 4]"], ["Maximum size", "Array of allowed max length", "Sorted result within time and memory limits."]] },
              { type: "p", text: "These cases cover ordinary behavior, boundaries of array size, repeated values, negative numbers, and worst-case order." }
            ]
          }
        ]
      },
      {
        id: "viva",
        shortTitle: "Viva",
        page: "viva-voce.html",
        title: "Viva-Voce Rapid Fire",
        subtitle: "Short oral-exam answers for SDLC, requirements, design, metrics, testing, C, web basics, and databases.",
        accent: "#7c3aed",
        tags: ["Rapid Fire", "Definitions", "Oral Exam", "Revision"],
        questions: [
          { q: "What is SDLC?", parts: [{ type: "p", text: "SDLC stands for Software Development Life Cycle. It is a systematic process for planning, analyzing, designing, coding, testing, deploying, and maintaining software." }] },
          { q: "Differentiate Waterfall and Spiral models.", parts: [{ type: "p", text: "Waterfall is sequential and works best with stable requirements. Spiral is iterative and risk-driven, so it is better for large projects where risks and requirements must be evaluated repeatedly." }] },
          { q: "Why does the Spiral model suit large, risky projects?", parts: [{ type: "p", text: "It identifies and reduces risks in every iteration through analysis, prototyping, customer evaluation, and planning before the project moves deeper into development." }] },
          { q: "What is a Prototype model used for?", parts: [{ type: "p", text: "It is used to clarify unclear requirements by building a quick working model that users can review before the final system is developed." }] },
          { q: "What is the V-Model?", parts: [{ type: "p", text: "The V-Model maps each development phase to a corresponding testing phase. Requirements map to acceptance testing, design maps to system/integration testing, and module design maps to unit testing." }] },
          { q: "What is SRS?", parts: [{ type: "p", text: "SRS stands for Software Requirements Specification. It documents functional requirements, non-functional requirements, constraints, assumptions, interfaces, and acceptance criteria." }] },
          { q: "Differentiate functional and non-functional requirements.", parts: [{ type: "p", text: "Functional requirements describe what the system must do, such as login or issue book. Non-functional requirements describe how well it must do it, such as performance, security, reliability, and usability." }] },
          { q: "Why write a Statement of Assumptions in design answers?", parts: [{ type: "p", text: "Assumptions define the boundary of the answer. They prevent ambiguity and make the design easier to justify, verify, and grade." }] },
          { q: "What is a feasibility study?", parts: [{ type: "p", text: "A feasibility study checks whether a proposed system is practical in terms of technical, economic, operational, legal, and schedule constraints." }] },
          { q: "What is a Context Diagram?", parts: [{ type: "p", text: "A Context Diagram is a Level 0 DFD that shows the entire system as one process and displays its data flow with external entities." }] },
          { q: "Name the four DFD symbols.", parts: [{ type: "p", text: "The four common DFD symbols are external entity, process, data store, and data flow." }] },
          { q: "Differentiate DFD from a Flowchart.", parts: [{ type: "p", text: "A DFD shows movement of data between processes, entities, and stores. A flowchart shows control flow, sequence, decisions, and algorithmic steps." }] },
          { q: "What is an ER Diagram?", parts: [{ type: "p", text: "An ER Diagram is a data model that shows entities, attributes, relationships, and cardinalities in a database system." }] },
          { q: "Name the types of cardinality in ER modelling.", parts: [{ type: "p", text: "Common cardinalities are one-to-one, one-to-many, many-to-one, and many-to-many. Minimum cardinality may be optional or mandatory." }] },
          { q: "What is a weak entity?", parts: [{ type: "p", text: "A weak entity cannot be uniquely identified by its own attributes alone. It depends on an owner entity and usually has a partial key." }] },
          { q: "Differentiate Coupling and Cohesion.", parts: [{ type: "p", text: "Coupling is the degree of dependency between modules; lower is better. Cohesion is the degree to which a module's internal tasks belong together; higher is better." }] },
          { q: "Which type of coupling is considered best?", parts: [{ type: "p", text: "Data coupling is considered the best common procedural coupling because modules exchange only the data they need." }] },
          { q: "Which type of cohesion is considered best?", parts: [{ type: "p", text: "Functional cohesion is best because all elements of the module contribute to one clear, well-defined function." }] },
          { q: "What is a Structure Chart?", parts: [{ type: "p", text: "A Structure Chart is a hierarchical diagram that shows modules, their relationships, and the control/data flow between them." }] },
          { q: "Differentiate Top-down and Bottom-up design.", parts: [{ type: "p", text: "Top-down design starts from the complete system and decomposes it into modules. Bottom-up design starts from low-level reusable components and integrates them into larger subsystems." }] },
          { q: "What is COCOMO?", parts: [{ type: "p", text: "COCOMO stands for Constructive Cost Model. It estimates software effort, schedule, and staffing based on project size and mode." }] },
          { q: "Name the three COCOMO modes.", parts: [{ type: "p", text: "The three Basic COCOMO modes are Organic, Semi-detached, and Embedded." }] },
          { q: "What is a Function Point?", parts: [{ type: "p", text: "A Function Point is a unit of software size based on user-visible functionality such as inputs, outputs, inquiries, internal files, and external interface files." }] },
          { q: "What is a Person-Month?", parts: [{ type: "p", text: "A Person-Month is the amount of work one person can perform in one month. For example, 5 people working for 2 months equals about 10 person-months." }] },
          { q: "Define software reliability.", parts: [{ type: "p", text: "Software reliability is the probability that software will operate without failure for a specified time in a specified environment." }] },
          { q: "Can correct code be unreliable? Explain.", parts: [{ type: "p", text: "Yes. Code may produce correct output for normal valid inputs but fail under boundary, invalid, repeated, or unexpected conditions, such as division by zero." }] },
          { q: "Define software quality.", parts: [{ type: "p", text: "Software quality is the degree to which software satisfies stated and implied needs, including correctness, reliability, usability, maintainability, efficiency, and security." }] },
          { q: "Name two McCall quality factors.", parts: [{ type: "p", text: "Two McCall quality factors are reliability and maintainability. Other examples include correctness, efficiency, usability, testability, portability, reusability, and interoperability." }] },
          { q: "What is technical debt?", parts: [{ type: "p", text: "Technical debt is the future cost created by quick or poor technical decisions, such as duplicated code, weak design, missing tests, or unclear naming." }] },
          { q: "Differentiate White Box and Black Box testing.", parts: [{ type: "p", text: "White Box testing uses knowledge of internal code and logic. Black Box testing checks input and output behavior without looking at internal implementation." }] },
          { q: "Differentiate Alpha and Beta testing.", parts: [{ type: "p", text: "Alpha testing is done internally before release, usually at the developer's site. Beta testing is done by selected real users in real operating environments." }] },
          { q: "What is regression testing?", parts: [{ type: "p", text: "Regression testing re-runs tests after changes to ensure existing functionality has not been broken." }] },
          { q: "What is a test case?", parts: [{ type: "p", text: "A test case is a documented set of inputs, preconditions, steps, expected results, and actual results used to verify a feature or requirement." }] },
          { q: "What is Boundary Value Analysis?", parts: [{ type: "p", text: "Boundary Value Analysis is a black box test design technique that tests values at, just below, and just above input boundaries." }] },
          { q: "What is Equivalence Partitioning?", parts: [{ type: "p", text: "Equivalence Partitioning divides input data into valid and invalid classes that should behave similarly, then tests representatives from each class." }] },
          { q: "Differentiate an array and a matrix in C.", parts: [{ type: "p", text: "An array is a collection of elements of the same type stored contiguously. A matrix is usually represented as a two-dimensional array with rows and columns." }] },
          { q: "What does malloc() do in C?", parts: [{ type: "p", text: "malloc() dynamically allocates a block of memory from the heap and returns a void pointer to the first byte. It returns NULL if allocation fails." }] },
          { q: "Differentiate call by value and call by reference.", parts: [{ type: "p", text: "In call by value, a copy of the argument is passed and changes do not affect the original variable. In call by reference, the address is passed, so the function can modify the original variable." }] },
          { q: "What is recursion? Give an example use case.", parts: [{ type: "p", text: "Recursion is a technique where a function calls itself with a smaller problem until a base condition is reached. Factorial, Fibonacci, tree traversal, and quicksort are common examples." }] },
          { q: "Differentiate Stack and Queue.", parts: [{ type: "p", text: "A stack follows LIFO, meaning last in first out. A queue follows FIFO, meaning first in first out." }] },
          { q: "What is a structure in C?", parts: [{ type: "p", text: "A structure is a user-defined data type in C that groups variables of different types under one name, such as roll number, name, and marks for a student." }] },
          { q: "Differentiate HTML and CSS.", parts: [{ type: "p", text: "HTML defines the structure and content of a web page. CSS controls the presentation, layout, colors, spacing, and visual style." }] },
          { q: "What is normalization in databases?", parts: [{ type: "p", text: "Normalization is the process of organizing database tables to reduce redundancy and update anomalies by dividing data into related tables with proper keys." }] }
        ]
      }
    ]
  };

  function replaceDiagram(sectionId, startsWith, partIndex, html) {
    const section = window.ANSWER_SITE.sections.find((item) => item.id === sectionId);
    const question = section && section.questions.find((item) => item.q.startsWith(startsWith));
    if (question && question.parts[partIndex]) {
      question.parts[partIndex] = { type: "html", html };
    }
  }

  replaceDiagram("sdlc", "Draw and explain the Spiral", 0, raw`
<section class="diagram">
  <div class="diagram-title">Spiral model: risk-driven cycle</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 900 430" role="img" aria-label="Spiral model diagram with four repeated risk-driven phases">
      <defs>
        <marker id="spiralArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" class="svg-arrow-head"></path>
        </marker>
      </defs>
      <rect x="22" y="22" width="856" height="386" rx="8" class="svg-boundary"></rect>
      <text x="450" y="54" text-anchor="middle" class="svg-caption">Each loop produces a more complete version of the product</text>

      <path d="M450 214 m-34 0
               a34 34 0 1 1 68 0
               a68 68 0 1 1 -136 0
               a102 102 0 1 1 204 0
               a136 136 0 1 1 -272 0"
            class="svg-arrow" marker-end="url(#spiralArrow)"></path>
      <circle cx="450" cy="214" r="8" class="svg-root"></circle>

      <rect x="88" y="82" width="230" height="92" rx="8" class="svg-card"></rect>
      <text x="203" y="115" text-anchor="middle" class="svg-card-label">1. Objectives</text>
      <text x="203" y="140" text-anchor="middle" class="svg-card-detail">goals, alternatives, constraints</text>

      <rect x="582" y="82" width="230" height="92" rx="8" class="svg-card"></rect>
      <text x="697" y="115" text-anchor="middle" class="svg-card-label">2. Risk analysis</text>
      <text x="697" y="140" text-anchor="middle" class="svg-card-detail">identify, evaluate, reduce risks</text>

      <rect x="582" y="262" width="230" height="92" rx="8" class="svg-card"></rect>
      <text x="697" y="295" text-anchor="middle" class="svg-card-label">3. Engineering</text>
      <text x="697" y="320" text-anchor="middle" class="svg-card-detail">prototype, design, code, test</text>

      <rect x="88" y="262" width="230" height="92" rx="8" class="svg-card"></rect>
      <text x="203" y="295" text-anchor="middle" class="svg-card-label">4. Customer evaluation</text>
      <text x="203" y="320" text-anchor="middle" class="svg-card-detail">review result and plan next loop</text>

      <path d="M318 128 C392 104 508 104 582 128" class="svg-arrow" marker-end="url(#spiralArrow)"></path>
      <path d="M697 174 C724 209 724 235 697 262" class="svg-arrow" marker-end="url(#spiralArrow)"></path>
      <path d="M582 308 C508 332 392 332 318 308" class="svg-arrow" marker-end="url(#spiralArrow)"></path>
      <path d="M203 262 C176 235 176 209 203 174" class="svg-arrow" marker-end="url(#spiralArrow)"></path>
    </svg>
  </div>
</section>`);

  replaceDiagram("sdlc", "Draw and explain the V-Model", 0, raw`
<section class="diagram">
  <div class="diagram-title">V-Model: verification mapped to validation</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 940 520" role="img" aria-label="V-Model diagram with matched development and testing phases">
      <defs>
        <marker id="vArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" class="svg-arrow-head"></path>
        </marker>
      </defs>
      <text x="190" y="34" text-anchor="middle" class="svg-caption">Verification side</text>
      <text x="750" y="34" text-anchor="middle" class="svg-caption">Validation side</text>
      <path d="M220 84 L470 432 L720 84" class="svg-line"></path>

      <rect x="48" y="58" width="250" height="58" rx="8" class="svg-box"></rect>
      <text x="173" y="82" text-anchor="middle" class="svg-label">Requirements analysis</text>
      <text x="173" y="101" text-anchor="middle" class="svg-small">SRS and acceptance criteria</text>

      <rect x="76" y="150" width="238" height="58" rx="8" class="svg-box"></rect>
      <text x="195" y="174" text-anchor="middle" class="svg-label">System design</text>
      <text x="195" y="193" text-anchor="middle" class="svg-small">complete system behavior</text>

      <rect x="117" y="242" width="226" height="58" rx="8" class="svg-box"></rect>
      <text x="230" y="266" text-anchor="middle" class="svg-label">Architecture design</text>
      <text x="230" y="285" text-anchor="middle" class="svg-small">components and interfaces</text>

      <rect x="164" y="334" width="210" height="58" rx="8" class="svg-box"></rect>
      <text x="269" y="358" text-anchor="middle" class="svg-label">Module design</text>
      <text x="269" y="377" text-anchor="middle" class="svg-small">unit-level logic</text>

      <rect x="370" y="430" width="200" height="62" rx="8" class="svg-root"></rect>
      <text x="470" y="455" text-anchor="middle" class="svg-label">Coding</text>
      <text x="470" y="475" text-anchor="middle" class="svg-small">implementation at bottom of V</text>

      <rect x="642" y="58" width="250" height="58" rx="8" class="svg-box"></rect>
      <text x="767" y="82" text-anchor="middle" class="svg-label">Acceptance testing</text>
      <text x="767" y="101" text-anchor="middle" class="svg-small">validates user requirements</text>

      <rect x="626" y="150" width="238" height="58" rx="8" class="svg-box"></rect>
      <text x="745" y="174" text-anchor="middle" class="svg-label">System testing</text>
      <text x="745" y="193" text-anchor="middle" class="svg-small">tests complete system</text>

      <rect x="597" y="242" width="226" height="58" rx="8" class="svg-box"></rect>
      <text x="710" y="266" text-anchor="middle" class="svg-label">Integration testing</text>
      <text x="710" y="285" text-anchor="middle" class="svg-small">tests module interaction</text>

      <rect x="566" y="334" width="210" height="58" rx="8" class="svg-box"></rect>
      <text x="671" y="358" text-anchor="middle" class="svg-label">Unit testing</text>
      <text x="671" y="377" text-anchor="middle" class="svg-small">tests each module</text>

      <path d="M298 87 L642 87" class="svg-arrow" marker-end="url(#vArrow)"></path>
      <path d="M314 179 L626 179" class="svg-arrow" marker-end="url(#vArrow)"></path>
      <path d="M343 271 L597 271" class="svg-arrow" marker-end="url(#vArrow)"></path>
      <path d="M374 363 L566 363" class="svg-arrow" marker-end="url(#vArrow)"></path>
    </svg>
  </div>
</section>`);

  replaceDiagram("requirements", "Draw DFD Level 0", 0, raw`
<section class="diagram">
  <div class="diagram-title">Online Food Ordering DFD Level 0: Context diagram</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 980 520" role="img" aria-label="Context DFD for online food ordering system">
      <defs>
        <marker id="food0Arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" class="svg-arrow-head"></path>
        </marker>
      </defs>
      <rect x="294" y="142" width="392" height="236" rx="8" class="svg-boundary"></rect>
      <text x="490" y="168" text-anchor="middle" class="svg-caption">System boundary</text>
      <ellipse cx="490" cy="260" rx="150" ry="74" class="svg-process"></ellipse>
      <text x="490" y="247" text-anchor="middle" class="svg-label">Online Food</text>
      <text x="490" y="265" text-anchor="middle" class="svg-label">Ordering System</text>
      <text x="490" y="287" text-anchor="middle" class="svg-small">orders, payments, delivery status</text>

      <rect x="48" y="96" width="170" height="62" rx="8" class="svg-entity"></rect>
      <text x="133" y="132" text-anchor="middle" class="svg-label">Customer</text>
      <rect x="760" y="96" width="170" height="62" rx="8" class="svg-entity"></rect>
      <text x="845" y="132" text-anchor="middle" class="svg-label">Restaurant</text>
      <rect x="48" y="360" width="170" height="62" rx="8" class="svg-entity"></rect>
      <text x="133" y="396" text-anchor="middle" class="svg-label">Payment Gateway</text>
      <rect x="760" y="360" width="170" height="62" rx="8" class="svg-entity"></rect>
      <text x="845" y="396" text-anchor="middle" class="svg-label">Delivery Partner</text>

      <path d="M218 127 C280 127 311 185 356 224" class="svg-arrow" marker-end="url(#food0Arrow)"></path>
      <text x="278" y="130" text-anchor="middle" class="svg-small">order request, payment details</text>
      <path d="M352 298 C308 336 278 391 218 391" class="svg-arrow" marker-end="url(#food0Arrow)"></path>
      <text x="276" y="378" text-anchor="middle" class="svg-small">payment request</text>
      <path d="M640 224 C690 180 720 127 760 127" class="svg-arrow" marker-end="url(#food0Arrow)"></path>
      <text x="713" y="154" text-anchor="middle" class="svg-small">order and menu status</text>
      <path d="M760 391 C700 391 671 336 628 298" class="svg-arrow" marker-end="url(#food0Arrow)"></path>
      <text x="710" y="378" text-anchor="middle" class="svg-small">pickup, delivery updates</text>
      <path d="M340 260 C270 260 230 190 160 158" class="svg-arrow" marker-end="url(#food0Arrow)"></path>
      <text x="248" y="244" text-anchor="middle" class="svg-small">confirmation, tracking</text>
    </svg>
  </div>
</section>`);

  replaceDiagram("requirements", "Draw DFD Level 0", 1, raw`
<section class="diagram">
  <div class="diagram-title">Online Food Ordering DFD Level 1: Major processes and data stores</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 1120 640" role="img" aria-label="Level 1 DFD for online food ordering system">
      <defs>
        <marker id="food1Arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" class="svg-arrow-head"></path>
        </marker>
      </defs>
      <rect x="30" y="42" width="160" height="58" rx="8" class="svg-entity"></rect>
      <text x="110" y="76" text-anchor="middle" class="svg-label">Customer</text>
      <rect x="930" y="42" width="160" height="58" rx="8" class="svg-entity"></rect>
      <text x="1010" y="76" text-anchor="middle" class="svg-label">Restaurant</text>
      <rect x="930" y="532" width="160" height="58" rx="8" class="svg-entity"></rect>
      <text x="1010" y="566" text-anchor="middle" class="svg-label">Delivery Partner</text>

      <ellipse cx="310" cy="116" rx="94" ry="44" class="svg-process"></ellipse>
      <text x="310" y="112" text-anchor="middle" class="svg-label">1. Manage</text>
      <text x="310" y="130" text-anchor="middle" class="svg-label">Account</text>
      <ellipse cx="560" cy="116" rx="94" ry="44" class="svg-process"></ellipse>
      <text x="560" y="112" text-anchor="middle" class="svg-label">2. Browse</text>
      <text x="560" y="130" text-anchor="middle" class="svg-label">Menu</text>
      <ellipse cx="310" cy="290" rx="94" ry="44" class="svg-process"></ellipse>
      <text x="310" y="286" text-anchor="middle" class="svg-label">3. Manage</text>
      <text x="310" y="304" text-anchor="middle" class="svg-label">Cart</text>
      <ellipse cx="560" cy="290" rx="94" ry="44" class="svg-process"></ellipse>
      <text x="560" y="286" text-anchor="middle" class="svg-label">4. Place</text>
      <text x="560" y="304" text-anchor="middle" class="svg-label">Order</text>
      <ellipse cx="310" cy="464" rx="94" ry="44" class="svg-process"></ellipse>
      <text x="310" y="460" text-anchor="middle" class="svg-label">5. Process</text>
      <text x="310" y="478" text-anchor="middle" class="svg-label">Payment</text>
      <ellipse cx="560" cy="464" rx="94" ry="44" class="svg-process"></ellipse>
      <text x="560" y="460" text-anchor="middle" class="svg-label">6. Fulfil</text>
      <text x="560" y="478" text-anchor="middle" class="svg-label">Order</text>

      <path d="M760 128 H900" class="svg-store"></path>
      <path d="M760 164 H900" class="svg-store"></path>
      <text x="830" y="153" text-anchor="middle" class="svg-label">D1 Menu</text>
      <path d="M760 300 H900" class="svg-store"></path>
      <path d="M760 336 H900" class="svg-store"></path>
      <text x="830" y="325" text-anchor="middle" class="svg-label">D2 Orders</text>
      <path d="M760 472 H900" class="svg-store"></path>
      <path d="M760 508 H900" class="svg-store"></path>
      <text x="830" y="497" text-anchor="middle" class="svg-label">D3 Payments</text>

      <path d="M190 72 C226 72 244 96 254 106" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M404 116 H466" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M560 160 C530 202 372 210 320 246" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M404 290 H466" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M560 334 C514 382 372 392 326 426" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M404 464 H466" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M654 464 C730 500 845 546 930 560" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M654 116 C700 130 724 144 760 146" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M654 290 C705 302 724 318 760 318" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M404 464 C518 516 668 498 760 490" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
      <path d="M930 72 C842 78 730 94 652 116" class="svg-arrow" marker-end="url(#food1Arrow)"></path>
    </svg>
  </div>
</section>`);

  replaceDiagram("requirements", "Draw DFD Level 0", 2, raw`
<section class="diagram">
  <div class="diagram-title">Online Food Ordering DFD Level 2: Decomposition of Place Order</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 1120 520" role="img" aria-label="Level 2 DFD decomposing the Place Order process">
      <defs>
        <marker id="food2Arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" class="svg-arrow-head"></path>
        </marker>
      </defs>
      <rect x="30" y="58" width="160" height="58" rx="8" class="svg-entity"></rect>
      <text x="110" y="92" text-anchor="middle" class="svg-label">Customer</text>

      <ellipse cx="300" cy="88" rx="92" ry="42" class="svg-process"></ellipse>
      <text x="300" y="84" text-anchor="middle" class="svg-label">4.1 Validate</text>
      <text x="300" y="102" text-anchor="middle" class="svg-label">Cart</text>
      <ellipse cx="520" cy="88" rx="92" ry="42" class="svg-process"></ellipse>
      <text x="520" y="84" text-anchor="middle" class="svg-label">4.2 Check</text>
      <text x="520" y="102" text-anchor="middle" class="svg-label">Availability</text>
      <ellipse cx="740" cy="88" rx="92" ry="42" class="svg-process"></ellipse>
      <text x="740" y="84" text-anchor="middle" class="svg-label">4.3 Calculate</text>
      <text x="740" y="102" text-anchor="middle" class="svg-label">Bill</text>

      <ellipse cx="300" cy="284" rx="92" ry="42" class="svg-process"></ellipse>
      <text x="300" y="280" text-anchor="middle" class="svg-label">4.4 Create</text>
      <text x="300" y="298" text-anchor="middle" class="svg-label">Order</text>
      <ellipse cx="520" cy="284" rx="92" ry="42" class="svg-process"></ellipse>
      <text x="520" y="280" text-anchor="middle" class="svg-label">4.5 Update</text>
      <text x="520" y="298" text-anchor="middle" class="svg-label">Status</text>
      <ellipse cx="740" cy="284" rx="92" ry="42" class="svg-process"></ellipse>
      <text x="740" y="280" text-anchor="middle" class="svg-label">4.6 Notify</text>
      <text x="740" y="298" text-anchor="middle" class="svg-label">Parties</text>

      <rect x="902" y="58" width="160" height="58" rx="8" class="svg-entity"></rect>
      <text x="982" y="92" text-anchor="middle" class="svg-label">Restaurant</text>
      <rect x="902" y="254" width="160" height="58" rx="8" class="svg-entity"></rect>
      <text x="982" y="288" text-anchor="middle" class="svg-label">Customer/Partner</text>

      <path d="M246 420 H394" class="svg-store"></path>
      <path d="M246 456 H394" class="svg-store"></path>
      <text x="320" y="445" text-anchor="middle" class="svg-label">D1 Cart</text>
      <path d="M466 420 H614" class="svg-store"></path>
      <path d="M466 456 H614" class="svg-store"></path>
      <text x="540" y="445" text-anchor="middle" class="svg-label">D2 Menu</text>
      <path d="M686 420 H834" class="svg-store"></path>
      <path d="M686 456 H834" class="svg-store"></path>
      <text x="760" y="445" text-anchor="middle" class="svg-label">D3 Order</text>

      <path d="M190 88 H208" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M392 88 H428" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M612 88 H648" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M740 130 C700 184 360 210 306 242" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M392 284 H428" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M612 284 H648" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M832 88 H902" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M832 284 H902" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M300 130 V420" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M520 130 V420" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
      <path d="M740 326 V420" class="svg-arrow" marker-end="url(#food2Arrow)"></path>
    </svg>
  </div>
</section>`);

  replaceDiagram("requirements", "Draw an ER Diagram for an Online Food Ordering", 0, raw`
<section class="diagram">
  <div class="diagram-title">Online Food Ordering ER Diagram with cardinalities</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 1180 650" role="img" aria-label="ER diagram for online food ordering system">
      <rect x="60" y="74" width="190" height="96" rx="8" class="svg-entity"></rect>
      <text x="155" y="104" text-anchor="middle" class="svg-label">Customer</text>
      <text x="155" y="128" text-anchor="middle" class="svg-small">customer_id, name</text>
      <text x="155" y="146" text-anchor="middle" class="svg-small">phone, email</text>

      <rect x="392" y="74" width="190" height="96" rx="8" class="svg-entity"></rect>
      <text x="487" y="104" text-anchor="middle" class="svg-label">Order</text>
      <text x="487" y="128" text-anchor="middle" class="svg-small">order_id, date</text>
      <text x="487" y="146" text-anchor="middle" class="svg-small">status, total</text>

      <rect x="724" y="74" width="190" height="96" rx="8" class="svg-entity"></rect>
      <text x="819" y="104" text-anchor="middle" class="svg-label">Restaurant</text>
      <text x="819" y="128" text-anchor="middle" class="svg-small">restaurant_id</text>
      <text x="819" y="146" text-anchor="middle" class="svg-small">name, location</text>

      <rect x="724" y="286" width="190" height="96" rx="8" class="svg-entity"></rect>
      <text x="819" y="316" text-anchor="middle" class="svg-label">MenuItem</text>
      <text x="819" y="340" text-anchor="middle" class="svg-small">item_id, name</text>
      <text x="819" y="358" text-anchor="middle" class="svg-small">price, availability</text>

      <rect x="392" y="286" width="190" height="96" rx="8" class="svg-entity"></rect>
      <text x="487" y="316" text-anchor="middle" class="svg-label">OrderItem</text>
      <text x="487" y="340" text-anchor="middle" class="svg-small">order_id, item_id</text>
      <text x="487" y="358" text-anchor="middle" class="svg-small">quantity, price</text>

      <rect x="60" y="286" width="190" height="96" rx="8" class="svg-entity"></rect>
      <text x="155" y="316" text-anchor="middle" class="svg-label">Payment</text>
      <text x="155" y="340" text-anchor="middle" class="svg-small">payment_id, mode</text>
      <text x="155" y="358" text-anchor="middle" class="svg-small">amount, status</text>

      <rect x="392" y="492" width="190" height="96" rx="8" class="svg-entity"></rect>
      <text x="487" y="522" text-anchor="middle" class="svg-label">Delivery</text>
      <text x="487" y="546" text-anchor="middle" class="svg-small">delivery_id, address</text>
      <text x="487" y="564" text-anchor="middle" class="svg-small">status</text>

      <rect x="724" y="492" width="190" height="96" rx="8" class="svg-entity"></rect>
      <text x="819" y="522" text-anchor="middle" class="svg-label">DeliveryPartner</text>
      <text x="819" y="546" text-anchor="middle" class="svg-small">partner_id, name</text>
      <text x="819" y="564" text-anchor="middle" class="svg-small">phone</text>

      <line x1="250" y1="122" x2="392" y2="122" class="svg-line"></line>
      <text x="274" y="112" class="svg-relation">1</text><text x="368" y="112" class="svg-relation">M</text>
      <text x="321" y="145" text-anchor="middle" class="svg-small">places</text>

      <line x1="582" y1="122" x2="724" y2="122" class="svg-line"></line>
      <text x="604" y="112" class="svg-relation">M</text><text x="702" y="112" class="svg-relation">1</text>
      <text x="653" y="145" text-anchor="middle" class="svg-small">belongs to</text>

      <line x1="819" y1="170" x2="819" y2="286" class="svg-line"></line>
      <text x="832" y="194" class="svg-relation">1</text><text x="832" y="270" class="svg-relation">M</text>
      <text x="858" y="235" class="svg-small">offers</text>

      <line x1="487" y1="170" x2="487" y2="286" class="svg-line"></line>
      <text x="500" y="194" class="svg-relation">1</text><text x="500" y="270" class="svg-relation">M</text>
      <text x="526" y="235" class="svg-small">contains</text>

      <line x1="582" y1="334" x2="724" y2="334" class="svg-line"></line>
      <text x="604" y="324" class="svg-relation">M</text><text x="702" y="324" class="svg-relation">1</text>
      <text x="653" y="357" text-anchor="middle" class="svg-small">references</text>

      <line x1="392" y1="334" x2="250" y2="334" class="svg-line"></line>
      <text x="368" y="324" class="svg-relation">1</text><text x="270" y="324" class="svg-relation">0..1</text>
      <text x="321" y="357" text-anchor="middle" class="svg-small">paid by</text>

      <line x1="487" y1="382" x2="487" y2="492" class="svg-line"></line>
      <text x="500" y="406" class="svg-relation">1</text><text x="500" y="476" class="svg-relation">0..1</text>
      <text x="529" y="443" class="svg-small">delivered as</text>

      <line x1="582" y1="540" x2="724" y2="540" class="svg-line"></line>
      <text x="604" y="530" class="svg-relation">M</text><text x="702" y="530" class="svg-relation">1</text>
      <text x="653" y="563" text-anchor="middle" class="svg-small">assigned to</text>
    </svg>
  </div>
</section>`);

  replaceDiagram("requirements", "Draw DFD Level 0 and Level 1 for a Railway", 0, raw`
<section class="diagram">
  <div class="diagram-title">Railway Reservation DFD Level 0: Context diagram</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 980 500" role="img" aria-label="Context DFD for railway reservation system">
      <defs>
        <marker id="rail0Arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" class="svg-arrow-head"></path>
        </marker>
      </defs>
      <ellipse cx="490" cy="250" rx="156" ry="78" class="svg-process"></ellipse>
      <text x="490" y="238" text-anchor="middle" class="svg-label">Railway Reservation</text>
      <text x="490" y="257" text-anchor="middle" class="svg-label">System</text>
      <text x="490" y="280" text-anchor="middle" class="svg-small">search, booking, cancellation, ticketing</text>

      <rect x="72" y="80" width="174" height="64" rx="8" class="svg-entity"></rect>
      <text x="159" y="118" text-anchor="middle" class="svg-label">Passenger</text>
      <rect x="734" y="80" width="174" height="64" rx="8" class="svg-entity"></rect>
      <text x="821" y="118" text-anchor="middle" class="svg-label">Railway Admin</text>
      <rect x="72" y="356" width="174" height="64" rx="8" class="svg-entity"></rect>
      <text x="159" y="394" text-anchor="middle" class="svg-label">Payment Gateway</text>

      <path d="M246 112 C316 128 342 182 366 218" class="svg-arrow" marker-end="url(#rail0Arrow)"></path>
      <text x="314" y="133" text-anchor="middle" class="svg-small">search, booking, cancellation</text>
      <path d="M374 288 C330 336 276 388 246 388" class="svg-arrow" marker-end="url(#rail0Arrow)"></path>
      <text x="302" y="366" text-anchor="middle" class="svg-small">payment request</text>
      <path d="M646 218 C686 166 722 112 734 112" class="svg-arrow" marker-end="url(#rail0Arrow)"></path>
      <text x="706" y="150" text-anchor="middle" class="svg-small">schedule, fare, quota</text>
      <path d="M366 250 C286 250 230 188 178 144" class="svg-arrow" marker-end="url(#rail0Arrow)"></path>
      <text x="258" y="240" text-anchor="middle" class="svg-small">PNR, ticket, status</text>
    </svg>
  </div>
</section>`);

  replaceDiagram("requirements", "Draw DFD Level 0 and Level 1 for a Railway", 1, raw`
<section class="diagram">
  <div class="diagram-title">Railway Reservation DFD Level 1: Major processes</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 1120 650" role="img" aria-label="Level 1 DFD for railway reservation system">
      <defs>
        <marker id="rail1Arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" class="svg-arrow-head"></path>
        </marker>
      </defs>
      <rect x="36" y="52" width="150" height="58" rx="8" class="svg-entity"></rect>
      <text x="111" y="86" text-anchor="middle" class="svg-label">Passenger</text>
      <rect x="932" y="52" width="150" height="58" rx="8" class="svg-entity"></rect>
      <text x="1007" y="86" text-anchor="middle" class="svg-label">Admin</text>

      <ellipse cx="300" cy="112" rx="88" ry="42" class="svg-process"></ellipse>
      <text x="300" y="108" text-anchor="middle" class="svg-label">1. Search</text>
      <text x="300" y="126" text-anchor="middle" class="svg-label">Train</text>
      <ellipse cx="520" cy="112" rx="88" ry="42" class="svg-process"></ellipse>
      <text x="520" y="108" text-anchor="middle" class="svg-label">2. Check</text>
      <text x="520" y="126" text-anchor="middle" class="svg-label">Availability</text>
      <ellipse cx="740" cy="112" rx="88" ry="42" class="svg-process"></ellipse>
      <text x="740" y="108" text-anchor="middle" class="svg-label">3. Register</text>
      <text x="740" y="126" text-anchor="middle" class="svg-label">Passenger</text>

      <ellipse cx="300" cy="304" rx="88" ry="42" class="svg-process"></ellipse>
      <text x="300" y="300" text-anchor="middle" class="svg-label">4. Book</text>
      <text x="300" y="318" text-anchor="middle" class="svg-label">Ticket</text>
      <ellipse cx="520" cy="304" rx="88" ry="42" class="svg-process"></ellipse>
      <text x="520" y="300" text-anchor="middle" class="svg-label">5. Process</text>
      <text x="520" y="318" text-anchor="middle" class="svg-label">Payment</text>
      <ellipse cx="740" cy="304" rx="88" ry="42" class="svg-process"></ellipse>
      <text x="740" y="300" text-anchor="middle" class="svg-label">6. Cancel</text>
      <text x="740" y="318" text-anchor="middle" class="svg-label">Ticket</text>

      <ellipse cx="520" cy="500" rx="94" ry="42" class="svg-process"></ellipse>
      <text x="520" y="496" text-anchor="middle" class="svg-label">7. Generate</text>
      <text x="520" y="514" text-anchor="middle" class="svg-label">Ticket</text>

      <path d="M890 168 H1046" class="svg-store"></path>
      <path d="M890 204 H1046" class="svg-store"></path>
      <text x="968" y="193" text-anchor="middle" class="svg-label">D1 Train/Schedule</text>
      <path d="M890 360 H1046" class="svg-store"></path>
      <path d="M890 396 H1046" class="svg-store"></path>
      <text x="968" y="385" text-anchor="middle" class="svg-label">D2 Reservation</text>
      <path d="M146 420 H302" class="svg-store"></path>
      <path d="M146 456 H302" class="svg-store"></path>
      <text x="224" y="445" text-anchor="middle" class="svg-label">D3 Payment</text>

      <path d="M186 82 C222 88 242 101 260 108" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M388 112 H432" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M608 112 H652" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M740 154 C688 214 358 234 308 262" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M388 304 H432" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M608 304 H652" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M740 346 C704 440 622 474 614 496" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M300 346 C354 448 422 480 426 500" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M828 112 C852 134 864 176 890 186" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M828 304 C852 334 864 372 890 378" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
      <path d="M520 346 C450 396 330 434 302 438" class="svg-arrow" marker-end="url(#rail1Arrow)"></path>
    </svg>
  </div>
</section>`);

  replaceDiagram("requirements", "Draw an ER Diagram for a Hospital", 0, raw`
<section class="diagram">
  <div class="diagram-title">Hospital Management ER Diagram with cardinalities</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 1220 720" role="img" aria-label="ER diagram for hospital management system">
      <rect x="54" y="72" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="144" y="103" text-anchor="middle" class="svg-label">Patient</text>
      <text x="144" y="127" text-anchor="middle" class="svg-small">patient_id, name</text>
      <text x="144" y="145" text-anchor="middle" class="svg-small">age, phone</text>

      <rect x="360" y="72" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="450" y="103" text-anchor="middle" class="svg-label">Appointment</text>
      <text x="450" y="127" text-anchor="middle" class="svg-small">appt_id, date</text>
      <text x="450" y="145" text-anchor="middle" class="svg-small">time, status</text>

      <rect x="666" y="72" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="756" y="103" text-anchor="middle" class="svg-label">Doctor</text>
      <text x="756" y="127" text-anchor="middle" class="svg-small">doctor_id, name</text>
      <text x="756" y="145" text-anchor="middle" class="svg-small">specialization</text>

      <rect x="972" y="72" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="1062" y="103" text-anchor="middle" class="svg-label">Department</text>
      <text x="1062" y="127" text-anchor="middle" class="svg-small">dept_id, name</text>

      <rect x="54" y="312" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="144" y="343" text-anchor="middle" class="svg-label">Admission</text>
      <text x="144" y="367" text-anchor="middle" class="svg-small">admit_date</text>
      <text x="144" y="385" text-anchor="middle" class="svg-small">discharge_date</text>

      <rect x="360" y="312" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="450" y="343" text-anchor="middle" class="svg-label">Room/Bed</text>
      <text x="450" y="367" text-anchor="middle" class="svg-small">bed_id, ward</text>
      <text x="450" y="385" text-anchor="middle" class="svg-small">bed_no, status</text>

      <rect x="666" y="312" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="756" y="343" text-anchor="middle" class="svg-label">Prescription</text>
      <text x="756" y="367" text-anchor="middle" class="svg-small">prescription_id</text>
      <text x="756" y="385" text-anchor="middle" class="svg-small">date</text>

      <rect x="972" y="312" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="1062" y="343" text-anchor="middle" class="svg-label">LabTest</text>
      <text x="1062" y="367" text-anchor="middle" class="svg-small">test_id, name</text>
      <text x="1062" y="385" text-anchor="middle" class="svg-small">result, status</text>

      <rect x="360" y="552" width="180" height="92" rx="8" class="svg-entity"></rect>
      <text x="450" y="583" text-anchor="middle" class="svg-label">Bill</text>
      <text x="450" y="607" text-anchor="middle" class="svg-small">bill_id, amount</text>
      <text x="450" y="625" text-anchor="middle" class="svg-small">status</text>

      <line x1="234" y1="118" x2="360" y2="118" class="svg-line"></line>
      <text x="252" y="108" class="svg-relation">1</text><text x="338" y="108" class="svg-relation">M</text>
      <text x="297" y="141" text-anchor="middle" class="svg-small">books</text>
      <line x1="540" y1="118" x2="666" y2="118" class="svg-line"></line>
      <text x="558" y="108" class="svg-relation">M</text><text x="644" y="108" class="svg-relation">1</text>
      <text x="603" y="141" text-anchor="middle" class="svg-small">attended by</text>
      <line x1="846" y1="118" x2="972" y2="118" class="svg-line"></line>
      <text x="864" y="108" class="svg-relation">M</text><text x="950" y="108" class="svg-relation">1</text>
      <text x="909" y="141" text-anchor="middle" class="svg-small">belongs to</text>

      <line x1="144" y1="164" x2="144" y2="312" class="svg-line"></line>
      <text x="158" y="190" class="svg-relation">1</text><text x="158" y="296" class="svg-relation">M</text>
      <text x="190" y="241" class="svg-small">admitted as</text>
      <line x1="234" y1="358" x2="360" y2="358" class="svg-line"></line>
      <text x="252" y="348" class="svg-relation">M</text><text x="338" y="348" class="svg-relation">1</text>
      <text x="297" y="381" text-anchor="middle" class="svg-small">assigned bed</text>

      <line x1="540" y1="164" x2="666" y2="312" class="svg-line"></line>
      <text x="548" y="188" class="svg-relation">1</text><text x="646" y="300" class="svg-relation">0..1</text>
      <text x="611" y="243" text-anchor="middle" class="svg-small">creates</text>
      <line x1="846" y1="358" x2="972" y2="358" class="svg-line"></line>
      <text x="864" y="348" class="svg-relation">1</text><text x="950" y="348" class="svg-relation">M</text>
      <text x="909" y="381" text-anchor="middle" class="svg-small">orders</text>

      <line x1="144" y1="404" x2="410" y2="552" class="svg-line"></line>
      <text x="164" y="430" class="svg-relation">1</text><text x="390" y="540" class="svg-relation">M</text>
      <text x="279" y="500" text-anchor="middle" class="svg-small">generates</text>
      <line x1="450" y1="404" x2="450" y2="552" class="svg-line"></line>
      <text x="464" y="430" class="svg-relation">1</text><text x="464" y="536" class="svg-relation">M</text>
      <text x="496" y="480" class="svg-small">charged in</text>
      <line x1="234" y1="118" x2="972" y2="358" class="svg-line"></line>
      <text x="260" y="130" class="svg-relation">1</text><text x="948" y="352" class="svg-relation">M</text>
      <text x="600" y="236" text-anchor="middle" class="svg-small">patient undergoes lab tests</text>
    </svg>
  </div>
</section>`);

  replaceDiagram("testing", "What is Path Coverage", 1, raw`
<section class="diagram">
  <div class="diagram-title">Flow graph for path coverage of an if-else block</div>
  <div class="svg-scroll">
    <svg class="diagram-svg" viewBox="0 0 760 520" role="img" aria-label="Flow graph showing two independent paths through an if else block">
      <defs>
        <marker id="pathArrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" class="svg-arrow-head"></path>
        </marker>
      </defs>
      <ellipse cx="380" cy="60" rx="84" ry="34" class="svg-process"></ellipse>
      <text x="380" y="65" text-anchor="middle" class="svg-label">1. Start</text>

      <path d="M380 94 V134" class="svg-arrow" marker-end="url(#pathArrow)"></path>
      <polygon points="380,132 500,204 380,276 260,204" class="svg-decision"></polygon>
      <text x="380" y="198" text-anchor="middle" class="svg-label">2. marks</text>
      <text x="380" y="217" text-anchor="middle" class="svg-label">&gt;= 40?</text>

      <rect x="96" y="328" width="174" height="66" rx="8" class="svg-box"></rect>
      <text x="183" y="354" text-anchor="middle" class="svg-label">3. Print</text>
      <text x="183" y="373" text-anchor="middle" class="svg-label">Pass</text>

      <rect x="490" y="328" width="174" height="66" rx="8" class="svg-box"></rect>
      <text x="577" y="354" text-anchor="middle" class="svg-label">4. Print</text>
      <text x="577" y="373" text-anchor="middle" class="svg-label">Fail</text>

      <ellipse cx="380" cy="466" rx="84" ry="34" class="svg-process"></ellipse>
      <text x="380" y="471" text-anchor="middle" class="svg-label">5. End</text>

      <path d="M260 204 C200 236 183 282 183 328" class="svg-arrow" marker-end="url(#pathArrow)"></path>
      <text x="213" y="260" text-anchor="middle" class="svg-small">True path</text>
      <path d="M500 204 C560 236 577 282 577 328" class="svg-arrow" marker-end="url(#pathArrow)"></path>
      <text x="548" y="260" text-anchor="middle" class="svg-small">False path</text>
      <path d="M183 394 C232 438 294 466 296 466" class="svg-arrow" marker-end="url(#pathArrow)"></path>
      <path d="M577 394 C528 438 466 466 464 466" class="svg-arrow" marker-end="url(#pathArrow)"></path>
    </svg>
  </div>
</section>`);
})();
