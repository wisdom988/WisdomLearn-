import type { ExtraSubjectTopic } from '../../types';

export const DATA_PROC_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'sss-data-proc-t2-s1',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Second Term',
    order: 9,
    title: 'Database Concepts & ER Modelling',
    summary:
      'DBMS vs flat files (MySQL, Access, PostgreSQL), database hierarchy (Character -> Field -> Record -> Table -> Database), Entities, Attributes, and Entity-Relationship (ER) modelling (1:1, 1:M, M:N cardinalities).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Imagine running a Nigerian university or bank inside loose Excel spreadsheets: copy-pasting a student’s home address across 14 separate department sheets guarantees contradictory addresses, bloated disk files, and simultaneous edit crashes! A Database Management System (DBMS) centralizes shared records cleanly, designed visually BEFORE coding via Entity-Relationship (ER) diagrams.',
    definitions: [
      { term: 'Database & DBMS', meaning: 'A DATABASE is an organized collection of related persistent data; a DBMS (MySQL, PostgreSQL, MS Access, Oracle) is the software engine enabling users to define, store, query, update, and secure that database concurrently.' },
      { term: 'Field (Column), Record (Row) & Table', meaning: 'A FIELD stores one attribute (e.g., Surname, Age); a RECORD holds all fields for ONE entity instance (one student’s complete row); a TABLE groups related records of the same entity type.' },
      { term: 'Entity & Attribute', meaning: 'An ENTITY is a real-world object or concept tracked in the system (Student, Book, Patient—drawn as a RECTANGLE in ERDs); an ATTRIBUTE is a property describing it (Name, AdmissionNo—drawn as an OVAL).' },
      { term: 'Cardinality (1:1, 1:M, M:N)', meaning: 'Numerical relationship between two entities: One-to-One (Student <-> Desk), One-to-Many (Class -> many Students), Many-to-Many (Students <-> Subjects).' },
      { term: 'Data Redundancy & Integrity', meaning: 'REDUNDANCY is wasteful duplicate copying of identical facts across files; INTEGRITY guarantees data stays accurate, valid, and synchronized across every table.' },
    ],
    formulas: [
      { label: 'Database Structural Hierarchy (Smallest -> Largest)', expression: 'Bit / Byte ─▶ Character ─▶ Field (Column) ─▶ Record (Row / Tuple) ─▶ Table (File) ─▶ Database!', notes: 'Memorize exact bottom-up hierarchy—a guaranteed WAEC paper 1 & 2 staple!' },
      { label: 'ER Diagram Standard Symbols', expression: '[RECTANGLE] = Entity  │  <DIAMOND> = Relationship  │  (OVAL) = Attribute  │  Underline = Key', notes: 'Wait: M:N relationships break cleanly into TWO 1:M links via a Junction Table in SQL!' },
    ],
    sections: [
      {
        heading: 'Database Hierarchy & Why DBMS Beats Loose Spreadsheets',
        paragraphs: [
          'Every structured database stacks neatly from Character -> Field (Attribute) -> Record (Row/Tuple) -> Table (Relation) -> Database. Unlike flat text files or Excel tabs where saving a customer’s phone number inside Invoices AND Orders forces updates in both places ("Update Anomaly"), a Relational DBMS stores each Customer ONCE in a Customers table and links Invoices cleanly via Customer_ID.',
          'Crucially, a DBMS handles Multi-User Concurrency (two bank tellers cannot withdraw the same account balance simultaneously), Role-Based Security (bursars view fees while nurses view medical charts), Automated Backups, and Data Validation Rules.',
        ],
      },
      {
        heading: 'Designing Clean Schemas with ER Modelling',
        paragraphs: [
          'Professional database engineers never rush straight to creating tables; they sketch an Entity-Relationship Diagram (ERD) first! List core nouns as Entities (STUDENT, TEACHER, SUBJECT), tag their descriptive Attributes (AdmissionNo, DOB, Title), and map Relationship Verbs with Cardinalities: one Principal manages one School (1:1); one Class Teacher supervises many Students (1:M); and many Students enrol in many Subjects (M:N).',
          'Resolving Many-to-Many (M:N) links cleanly requires introducing an associative Junction Entity (e.g., ENROLMENT holding Student_ID + Subject_ID + Term_Score)—preventing bloated repeating columns like Subject1, Subject2...Subject12!',
        ],
      },
    ],
    typesList: [
      { name: 'Database Models Through History', description: 'Hierarchical (tree), Network (mesh pointers), Relational (linked 2D tables—SQL standard), NoSQL (JSON document stores).', example: 'Relational DBMS (MySQL, PostgreSQL, MS Access) dominates school/bank apps.' },
      { name: 'Relationship Cardinalities', description: '1:1 (One-to-One), 1:M (One-to-Many—most common!), M:N (Many-to-Many resolved via junction table).', example: 'Mother (1) -> Children (Many) illustrates natural 1:M.' },
      { name: 'DBMS Software Tiers', description: 'Desktop GUI DBMS (Microsoft Access, LibreOffice Base) vs Client-Server SQL Engines (PostgreSQL, MySQL, Oracle).', example: 'MS Access builds quick school desktop apps; PostgreSQL scales nationwide banks.' },
    ],
    characteristics: [
      'A relational table MUST enforce atomic single values per cell and avoid identical duplicate rows.',
      'Field names avoid spaces or ambiguous symbols (use Student_ID rather than "Student # Number").',
      'ERDs represent Entities with Rectangles, Relationships with Diamonds, and Attributes with Ovals.',
      'Eliminating redundant copies prevents Update, Insertion, and Deletion anomalies simultaneously.',
    ],
    advantages: [
      'Minimal data redundancy saves disk storage and eliminates conflicting phone/address mismatches.',
      'Concurrent multi-user locking supports thousands of cashiers or exam portals simultaneously.',
      'Central security access rules shield sensitive records cleanly per staff role.',
    ],
    disadvantages: [
      'Enterprise DBMS servers demand skilled database administrators (DBAs) and careful setup.',
      'Single database server failure halts all client apps unless replicated backups exist.',
      'Hardware and commercial licensing costs exceed simple standalone spreadsheets for tiny 1-person shops.',
    ],
    table: {
      title: 'Database Structural Terms & ER Equivalents',
      headers: ['Data Hierarchy Term', 'Table View Name', 'ER Model Equivalent', 'School System Example'],
      rows: [
        ['Field', 'Column', 'Attribute (Oval)', 'Admission_No, First_Name, Class'],
        ['Record', 'Row (Tuple)', 'Entity Instance', '1042 | Chinedu | Okafor | SS2A'],
        ['Table / File', 'Relation', 'Entity Set (Rectangle)', 'STUDENTS table holding 600 rows'],
        ['Relationship', 'Foreign Key Link', 'Diamond Connector', 'ENROLS IN / BELONGS TO'],
        ['Schema', 'Table Definitions', 'Complete ERD Blueprint', 'Full Student + Result + Fees design'],
      ],
    },
    diagram: {
      title: 'School System Entity-Relationship (ER) Diagram',
      ascii:
        '  (Dept_ID*)  (Dept_Name)              (Student_ID*)  (Full_Name)\n' +
        '      \\         /                            \\          /\n' +
        '   ┌──────────────┐   1      ┌─────┐      M   ┌──────────────┐\n' +
        '   │  DEPARTMENT  │──────────┤ HAS ├──────────│   STUDENT    │\n' +
        '   └──────────────┘          └─────┘          └──────────────┘\n' +
        '                                                    │ M\n' +
        '                                                <ENROLS>  ──▶ Junction Table\n' +
        '                                                    │ N       (ENROLMENT)\n' +
        '                                              ┌──────────────┐\n' +
        '                                              │   SUBJECT    │\n' +
        '                                              └──────────────┘',
      description: 'Cardinality marks clearly distinguish 1:M department membership from M:N subject enrolments.',
    },
    workedExamples: [
      {
        problem: 'Arrange these six database terms strictly from SMALLEST to LARGEST structural unit: Table, Field, Character, Database, Bit, Record.',
        steps: [
          '1. Bit (smallest 0/1 binary unit).',
          '2. Character (1 byte like letter "A").',
          '3. Field (complete attribute like Surname = "Bello").',
          '4. Record (complete single row for one entity).',
          '5. Table (collection of all related records).',
          '6. Database (integrated collection of linked tables).',
        ],
        answer: 'Bit -> Character -> Field -> Record -> Table -> Database.',
      },
      {
        problem: 'Explain why a Hospital DBMS must break a Many-to-Many (M:N) relationship between PATIENT and DOCTOR cleanly using an intermediate entity.',
        steps: [
          'One patient visits many doctors across departments, AND one doctor treats many different patients (M:N).',
          'Putting Doctor1..Doctor5 inside PATIENT wastes columns and fails on patient visit #6.',
          'Adding an APPOINTMENT (or CONSULTATION) junction table holding Patient_ID (FK), Doctor_ID (FK), Visit_Date, and Diagnosis turns M:N cleanly into two neat 1:M links!',
        ],
        answer: 'Introduce an APPOINTMENT junction table linking Patient_ID and Doctor_ID cleanly with Visit_Date and Diagnosis.',
      },
    ],
    keyPoints: [
      'A DBMS creates, queries, updates, and secures integrated tables while slashing redundant data duplication.',
      'Database hierarchy climbs: Bit -> Byte/Character -> Field -> Record -> Table -> Database.',
      'ER Modelling maps Entities (rectangles), Attributes (ovals), and Relationships (diamonds) before writing SQL.',
      'Cardinalities classify relationships into 1:1, 1:M, or M:N (resolved via a clean junction table).',
      'Reducing redundancy eliminates Insert, Update, and Delete anomalies across multi-user systems.',
    ],
    topicSummary:
      'Understanding DBMS advantages, structural hierarchy, and Entity-Relationship cardinality modelling establishes the blueprint for reliable relational databases.',
    practiceQuestions: [
      { question: 'Define a Database Management System (DBMS) and list three popular software examples.', answer: 'Software for defining, storing, manipulating, and securing structured databases; examples: MySQL, PostgreSQL, Microsoft Access (or Oracle).', explanation: 'Coordinates multi-user data access safely.' },
      { question: 'State three major advantages of a Relational DBMS over manual paper filing cabinets or loose Excel sheets.', answer: 'Minimal data redundancy, simultaneous multi-user concurrency control, and enforced validation/security access rules.', explanation: 'Prevents contradictory address copies and unauthorized leaks.' },
      { question: 'Identify the exact ERD geometric shape used for (a) Entity, (b) Attribute, and (c) Relationship.', answer: '(a) Rectangle, (b) Oval/Ellipse, (c) Diamond.', explanation: 'Standard Peter Chen ER notation.' },
      { question: 'Give one real-life Nigerian school example each for 1:1, 1:M, and M:N relationships.', answer: '1:1 Principal <-> School; 1:M Class Teacher -> Students; M:N Students <-> School Subjects.', explanation: 'M:N always decomposes via an Enrolment junction table.' },
      { question: 'Distinguish cleanly between a Field and a Record in a table.', answer: 'A Field is a single vertical column holding one data attribute across all rows (e.g., Date_of_Birth); a Record is one complete horizontal row describing one entity.', explanation: 'Also called Attribute and Tuple respectively.' },
      { question: 'What is Data Redundancy, and how does it trigger an Update Anomaly?', answer: 'Storing duplicate copies of the same fact in multiple files; editing only one copy leaves contradicting outdated versions elsewhere.', explanation: 'Normalized tables store each fact once.' },
    ],
  },
  {
    id: 'sss-data-proc-t2-s2',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Second Term',
    order: 10,
    title: 'Database Normalization (1NF–3NF)',
    summary:
      'Eliminating Insert, Update, and Delete anomalies through First Normal Form (atomic cells, zero repeating groups), Second Normal Form (eliminating partial dependencies on composite keys), and Third Normal Form (eliminating transitive non-key dependencies).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Suppose a school puts Student_ID, Student_Name, Subject_1, Subject_2, Dept_Name, and Dept_Head ALL inside one giant spreadsheet table! What happens when the Principal changes Physics HOD’s name, or a brand-new department opens before hiring any student? Giant unnormalized tables collapse under Insert, Update, and Delete Anomalies—cured systematically by 1NF, 2NF, and 3NF Normalization!',
    definitions: [
      { term: 'Normalization', meaning: 'Systematic step-by-step decomposition of large flawed database tables into smaller clean linked tables to eliminate duplicate data and modification anomalies.' },
      { term: 'Data Anomalies (Insert, Update, Delete)', meaning: 'INSERT anomaly: unable to add a new course without enrolling a student first; UPDATE anomaly: changing HOD phone fails in 20 rows; DELETE anomaly: removing the last student erases course existence!' },
      { term: 'First Normal Form (1NF)', meaning: 'Table has ONLY atomic (indivisible) single values per cell, zero repeating groups/multi-value comma lists, and a unique Primary Key.' },
      { term: 'Second Normal Form (2NF)', meaning: 'Already in 1NF AND every non-key attribute depends on the ENTIRE Primary Key—eliminating PARTIAL DEPENDENCY on half of a composite key!' },
      { term: 'Third Normal Form (3NF)', meaning: 'Already in 2NF AND ZERO non-key attributes depend on another non-key attribute—eliminating TRANSITIVE DEPENDENCY ("Key -> NonKey A -> NonKey B")!' },
    ],
    formulas: [
      { label: 'Classic Codd 1NF–3NF Mantra', expression: 'Non-key attributes MUST depend on:\n  1NF: Atomic cells + Primary Key  │  2NF: THE WHOLE Key  │  3NF: NOTHING BUT the Key!', notes: 'Memorize "The Key, the Whole Key, and Nothing But the Key" for instant 1NF/2NF/3NF clarity!' },
      { label: 'Dependency Splitting Rule', expression: 'Partial Dependency (A+B -> C, yet A -> D): Split D into table keyed strictly by A!\nTransitive Dependency (Key -> Dept_ID -> Dept_Head): Split Dept_Head into table keyed by Dept_ID!', notes: 'Wait: single-column Primary Key tables in 1NF automatically satisfy 2NF!' },
    ],
    sections: [
      {
        heading: 'Walking From Unnormalized (UNF) to Clean 1NF & 2NF',
        paragraphs: [
          'Imagine an Unnormalized Order sheet holding: Order_ID | Customer | Items_Bought ("Pen, Book, Ruler"). Cramming three comma-separated items inside ONE cell breaks queries immediately—impossible to count Pens cleanly! Achieving First Normal Form (1NF) splits each item into its own atomic row (or separate Order_Items row) so every cell holds exactly ONE indivisible datum and every row has a unique key.',
          'Next, inspect composite Primary Keys carefully: in ORDER_ITEM (Order_ID, Item_ID, Item_Name, Qty), Qty needs BOTH Order_ID and Item_ID to make sense, whereas Item_Name depends ONLY on Item_ID ("Partial Dependency")! Reaching Second Normal Form (2NF) extracts (Item_ID, Item_Name, Unit_Price) into a clean ITEMS table—eliminating repeating item descriptions across thousands of orders.',
        ],
      },
      {
        heading: 'Eliminating Transitive Dependencies into 3NF',
        paragraphs: [
          'Even after reaching 2NF, subtle chains linger: in STUDENT (Student_ID, Student_Name, Hall_Code, Hall_Warden), Student_ID determines Hall_Code, and Hall_Code—NOT Student_ID—determines Hall_Warden! Whenever Mr. Ade retires as Warden, updating 400 students separately risks missing rows (Update Anomaly).',
          'Third Normal Form (3NF) removes that transitive chain cleanly by placing (Hall_Code, Hall_Warden) inside its own HALLS table and linking STUDENT via Hall_Code (Foreign Key). Now editing Mr. Ade’s replacement updates ONE single cell once!',
        ],
      },
    ],
    typesList: [
      { name: '1NF (Atomicity Check)', description: 'One value per cell, uniform column type, zero multi-item lists or Course1/Course2 columns, unique PK.', example: 'Split "Maths, Bio" comma cell into two separate enrolment rows.' },
      { name: '2NF (Full Key Check)', description: 'Remove attributes depending on only ONE part of a composite Primary Key.', example: 'Move Course_Title out of (Student_ID, Course_ID, Course_Title, Grade) into COURSES.' },
      { name: '3NF (Transitive Check)', description: 'Remove non-key attributes depending on another non-key attribute.', example: 'Move State_Capital out of EMPLOYEES(Emp_ID, Name, State, State_Capital) into STATES.' },
    ],
    characteristics: [
      'A table in 3NF automatically satisfies both 2NF and 1NF cleanly.',
      'If a 1NF table has a SINGLE-column Primary Key, it ALREADY has zero partial dependencies (auto-2NF!).',
      'Over-normalizing rare archival systems sometimes triggers excessive SQL JOIN overhead—requiring thoughtful balance.',
      'Good normalization trades minimal extra Foreign Key columns for massive long-term data consistency.',
    ],
    advantages: [
      'Completely eliminates contradictory duplicate facts (Update Anomalies).',
      'Allows inserting new departments, hostels, or subjects independently before students join (No Insert Anomaly).',
      'Deleting an inactive student safely preserves catalog information about subjects and halls (No Delete Anomaly).',
    ],
    disadvantages: [
      'Splitting one flat sheet into 5 normalized tables forces SELECT queries to use multi-table JOINs.',
      'Too many foreign-key joins can slightly slow massive read-heavy analytics warehouses (where controlled denormalization helps).',
      'Beginners must trace dependencies thoughtfully to avoid broken orphan records.',
    ],
    table: {
      title: 'Step-by-Step Normalization Rules & Fixes',
      headers: ['Normal Form', 'Flaw Detected', 'Transformation Applied'],
      rows: [
        ['UNF -> 1NF', 'Comma lists ("Bio, Chem") or Subject1/Subject2 columns', 'Flatten repeating items into separate atomic rows + assign PK'],
        ['1NF -> 2NF', 'Partial dependency on part of a composite PK', 'Move partial attributes into separate parent table'],
        ['2NF -> 3NF', 'Transitive dependency (PK -> NonKey A -> NonKey B)', 'Extract NonKey A + NonKey B into their own linked table'],
      ],
    },
    diagram: {
      title: 'Removing Partial & Transitive Dependencies Cleanly',
      ascii:
        'UNCLEAN: (Student_ID, Course_ID) ──▶ Course_Title (Partial!) + Dept_Code ──▶ Dept_Name (Transitive!)\n' +
        '   │\n' +
        '   ├──▶ STUDENTS(Student_ID PK, Name, Dept_Code FK)\n' +
        '   ├──▶ DEPARTMENTS(Dept_Code PK, Dept_Name)             [3NF Fixes Transitive!]\n' +
        '   ├──▶ COURSES(Course_ID PK, Course_Title)              [2NF Fixes Partial!]\n' +
        '   └──▶ GRADES(Student_ID FK, Course_ID FK, Score)       [Clean 3NF Junction!]',
      description: 'Each decomposed 3NF table stores facts strictly about its own exact Primary Key.',
    },
    workedExamples: [
      {
        problem: 'Normalize the flawed single table RESULT(Student_ID, Student_Name, Subjects_Taken, LGA_Code, LGA_State) into clean 3NF tables.',
        steps: [
          'Fix 1NF: Subjects_Taken holds comma lists ("Math, Physics") -> remove multi-value string into separate STUDENT_SUBJECT(Student_ID, Subject_Name) table.',
          'Fix 2NF: STUDENT(Student_ID, Student_Name, LGA_Code, LGA_State) has single-column PK Student_ID -> already satisfies 2NF!',
          'Fix 3NF: Notice Student_ID -> LGA_Code -> LGA_State (Transitive dependency!). Extract LGA_Code & LGA_State into LGAS(LGA_Code PK, LGA_State).',
          'Final Clean 3NF Schema: STUDENTS(Student_ID PK, Student_Name, LGA_Code FK), LGAS(LGA_Code PK, LGA_State), STUDENT_SUBJECTS(Student_ID FK, Subject_Name PK).',
        ],
        answer: 'Three linked 3NF tables: STUDENTS, LGAS, and STUDENT_SUBJECTS.',
      },
      {
        problem: 'Why does storing Supplier_Phone inside an ORDERS table instead of a SUPPLIERS table create an Update Anomaly and Delete Anomaly?',
        steps: [
          'Update Anomaly: If one supplier supplies 300 orders and changes phone number, updating only 299 rows leaves silent conflicting phone digits!',
          'Delete Anomaly: Cancelling the only order from a new supplier accidentally deletes the supplier’s phone record completely from company files!',
        ],
        answer: 'Causes mismatched phone copies on partial edits (Update) and loses supplier details when orders cancel (Delete).',
      },
    ],
    keyPoints: [
      'Normalization eliminates duplicate redundancy and prevents Insert, Update, and Delete anomalies.',
      '1NF enforces single atomic values per cell, unique Primary Keys, and zero repeating column groups.',
      '2NF removes partial dependencies where an attribute relies on only part of a composite key.',
      '3NF removes transitive dependencies where one non-key column determines another non-key column.',
      'Memory anchor: every non-key field depends on "the Key, the Whole Key, and Nothing But the Key".',
    ],
    topicSummary:
      'Normalizing tables cleanly from 1NF through 2NF and 3NF prevents modification anomalies and anchors scalable relational database architectures.',
    practiceQuestions: [
      { question: 'Define Database Normalization and state its primary goal.', answer: 'Systematic structuring of relational tables into clean linked relations to eliminate redundant data duplication and modification anomalies.', explanation: 'Improves data integrity and storage efficiency.' },
      { question: 'Identify which Normal Form is violated by storing "08031112222, 08053334444" inside a single Phone cell.', answer: 'First Normal Form (1NF), because cells must contain single atomic indivisible values.', explanation: 'Create a separate phone table or distinct columns if fixed.' },
      { question: 'Explain a Partial Dependency with a clear school example.', answer: 'When a non-key attribute like Student_Name depends only on Student_ID inside a table with composite primary key (Student_ID, Subject_ID).', explanation: 'Fixed by moving Student_Name into a STUDENTS table (2NF).' },
      { question: 'Give an original example of a Transitive Dependency violating 3NF.', answer: 'In STAFF(Staff_ID PK, Full_Name, Bank_Code, Bank_Name), Bank_Name depends transitively on non-key Bank_Code rather than directly on Staff_ID.', explanation: 'Move (Bank_Code, Bank_Name) into a separate BANKS table.' },
      { question: 'Explain how a Delete Anomaly occurs in an unnormalized library loan table.', answer: 'If book details sit solely inside BORROWED_BOOKS, deleting the last loan record when a borrower returns the only copy erases the book’s title and author entirely.', explanation: 'Separate BOOKS from LOANS.' },
      { question: 'True or False: A 1NF table whose Primary Key consists of one single column can violate 2NF.', answer: 'False—partial dependency can only exist when the Primary Key has two or more composite columns.', explanation: 'Single-key 1NF tables satisfy 2NF automatically.' },
    ],
  },
  {
    id: 'sss-data-proc-t2-s3',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Second Term',
    order: 11,
    title: 'Relational DB & SQL Queries',
    summary:
      'Structured Query Language (SQL): DDL (CREATE TABLE, ALTER, DROP) vs DML (SELECT, INSERT, UPDATE, DELETE), filtering WHERE clauses, ORDER BY sorting, aggregate functions (COUNT, SUM, AVG, GROUP BY), and INNER JOINs.',
    readMinutes: 18,
    notes: [],
    introduction:
      'Opening a multi-million-row banking database in Excel would freeze any laptop—yet ONE crisp 3-line SQL query finds every overdue loan in Lagos sorted highest-to-lowest in 12 milliseconds! SQL (Structured Query Language) is the universal declarative language spoken by MySQL, PostgreSQL, Oracle, SQL Server, and SQLite across virtually every business app on Earth.',
    definitions: [
      { term: 'SQL (Structured Query Language)', meaning: 'Standard declarative database language used to create table structures (DDL), query/modify rows (DML), and grant access permissions (DCL).' },
      { term: 'DDL vs DML Commands', meaning: 'DDL (Data Definition Language: CREATE, ALTER, DROP) builds/reshapes table blueprints; DML (Data Manipulation Language: SELECT, INSERT, UPDATE, DELETE) reads and edits row records!' },
      { term: 'SELECT ... FROM ... WHERE', meaning: 'Core retrieval query naming desired columns (SELECT), source table (FROM), row filter condition (WHERE), and sorting (ORDER BY DESC/ASC).' },
      { term: 'SQL Aggregate Functions + GROUP BY', meaning: 'Summarize sets of rows into totals/averages (COUNT, SUM, AVG, MAX, MIN), grouped per category via GROUP BY (e.g., average score PER class).' },
      { term: 'JOIN (INNER JOIN)', meaning: 'Combines matching rows from two related tables side-by-side by equating Foreign Key = Primary Key (e.g., joining STUDENTS and DEPARTMENTS cleanly).' },
    ],
    formulas: [
      { label: 'Core SQL Query Execution Order', expression: 'SELECT column_list\nFROM table_name\nWHERE filter_condition\nORDER BY sort_column DESC;', notes: 'Use * (SELECT *) only in quick exploration; list explicit columns in production! String literals use single quotes \'SS2\'.' },
      { label: 'Crucial Safety Rule for UPDATE / DELETE', expression: 'NEVER run  UPDATE Students SET Class = \'SS3\';  or  DELETE FROM Students;\nWITHOUT a verified WHERE clause—or you wipe/overwrite EVERY SINGLE ROW!', notes: 'Always test your WHERE condition with SELECT first before running DELETE!' },
    ],
    sections: [
      {
        heading: 'Building Tables (DDL) & Querying Cleanly (SELECT / WHERE)',
        paragraphs: [
          'Database creation begins with DDL: CREATE TABLE Students (Student_ID INT PRIMARY KEY, Full_Name VARCHAR(60) NOT NULL, Class VARCHAR(10), Score INT CHECK (Score BETWEEN 0 AND 100)); defines strict data types (INT, VARCHAR, DATE, DECIMAL) and integrity rules right inside the engine. Adding a forgotten Phone column later uses ALTER TABLE Students ADD Phone VARCHAR(15);.',
          'Once populated with INSERT INTO Students VALUES (...), DML queries retrieve surgical insights fast: SELECT Full_Name, Score FROM Students WHERE Class = \'SS2\' AND Score >= 70 ORDER BY Score DESC; filters SS2 honours students ranked highest-first without modifying stored data.',
        ],
      },
      {
        heading: 'Aggregates, GROUP BY & Multi-Table JOINs',
        paragraphs: [
          'Instead of looping rows manually, SQL aggregates instantly: SELECT Class, COUNT(*) AS Headcount, AVG(Score) AS Mean_Score FROM Students GROUP BY Class; produces a one-line class summary table automatically!',
          'When normalized 3NF schemas separate STUDENTS(Dept_Code FK) from DEPARTMENTS(Dept_Code PK, Dept_Name), INNER JOIN weaves them seamlessly back into readable reports: SELECT Students.Full_Name, Departments.Dept_Name FROM Students INNER JOIN Departments ON Students.Dept_Code = Departments.Dept_Code;.',
        ],
      },
    ],
    typesList: [
      { name: 'DDL (Structure Commands)', description: 'CREATE DATABASE, CREATE TABLE, ALTER TABLE, DROP TABLE (permanent!).', example: 'DROP TABLE wipes BOTH rows and structure—far stronger than DELETE!' },
      { name: 'DML (Data CRUD Commands)', description: 'INSERT INTO (Create), SELECT (Read), UPDATE ... SET (Update), DELETE FROM (Delete).', example: 'Maps cleanly onto REST web CRUD operations.' },
      { name: 'SQL Filter Operators', description: '=, != (<>), >, <, >=, <=, BETWEEN 50 AND 80, IN (\'SS1\',\'SS2\'), LIKE \'Ada%\', AND/OR/NOT.', example: 'LIKE \'A%\' matches every name starting with capital A!' },
    ],
    characteristics: [
      'SQL keywords (SELECT, FROM, WHERE) are case-insensitive by standard yet capitalized by clean style.',
      'Text values inside SQL sit inside single quotes \'...\', while plain integers need no quotes.',
      'DELETE FROM Table WHERE ... removes rows; DROP TABLE destroys the entire table definition.',
      'Always group non-aggregated SELECT columns cleanly inside GROUP BY.',
    ],
    advantages: [
      'Declarative syntax states WHAT result you want without coding nested disk-search loops.',
      'Atomic transactions guarantee bank transfers debit AND credit together or roll back cleanly on failure.',
      'Universal skill transferring identically across MySQL, PostgreSQL, SQLite, and corporate Oracle systems.',
    ],
    disadvantages: [
      'Missing a WHERE clause inside UPDATE or DELETE causes devastating instant table-wide corruption.',
      'SQL Injection vulnerabilities strike poorly built web apps that glue raw user strings directly into SQL.',
      'Unindexed multi-million-row JOINs slow down unless DBAs add smart B-Tree indexes.',
    ],
    table: {
      title: 'Essential SQL Commands Cheat Sheet',
      headers: ['SQL Command', 'Category', 'Exact Purpose', 'Short Valid Example'],
      rows: [
        ['CREATE TABLE', 'DDL', 'Defines columns, types & keys', 'CREATE TABLE Users(ID INT PRIMARY KEY, Name VARCHAR(40));'],
        ['INSERT INTO', 'DML', 'Adds one or more new rows', 'INSERT INTO Users VALUES (1, \'Chika\');'],
        ['SELECT ... WHERE', 'DML (Query)', 'Filters & retrieves matching rows', 'SELECT Name FROM Users WHERE ID > 10 ORDER BY Name;'],
        ['UPDATE ... SET', 'DML', 'Modifies existing row values', 'UPDATE Students SET FeePaid = 1 WHERE ID = 104;'],
        ['DELETE FROM', 'DML', 'Removes specific rows safely', 'DELETE FROM TempLogs WHERE Year < 2020;'],
      ],
    },
    diagram: {
      title: 'How INNER JOIN Reconnects Normalized Tables',
      ascii:
        'STUDENTS Table                     DEPARTMENTS Table\n' +
        '┌────────┬──────────┬──────────┐   ┌──────────┬──────────────┐\n' +
        '│ Stu_ID │ Name     │ Dept_ID  │   │ Dept_ID  │ Dept_Name    │\n' +
        '├────────┼──────────┼──────────┤   ├──────────┼──────────────┤\n' +
        '│ 101    │ Musa Ali │ D02 ─────┼──▶│ D02      │ Computer Sci │\n' +
        '└────────┴──────────┴──────────┘   └──────────┴──────────────┘\n' +
        '           Result via ON Students.Dept_ID = Departments.Dept_ID:\n' +
        '           ──▶  101 │ Musa Ali │ Computer Sci',
      description: 'Foreign Key Dept_ID matches Primary Key Dept_ID dynamically during query execution without duplicating strings on disk.',
    },
    workedExamples: [
      {
        problem: 'Given table BOOKS(Book_ID, Title, Category, Price, Copies): write clean SQL queries to (a) list Titles and Prices of all Science books costing under ₦4,000 sorted cheapest first, and (b) count total books per Category.',
        steps: [
          '(a) SELECT Title, Price FROM BOOKS WHERE Category = \'Science\' AND Price < 4000 ORDER BY Price ASC;',
          '(b) SELECT Category, SUM(Copies) AS Total_Copies FROM BOOKS GROUP BY Category;',
        ],
        answer: '(a) SELECT Title, Price FROM BOOKS WHERE Category=\'Science\' AND Price<4000 ORDER BY Price ASC; (b) SELECT Category, SUM(Copies) FROM BOOKS GROUP BY Category;',
      },
      {
        problem: 'Spot the catastrophic mistake inside: DELETE FROM Employees; and contrast DELETE FROM with DROP TABLE.',
        steps: [
          'Mistake: Missing WHERE clause—wipes EVERY single employee row permanently (leaving only an empty shell table)!',
          'DELETE FROM Employees WHERE Emp_ID = 55; deletes ONLY row 55 while keeping the table schema intact.',
          'DROP TABLE Employees; removes BOTH all rows AND the entire table structure from the database!',
        ],
        answer: 'Missing WHERE deletes every row; DELETE removes rows while preserving schema whereas DROP destroys the entire table.',
      },
    ],
    keyPoints: [
      'SQL splits cleanly into DDL (CREATE, ALTER, DROP structure) and DML (SELECT, INSERT, UPDATE, DELETE rows).',
      'SELECT ... FROM ... WHERE ... ORDER BY forms the backbone of relational reporting.',
      'Aggregate functions (COUNT, SUM, AVG, MAX, MIN) combine cleanly with GROUP BY for category summaries.',
      'INNER JOIN connects normalized Foreign Keys back to parent Primary Keys seamlessly.',
      'ALWAYS verify a precise WHERE clause before running UPDATE or DELETE!',
    ],
    topicSummary:
      'SQL DDL/DML commands, filtering clauses, GROUP BY aggregates, and INNER JOINs unlock fast, accurate insights across relational databases.',
    practiceQuestions: [
      { question: 'Differentiate between DDL and DML in SQL and give two commands for each.', answer: 'DDL defines/modifies table structures (CREATE, ALTER, DROP); DML inserts, queries, updates, or deletes data rows (SELECT, INSERT, UPDATE, DELETE).', explanation: 'Schema vs data.' },
      { question: 'Write a valid SQL query to display Name and Score of all students in table RESULTS with Score >= 75, highest score first.', answer: 'SELECT Name, Score FROM RESULTS WHERE Score >= 75 ORDER BY Score DESC;', explanation: 'DESC sorts highest to lowest.' },
      { question: 'Write an SQL statement to change Fee_Balance to 0 for Student_ID 205 in table ACCOUNTS.', answer: 'UPDATE ACCOUNTS SET Fee_Balance = 0 WHERE Student_ID = 205;', explanation: 'WHERE limits the update to student 205 alone.' },
      { question: 'What does COUNT(*) return versus SUM(Quantity) in an orders query?', answer: 'COUNT(*) counts the number of matching rows/orders, whereas SUM(Quantity) adds together all numerical Quantity values inside those rows.', explanation: 'Row count vs numeric total.' },
      { question: 'Explain the wildcard meaning of WHERE Surname LIKE \'Oka%\'.', answer: 'Matches every row whose Surname starts with exact letters "Oka" followed by zero or more any characters (e.g., Okafor, Okpara? No—Okafor, Okagbue).', explanation: '% represents zero or more trailing characters.' },
      { question: 'Distinguish DROP TABLE Students from DELETE FROM Students.', answer: 'DELETE FROM Students empties all rows while keeping the empty Students table schema; DROP TABLE Students destroys both rows and the table schema itself.', explanation: 'Drop removes the object from catalog.' },
    ],
  },
  {
    id: 'sss-data-proc-t2-s4',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Second Term',
    order: 12,
    title: 'Primary, Foreign & Candidate Keys',
    summary:
      'Database Key hierarchy: Super Key, Candidate Key, Primary Key (uniqueness + NOT NULL), Alternate Key, Composite Key, Foreign Key, and Referential Integrity rules (ON DELETE RESTRICT / CASCADE).',
    readMinutes: 15,
    notes: [],
    introduction:
      'If two students named "Ibrahim Musa" sit in SS2A, how does WAEC guarantee Musa #1’s Mathematics A1 never lands on Musa #2’s certificate? Every trustworthy table depends on precisely chosen Database Keys—guaranteeing every record stands 100% uniquely identifiable while linking parent and child tables cleanly under strict Referential Integrity.',
    definitions: [
      { term: 'Primary Key (PK)', meaning: 'The ONE chosen column (or minimal column set) uniquely identifying every single row in a table—MUST contain unique values and MUST NEVER be NULL (blank)!' },
      { term: 'Candidate Key & Alternate Key', meaning: 'CANDIDATE KEYS are ALL minimal columns eligible to identify rows uniquely (e.g., Student_ID, NIN, Email); after picking one as Primary Key, all leftover unused candidates become ALTERNATE KEYS!' },
      { term: 'Composite Key', meaning: 'Primary Key formed by combining TWO OR MORE columns together because neither alone is unique (e.g., Student_ID + Subject_ID in a Grades table!).' },
      { term: 'Foreign Key (FK)', meaning: 'Column inside a child table referencing the Primary Key of a parent table (e.g., Dept_ID inside STUDENTS matching Dept_ID inside DEPARTMENTS) to link tables cleanly.' },
      { term: 'Referential Integrity', meaning: 'Ironclad DBMS rule ensuring a Foreign Key MUST either match an existing parent Primary Key (no orphan fake Dept_ID "D99"!) or be permitted NULL.' },
    ],
    formulas: [
      { label: 'Key Selection Equation', expression: 'Super Keys  ⊇  Minimal Candidate Keys  =  { 1 Chosen Primary Key } + { Alternate Keys }', notes: 'Candidate keys must be BOTH Unique AND Minimal (no redundant extra columns attached!).' },
      { label: 'Primary Key Non-Negotiables', expression: 'Primary Key  ==>  1) 100% UNIQUE across all rows   AND   2) STRICTLY NOT NULL!', notes: 'Wait: Surname or DOB can repeat across twins/cousins, so NEVER make Surname a Primary Key!' },
    ],
    sections: [
      {
        heading: 'Choosing Candidate, Primary, Alternate & Composite Keys Wisely',
        paragraphs: [
          'Suppose a Nigerian bank CUSTOMERS table holds (Customer_ID, BVN, NIN, Email, Full_Name, State). Multiple columns uniquely distinguish customers: Customer_ID, BVN, NIN, and Email are all Candidate Keys! Because BVN or Email might be temporarily missing for a minor savings account or change later, good DBAs pick Customer_ID (system auto-incrementing ID) as the permanent Primary Key—leaving BVN, NIN, and Email as Alternate Keys (guarded with UNIQUE constraints).',
          'In junction tables connecting Many-to-Many links like ENROLMENT(Student_ID, Subject_ID, Term, Score), neither Student_ID alone (one student takes 9 subjects!) nor Subject_ID alone (400 students take English!) is unique. Together, (Student_ID, Subject_ID) form a tight Composite Key!',
        ],
      },
      {
        heading: 'Enforcing Clean Relationships via Foreign Keys & Referential Integrity',
        paragraphs: [
          'Foreign Keys weld normalized tables safely together: while a Primary Key stays strictly unique in its own table, a Foreign Key inside a child table CAN repeat many times (50 students share Dept_ID = "SCI"!) yet CANNOT invent bogus codes that do not exist inside the parent table ("Referential Integrity").',
          'Smart schemas specify exact deletion behavior cleanly: ON DELETE RESTRICT blocks deleting Department "SCI" while 50 students still belong to it (preventing accidental orphan records!), whereas ON DELETE CASCADE automatically deletes temporary order line-items if an unconfirmed shopping cart is deleted.',
        ],
      },
    ],
    typesList: [
      { name: 'Super Key vs Candidate Key', description: 'Super key may contain extra non-essential fields like (Student_ID, ShoeSize); Candidate strips down to minimal uniqueness (Student_ID).', example: 'Every Candidate Key is a Super Key, not vice-versa!' },
      { name: 'Surrogate vs Natural Keys', description: 'Surrogate = synthetic auto-number (ID 1, 2, 3); Natural = real domain code (ISBN, Chassis VIN, PassportNo).', example: 'Surrogate auto-IDs never break when a user changes email or phone!' },
      { name: 'Foreign Key Delete Actions', description: 'RESTRICT (block parent delete if children exist), SET NULL, or CASCADE (delete dependent children automatically).', example: 'Banks ALWAYS keep RESTRICT on Accounts so nobody deletes a customer with active transactions!' },
    ],
    characteristics: [
      'A table has AT MOST ONE Primary Key, yet may contain MULTIPLE Foreign Keys and MULTIPLE Alternate Keys.',
      'Primary Key fields NEVER permit NULL values or duplicate rows.',
      'Foreign Keys MAY repeat values freely (representing the "Many" side of 1:M) and link directly to a parent PK.',
      'Indexing Primary and Foreign Keys accelerates SELECT and JOIN queries exponentially.',
    ],
    advantages: [
      'Eliminates duplicate record confusion cleanly even when thousands share identical names.',
      'Referential Integrity blocks orphan child rows pointing to nonexistent departments or deleted customers.',
      'Alternate Key UNIQUE constraints stop duplicate NIN or duplicate email registrations automatically.',
    ],
    disadvantages: [
      'Badly chosen natural Primary Keys (e.g., Email or Phone Number) break child links painfully whenever people switch numbers!',
      'Using ON DELETE CASCADE carelessly can wipe vast chains of historical invoices from one accidental click.',
      'Checking Foreign Key constraints adds tiny overhead during huge multi-million-row bulk imports.',
    ],
    table: {
      title: 'Six Database Key Types Compared',
      headers: ['Key Type', 'Uniqueness Rule', 'NULL Allowed?', 'Concrete Example (Staff Table)'],
      rows: [
        ['Primary Key', 'Strictly Unique per row', 'NO (NOT NULL)', 'Staff_ID (Chosen main key)'],
        ['Candidate Key', 'Minimal unique identifier', 'No (ideal)', 'Staff_ID, Email, NIN (all eligible!)'],
        ['Alternate Key', 'Unique candidate NOT chosen as PK', 'Optional unique', 'Email, NIN (once Staff_ID is picked)'],
        ['Composite Key', '2+ columns unique combined', 'NO in any component', '(Staff_ID, Month_Year) in Payroll'],
        ['Foreign Key', 'Duplicates ALLOWED!', 'Optional (unless NOT NULL)', 'Dept_ID linking to DEPARTMENTS PK'],
      ],
    },
    diagram: {
      title: 'Candidate Keys -> Primary/Alternate + Foreign Key Integrity',
      ascii:
        '  EMPLOYEES Table [Candidates: Emp_ID, NIN, Email]\n' +
        '  ├── PK: Emp_ID (Unique, NOT NULL)\n' +
        '  ├── Alternate Keys: NIN, Email\n' +
        '  └── FK: Dept_Code ─────────┐\n' +
        '                             │ Referential Integrity: MUST exist in Parent!\n' +
        '                             ▼\n' +
        '  DEPARTMENTS Table [PK: Dept_Code, Dept_Name]  (Blocks bogus Dept_Code=\'ZZ9\'!)',
      description: 'Referential Integrity refuses any child row pointing to a non-existent parent key.',
    },
    workedExamples: [
      {
        problem: 'In a school vehicle log FLEET(Vehicle_ID, Plate_No, Chassis_No, Driver_ID, Model): classify Vehicle_ID, Plate_No, Chassis_No, and Driver_ID (which links to DRIVERS table). Explain why Model cannot be a Candidate Key.',
        steps: [
          'Candidate Keys: Vehicle_ID, Plate_No, and Chassis_No (all three uniquely identify each individual bus!).',
          'If Vehicle_ID is selected as Primary Key, then Plate_No and Chassis_No automatically become Alternate Keys.',
          'Driver_ID is a Foreign Key referencing DRIVERS(Driver_ID).',
          'Model (e.g., "Toyota Coaster") repeats across multiple school buses, so it is non-unique and CANNOT be a Candidate Key!',
        ],
        answer: 'PK: Vehicle_ID; Alternate Keys: Plate_No, Chassis_No; FK: Driver_ID; Model repeats across vehicles so is non-unique.',
      },
      {
        problem: 'What happens under strict Referential Integrity if a clerk tries to (a) assign Student 109 to Dept_Code "LAW" when "LAW" does not exist in DEPARTMENTS, or (b) delete Dept_Code "SCI" while 80 students still carry Dept_Code = "SCI"?',
        steps: [
          '(a) DBMS rejects the INSERT/UPDATE immediately with a Foreign Key constraint error (no matching parent PK "LAW").',
          '(b) Under default ON DELETE RESTRICT, DBMS blocks deleting "SCI" until those 80 student records are cleanly reassigned or archived first—preventing 80 broken orphan rows!',
        ],
        answer: 'Both actions are safely rejected by Referential Integrity to prevent bogus department codes and orphan records.',
      },
    ],
    keyPoints: [
      'A Primary Key uniquely identifies every row and strictly forbids NULL or duplicate entries.',
      'Candidate Keys cover all minimal unique attributes; leftover unused candidates become Alternate Keys.',
      'Composite Keys combine two or more columns whenever a single column fails uniqueness alone.',
      'Foreign Keys implement table links by pointing to a parent table’s Primary Key.',
      'Referential Integrity prevents orphan child records and invalid nonexistent Foreign Key entries.',
    ],
    topicSummary:
      'Selecting resilient Primary, Alternate, Composite, and Foreign Keys under strict Referential Integrity guarantees unique identification and linked data consistency.',
    practiceQuestions: [
      { question: 'State the two strict rules every Primary Key column must satisfy.', answer: 'Every value must be strictly UNIQUE across all rows, and NO value may ever be NULL (empty).', explanation: 'Guarantees deterministic row lookup.' },
      { question: 'Distinguish between a Candidate Key and an Alternate Key.', answer: 'All minimal unique columns are Candidate Keys; after choosing one as the Primary Key, the remaining unused candidates are Alternate Keys.', explanation: 'Often guarded via UNIQUE indexes.' },
      { question: 'Explain a Composite Key and give an original table example where one is essential.', answer: 'A Primary Key formed by combining 2+ columns; e.g., (Order_ID, Product_ID) inside an ORDER_ITEMS table since orders hold multiple products.', explanation: 'Neither column alone guarantees uniqueness.' },
      { question: 'Why can a Foreign Key column contain duplicate repeated values while a Primary Key cannot?', answer: 'Because many child records commonly belong to one parent (e.g., 45 students share Dept_ID = "ENG" in a 1:M relationship).', explanation: 'Duplicates on the "Many" side enable relational linking.' },
      { question: 'Define Referential Integrity in plain database terms.', answer: 'Constraint ensuring every non-null Foreign Key value in a child table MUST match an existing Primary Key value in its parent table.', explanation: 'Stops orphan records and typos.' },
      { question: 'Give one reason why an auto-generated Student_ID makes a better Primary Key than Phone_Number.', answer: 'People frequently lose SIM cards, change phone numbers, or share family phones—never breaking surrogate numeric IDs.', explanation: 'Primary Keys should stay stable forever.' },
    ],
  },
  {
    id: 'sss-data-proc-t2-s5',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Second Term',
    order: 13,
    title: 'Computer Networks & Topologies',
    summary:
      'LAN, MAN, WAN, and PAN scopes, Peer-to-Peer vs Client-Server architectures, physical vs logical Network Topologies (Star, Bus, Ring, Mesh), wired UTP Cat6/Fibre vs Wi-Fi/5G media, and core hardware (Switch, Router, Modem, NIC).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every JAMB CBT exam hall running 250 connected workstations smoothly against one central question server runs on a meticulously wired Local Area Network (LAN)! Understanding how Switches, Routers, Star vs Bus topologies, Twisted-Pair cables vs Fibre Optics, and Client-Server servers operate keeps school labs fast, affordable, and fault-tolerant.',
    definitions: [
      { term: 'PAN, LAN, MAN & WAN', meaning: 'PAN (Personal—Bluetooth earbuds ~10 m); LAN (Local—one school/office building); MAN (Metropolitan—city-wide bank branches); WAN (Wide—country/global Internet linking continents!).' },
      { term: 'Network Topology', meaning: 'Geometric arrangement showing how nodes and cables connect physically or pass data logically (Star, Bus, Ring, Mesh, Hybrid).' },
      { term: 'Switch vs Router', meaning: 'A SWITCH connects computers inside ONE local LAN using MAC addresses efficiently; a ROUTER links DIFFERENT networks together (your school LAN <-> ISP WAN Internet) using IP addresses!' },
      { term: 'Client-Server vs Peer-to-Peer (P2P)', meaning: 'Client-Server dedicates central servers storing files/logins for client PCs (scalable & secure); P2P lets equal computers share files/printers directly without a central server (cheap for tiny 3-PC shops).' },
      { term: 'UTP Ethernet vs Optical Fibre', meaning: 'UTP (Cat6 copper) transmits electrical pulses up to ~100 m cheaply inside rooms; Optical Fibre shoots light pulses along glass strands over kilometres immune to lightning/EMI!' },
    ],
    formulas: [
      { label: 'Full Mesh Cable Count Formula', expression: 'Cables Needed in Full Mesh of n Nodes = n(n − 1) / 2', notes: 'Wait: for just 10 PCs, Full Mesh demands 10×9/2 = 45 cables—too costly for whole LANs, great for core backbone routers!' },
      { label: 'Bandwidth vs Throughput Reminder', expression: 'Bandwidth = Maximum theoretical capacity (Mbps/Gbps)  │  Latency = Ping delay (ms)', notes: 'Glass fibre leads BOTH ultra-high Gbps bandwidth AND ultra-low latency!' },
    ],
    sections: [
      {
        heading: 'Network Scopes & Client-Server Hardware Roles',
        paragraphs: [
          'Computer networks scale from tiny Bluetooth PANs (phone-to-smartwatch) up through fast school/hospital LANs, city MAN rings, and global WAN networks tied together by undersea fibre cables. Inside every connected laptop sits a Network Interface Card (NIC) carrying a permanent factory 48-bit MAC address alongside dynamic software IP addresses.',
          'Avoid confusing basic lab boxes: an old Hub broadcasts incoming packets blindly out EVERY port causing collisions; a modern Switch learns exact MAC ports and forwards traffic strictly to the intended PC; and a Router reads IP routing tables to gateway packets cleanly onto the Internet.',
        ],
      },
      {
        heading: 'Comparing Physical Topologies (Star, Bus, Ring, Mesh)',
        paragraphs: [
          'Older coax Bus networks hung every PC onto ONE single backbone cable—if a terminator fell off or one cable snapped, the ENTIRE office went dead! Classic Ring networks passed a circulating token round a closed loop so any broken station broke the ring unless dual-ringed.',
          'Today’s ubiquitous Star Topology plugs every desktop cleanly via Cat6 UTP cable straight into a central Gigabit Switch: if student PC #14 trips on its cord, all 249 other CBT exam stations continue uninterrupted! For ultra-critical bank core backbones where downtime costs millions, partial/full Mesh links guarantee zero single-cable blackouts.',
        ],
      },
    ],
    typesList: [
      { name: 'Physical Topologies', description: 'Star (central switch—modern LAN king), Bus (shared coax line), Ring (closed token circle), Mesh (redundant multi-paths), Tree/Hybrid.', example: 'Schools run Star labs joined via Fibre uplinks (Tree/Hybrid!).' },
      { name: 'Transmission Media', description: 'Twisted Pair (Cat5e/Cat6 RJ45), Coaxial (TV/legacy), Optical Fibre (high-speed backbone), Wireless (Wi-Fi, 4G/5G, Satellite).', example: 'Fibre ignores electromagnetic interference near generators!' },
      { name: 'Connectivity Hardware', description: 'NIC, Switch, Router, Wireless Access Point (AP), Modem (Modulator-Demodulator).', example: 'Home ISP boxes combine Modem + Router + Switch + Wi-Fi AP inside one unit!' },
    ],
    characteristics: [
      'Cat6 copper Ethernet spans ~100 m max cleanly before needing a Switch or Fibre repeater.',
      'Star topology isolates single cable faults completely, yet makes the central Switch a single point of failure.',
      'Full Mesh delivers maximum fault tolerance at steepest cable cost n(n−1)/2.',
      'Client-Server networks centralize password authentication and daily backups far better than Peer-to-Peer.',
    ],
    advantages: [
      'Hardware & software sharing lets 40 lab computers share one heavy laser printer and licensed DB server.',
      'Star networks make adding or replacing student computers plug-and-play without halting the lab.',
      'Optical Fibre delivers multi-gigabit immunity against electrical surges and eavesdropping.',
    ],
    disadvantages: [
      'If the central Star Switch loses power or fries, every PC connected to that switch disconnects.',
      'Unsecured open Wi-Fi lets nearby strangers sniff unencrypted passwords or hog school bandwidth.',
      'Fibre termination requires specialized fusion-splicing tools compared with simple RJ45 crimping.',
    ],
    table: {
      title: 'Classic Network Topologies Comparison',
      headers: ['Topology', 'Core Structure', 'Main Strength', 'Primary Weakness'],
      rows: [
        ['Star (Modern LAN)', 'All nodes wire to a central Switch', 'Single broken cable affects 1 PC only; easy faults', 'Central Switch failure halts that star group'],
        ['Bus (Legacy)', 'All nodes tap one shared backbone cable', 'Minimal cable length & cheap setup', 'Backbone break kills entire network; high collisions'],
        ['Ring', 'Closed loop node-to-node chain', 'Orderly collision-free traffic under heavy load', 'Single node/cable break stalls loop (unless dual ring)'],
        ['Mesh', 'Every node links multiple/all peers', 'Ultra-resilient zero single-path downtime', 'Expensive cabling n(n−1)/2 & complex wiring'],
      ],
    },
    diagram: {
      title: 'Star CBT Lab Topology Linked to Router & Internet WAN',
      ascii:
        '       [PC 1]       [PC 2]                  [Local Exam Server]\n' +
        '          \\           │                          /\n' +
        '           ──▶ [CENTRAL LAB SWITCH (Star)] ◀────\n' +
        '          /           │                          \\\n' +
        '       [PC 3]      [Printer]                 [ROUTER] ──▶ [ISP / WAN Internet]',
      description: 'Switches join local lab nodes cleanly in a Star while Routers bridge the local LAN outward to WAN/Internet networks.',
    },
    workedExamples: [
      {
        problem: 'A school principal plans to wire 32 desktop computers inside one CBT lab plus 1 central server. Recommend the ideal Topology, Network Scope, Cable Type, and Core Connecting Box—and calculate how many cables a Full Mesh alternative would sadly require!',
        steps: [
          'Recommended Topology: Star Topology (easy troubleshooting; one broken cord won’t crash 31 other candidates!).',
          'Network Scope: LAN (Local Area Network).',
          'Cable & Hardware: Cat6 UTP cables with RJ45 plugs wired into a 48-port Gigabit Switch (plus Router if accessing Internet).',
          'Full Mesh Comparison (33 total nodes): 33 × (33 − 1) / 2 = 33 × 32 / 2 = 528 cables (impractical vs 33 clean Star cables!).',
        ],
        answer: 'Star LAN using Cat6 UTP + 48-port Switch (33 cables vs an absurd 528 cables in Full Mesh).',
      },
      {
        problem: 'Contrast a Network Switch against a Router cleanly.',
        steps: [
          'Switch: Operates inside ONE single LAN (Layer 2), reads MAC hardware addresses, and connects PCs/printers locally.',
          'Router: Operates BETWEEN multiple distinct networks (Layer 3), reads IP addresses, chooses optimal internet paths, and handles NAT/firewall traffic to the WAN.',
        ],
        answer: 'Switch connects devices within a local LAN via MAC addresses; Router forwards packets across distinct networks/Internet via IP addresses.',
      },
    ],
    keyPoints: [
      'Networks classify by physical reach: PAN (meters), LAN (building), MAN (city), and WAN (global).',
      'Star topology uses a central Switch to isolate faulty cables and dominate modern office/school LANs.',
      'Bus and Ring topologies offer historical or niche models yet break entirely on single backbone faults.',
      'Switches manage internal LAN MAC traffic; Routers bridge separate IP networks across ISPs and WANs.',
      'Optical Fibre beats copper UTP across long kilometres and high-EMI generator environments.',
    ],
    topicSummary:
      'Selecting appropriate network scopes, Star cabling, Switches/Routers, and copper/fibre media powers fast, reliable local and wide-area connectivity.',
    practiceQuestions: [
      { question: 'Arrange PAN, WAN, LAN, and MAN from SMALLEST to LARGEST geographic coverage.', answer: 'PAN -> LAN -> MAN -> WAN.', explanation: 'Personal meters -> Local building -> Metro city -> Wide world.' },
      { question: 'Why has Star topology replaced Bus topology in modern Nigerian school computer labs?', answer: 'In a Star LAN, one cut cable disconnects only that single computer without crashing the entire lab, and faults are trivial to isolate at the central switch.', explanation: 'Bus backbones fail wholly on one break.' },
      { question: 'How many direct point-to-point cables does a Full Mesh network of 8 servers require?', answer: '28 cables.', explanation: '8 × (8 − 1) / 2 = 56 / 2 = 28.' },
      { question: 'State one clear functional difference between a Hub and a Switch.', answer: 'A Hub broadcasts incoming packets blindly to every connected port (wasting bandwidth/security), whereas a Switch forwards packets strictly to the target destination MAC port.', explanation: 'Switches dramatically reduce collisions.' },
      { question: 'Give two reasons why Optical Fibre is chosen over copper UTP for linking campus buildings 500 metres apart.', answer: 'Copper UTP weakens past ~100 m and picks up lightning/electrical interference, whereas glass Fibre carries light cleanly for kilometres immune to EMI.', explanation: 'Fibre also delivers far higher bandwidth.' },
      { question: 'Contrast Peer-to-Peer against Client-Server networks on security and scalability.', answer: 'Client-Server centralizes logins, file storage, and backups reliably for 100s of users; P2P lacks central control and suits only tiny <10-PC workgroups.', explanation: 'Corporate banks/schools strictly use Client-Server.' },
    ],
  },
  {
    id: 'sss-data-proc-t2-s6',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Second Term',
    order: 14,
    title: 'Internet Protocols & Cloud Services',
    summary:
      'Internet vs World Wide Web (WWW), TCP/IP suite, HTTP vs HTTPS encryption, DNS phonebook resolution, IPv4 vs IPv6 addressing, Email protocols (SMTP/IMAP), and Cloud Computing tiers (IaaS, PaaS, SaaS).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Opening "https://waecdirect.org" on an Android phone triggers an astonishing sub-second relay across continents: DNS translates text names into numeric IP addresses, TCP chops data reliably into numbered packets, TLS/HTTPS locks credit cards inside encryption, and Cloud servers deliver elastic apps without schools buying million-naira server racks!',
    definitions: [
      { term: 'Internet vs World Wide Web (WWW)', meaning: 'The INTERNET is the massive global physical network-of-networks carrying packets; the WORLD WIDE WEB (WWW) is just ONE service running over the Internet built from linked HTTP/HTTPS webpages!' },
      { term: 'TCP/IP Protocol Suite', meaning: 'Foundational communication rules of the Internet: IP handles addressing and routing packets to destinations, while TCP splits messages cleanly into numbered packets and guarantees error-free reassembly!' },
      { term: 'DNS (Domain Name System)', meaning: 'The Internet’s automated phonebook translating human domain names (google.com, nibss-plc.com.ng) into numeric IP addresses (like 142.250.190.78) computers actually route!' },
      { term: 'HTTP vs HTTPS', meaning: 'HTTP sends web pages in readable plain text vulnerable to Wi-Fi snooping; HTTPS wraps traffic inside TLS/SSL encryption (browser padlock!) safeguarding bank PINs and passwords.' },
      { term: 'Cloud Computing (IaaS, PaaS, SaaS)', meaning: 'Renting remote on-demand computing over the Internet: SaaS = ready apps (Google Docs/Gmail); PaaS = developer app hosting (Vercel/Render/Heroku); IaaS = raw virtual servers/storage (AWS EC2, Google Cloud).' },
    ],
    formulas: [
      { label: 'Anatomy of a Standard Web URL', expression: 'https://   www.school.edu.ng   /portal/results.html\n [Scheme]   [Domain Hostname]      [Resource Path]', notes: '.ng = Nigeria country code; .edu.ng = Nigerian academic institution; .gov.ng = government!' },
      { label: 'IPv4 vs IPv6 Bit Sizes', expression: 'IPv4 = 32 bits (~4.3 billion addresses, e.g., 192.168.1.1) [EXHAUSTED!]\nIPv6 = 128 bits (~3.4 × 10³⁸ addresses in Hex, e.g., 2001:0db8::1)', notes: 'IPv6 eliminates global IP scarcity permanently for billions of IoT phones and sensors!' },
    ],
    sections: [
      {
        heading: 'How Packets, DNS, HTTP/HTTPS & Email Protocols Travel',
        paragraphs: [
          'Human brains remember "jamb.gov.ng" effortlessly while Routers navigate solely by IP addresses. Every click checks local cache and queries a DNS server to fetch the matching IP, establishes a reliable TCP connection, and requests files via HTTPS. Meanwhile, email uses separate specialized protocols: SMTP pushes outgoing messages toward destination servers, while IMAP syncs incoming inboxes neatly across phones and laptops (unlike older POP3 which downloaded and deleted off servers).',
          'Never log into banking portals or exam registrations over plain "http://" without the padlock "https://": anyone sharing public café or hotel Wi-Fi could intercept plaintext usernames cleanly using simple packet-sniffing tools!',
        ],
      },
      {
        heading: 'Cloud Computing Models & Trade-Offs in Practice',
        paragraphs: [
          'Buying, cooling, and repairing physical servers inside an office generator-room strains startup budgets. Cloud Computing turns capital hardware expenses into flexible pay-as-you-go internet utilities spanning three clean tiers: SaaS (Software as a Service—Google Workspace, Zoom, Paystack dashboards used straight in browsers), PaaS (Platform as a Service—developers deploy Python/Node apps without patching Linux servers), and IaaS (Infrastructure as a Service—cloud virtual machines and S3 storage buckets).',
          'While cloud hosting delivers instant scaling and automated global backups, Nigerian businesses still balance monthly subscription costs, data bandwidth usage, and strict local data-residency privacy rules.',
        ],
      },
    ],
    typesList: [
      { name: 'Essential Internet Protocols', description: 'TCP/IP (transport/routing), HTTP/HTTPS (web pages), DNS (name->IP), FTP/SFTP (file transfer), SMTP/IMAP (email).', example: 'Mnemonic: SMTP = "Send Mail To People"; IMAP reads across multiple devices!' },
      { name: 'Cloud Service Layers ("Pizza-as-a-Service")', description: 'IaaS (rent virtual server/storage), PaaS (rent app runtime), SaaS (use ready software).', example: 'Gmail = SaaS; Google App Engine = PaaS; AWS EC2 / Azure VMs = IaaS.' },
      { name: 'Cloud Deployment Types', description: 'Public Cloud (AWS/Azure/GCP shared infra), Private Cloud (bank-owned dedicated DC), Hybrid Cloud.', example: 'Banks store confidential core ledgers privately while burst-hosting marketing websites publicly.' },
    ],
    characteristics: [
      'Internet ≠ World Wide Web: Email, VoIP, FTP, and gaming also run over the Internet outside WWW pages.',
      'HTTPS combines HTTP with TLS/SSL encryption to protect privacy and verify authentic website certificates.',
      'DNS maps memorable domains cleanly onto numeric IPv4/IPv6 machine addresses.',
      'IPv4 uses four decimal octets 0–255 separated by dots (e.g., 197.210.10.5); IPv6 uses 8 Hex groups separated by colons.',
    ],
    advantages: [
      'Cloud SaaS/IaaS scales instantaneously from 50 users to 50,000 exam candidates without buying servers upfront.',
      'HTTPS protects online fintech transactions, e-commerce cards, and school portals from tampering.',
      'Global synchronization lets students access Google Docs or cloud folders smoothly from any phone or lab PC.',
    ],
    disadvantages: [
      'Total cloud dependence halts work completely whenever telecom internet links drop or ISP data finishes.',
      'Foreign dollar-billed cloud subscriptions fluctuate unpredictably with foreign exchange rates.',
      'Misconfigured public cloud buckets can expose millions of customer records to the entire internet.',
    ],
    table: {
      title: 'Key Internet Protocols & Cloud Tiers Reference',
      headers: ['Protocol / Tier', 'Full Meaning / Scope', 'Core Function / Concrete Example'],
      rows: [
        ['TCP / IP', 'Transmission Control / Internet Protocol', 'Packetizes, routes & guarantees reliable internet delivery'],
        ['DNS', 'Domain Name System', 'Converts domain strings (google.com) -> IP address'],
        ['HTTPS', 'Hypertext Transfer Protocol Secure', 'Encrypted web communication safeguarding banking/logins'],
        ['SMTP / IMAP', 'Simple Mail Transfer / Internet Mail Access', 'SMTP sends outgoing email; IMAP syncs incoming folders'],
        ['SaaS / PaaS / IaaS', 'Software / Platform / Infrastructure as a Service', 'Gmail (SaaS) / Firebase-Heroku (PaaS) / AWS VMs (IaaS)'],
      ],
    },
    diagram: {
      title: 'What Happens When You Open https://waecdirect.org',
      ascii:
        '[Phone Browser] ──(1. DNS Lookup?)──▶ [DNS Server: "197.x.x.x"]\n' +
        '      │\n' +
        '      └──(2. TCP + TLS HTTPS Padlock Request)──▶ [Cloud Web Server]\n' +
        '      ◀──(3. Encrypted HTML/CSS/Result Packets)──┘',
      description: 'DNS resolves the hostname first before an encrypted TCP/HTTPS tunnel safely carries webpage packets.',
    },
    workedExamples: [
      {
        problem: 'Distinguish cleanly between (a) Internet and World Wide Web, (b) HTTP and HTTPS, and (c) IPv4 and IPv6.',
        steps: [
          '(a) Internet is the physical global infrastructure of interconnected routers, fibre cables, and servers; WWW is the hyperlinked collection of web documents served over it.',
          '(b) HTTP transfers web data in plaintext; HTTPS encrypts traffic with TLS/SSL preventing Wi-Fi eavesdropping and verifying identity.',
          '(c) IPv4 uses 32-bit dotted decimals (~4.3 billion limit); IPv6 uses 128-bit colons-separated hex providing virtually unlimited addresses.',
        ],
        answer: 'Internet=hardware highway, WWW=web service; HTTPS encrypts HTTP via TLS; IPv6 expands 32-bit IPv4 to 128-bit.',
      },
      {
        problem: 'Classify each tool strictly as IaaS, PaaS, or SaaS: (1) Microsoft 365 Word Online, (2) Renting raw Linux Ubuntu Virtual Machines on AWS EC2, (3) Deploying a Python/Node web app cleanly onto Google App Engine without managing OS patches.',
        steps: [
          '(1) MS 365 Word Online -> SaaS (finished user software accessed in browser).',
          '(2) AWS EC2 Virtual Machine -> IaaS (raw virtual computing hardware/infrastructure).',
          '(3) Google App Engine -> PaaS (managed runtime platform for developers).',
        ],
        answer: '(1) SaaS, (2) IaaS, (3) PaaS.',
      },
    ],
    keyPoints: [
      'The Internet is the global physical network; the World Wide Web is one service running over HTTP/HTTPS.',
      'TCP guarantees complete ordered packet arrival while IP handles routing addresses across networks.',
      'DNS resolves human names into IP numbers; HTTPS encrypts browser traffic against interception.',
      'SMTP sends outgoing email cleanly while IMAP syncs inboxes across multiple devices.',
      'Cloud Computing delivers flexible online computing across IaaS (hardware), PaaS (platforms), and SaaS (apps).',
    ],
    topicSummary:
      'Understanding DNS, TCP/IP, HTTPS, email protocols, IPv4/IPv6 addressing, and IaaS/PaaS/SaaS cloud services demystifies modern online systems.',
    practiceQuestions: [
      { question: 'Why is saying "the Internet and the World Wide Web are identical" technically incorrect?', answer: 'The Internet is the global network of connected computers and cables, whereas the WWW is just one application running atop it (alongside Email, FTP, VoIP, etc.).', explanation: 'Infrastructure vs service.' },
      { question: 'Explain the exact role played by DNS whenever you visit a website.', answer: 'DNS acts like a directory translating memorable text domain names (e.g., jamB.gov.ng) into numeric IP addresses routers need.', explanation: 'Eliminates memorizing 12-digit numbers.' },
      { question: 'Which email protocol sends messages OUT from your app, and which syncs your inbox cleanly across phone and laptop?', answer: 'SMTP sends outgoing mail; IMAP synchronizes incoming folders across devices.', explanation: 'Older POP3 typically pulls copies onto one machine.' },
      { question: 'Why did engineers introduce 128-bit IPv6 to replace 32-bit IPv4?', answer: 'IPv4 offers only ~4.3 billion unique addresses—exhausted by smartphones and IoT sensors—whereas 128-bit IPv6 supplies virtually unlimited addresses.', explanation: 'Uses colon-separated hexadecimal notation.' },
      { question: 'Explain why entering bank passwords over HTTP (without the S padlock) on café Wi-Fi is unsafe.', answer: 'Plain HTTP transmits keystrokes and cookies unencrypted so nearby sniffers on shared Wi-Fi can read them directly.', explanation: 'HTTPS encrypts every byte end-to-end.' },
      { question: 'Give one school example each of SaaS and IaaS.', answer: 'SaaS: Google Classroom / Docs; IaaS: Renting virtual cloud storage servers on AWS/Azure to host school portals.', explanation: 'SaaS for ready users; IaaS for IT admins.' },
    ],
  },
  {
    id: 'sss-data-proc-t2-s7',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Second Term',
    order: 15,
    title: 'Web Design Basics (HTML/CSS)',
    summary:
      'Clean separation of HTML5 semantic structure, CSS3 visual presentation, and JavaScript interactivity; essential HTML tags (headings, lists, links, images, forms, tables); CSS Box Model (Content/Padding/Border/Margin) & Responsive design.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Every website from Wikipedia and WAEC portals to modern React banking dashboards renders inside browsers using three foundational web languages: HTML constructs the structural skeleton, CSS paints colours, typography, and layouts, and JavaScript brings interactive buttons and calculations alive! Writing semantic HTML5 and understanding the CSS Box Model builds clean pages that shine on both 24-inch monitors and 6-inch Android phones.',
    definitions: [
      { term: 'HTML (HyperText Markup Language)', meaning: 'Standard markup language organizing webpage content structure using semantic tags like <h1>, <p>, <a href="...">, <img>, <ul>, <table>, and <form>.' },
      { term: 'CSS (Cascading Style Sheets)', meaning: 'Styling language controlling visual presentation—colours, fonts, spacing, borders, Flexbox/Grid layouts, and responsive mobile media queries.' },
      { term: 'Semantic HTML5 Tags', meaning: 'Meaningful structural tags (<header>, <nav>, <main>, <article>, <footer>) replacing generic empty <div> boxes so blind screen-readers and Google search engines understand page layout!' },
      { term: 'The CSS Box Model', meaning: 'Every HTML element renders as four nested rectangular layers from inside out: Content -> Padding (inner cushion) -> Border -> Margin (outer space separating neighbours)!' },
      { term: 'Responsive Web Design', meaning: 'Building websites with fluid % widths, Flexbox/Grid, and CSS @media rules so content reflows neatly across phones, tablets, and desktops without awkward horizontal scrolling.' },
    ],
    formulas: [
      { label: 'Core Web Trio Clean Separation', expression: 'HTML = Structure & Meaning (Skeleton)  │  CSS = Visual Style & Layout (Skin)  │  JS = Behaviour (Brain)', notes: 'Keep styling inside external style.css rather than cluttering HTML tags with inline styles!' },
      { label: 'Standard HTML Anchor & Image Syntax', expression: '<a href="https://waec.org.ng" target="_blank">Check Results</a>\n<img src="crest.png" alt="School Crest Logo">', notes: 'ALWAYS include alt="..." on <img> for blind screen-reader accessibility and broken-image clarity!' },
    ],
    sections: [
      {
        heading: 'Structuring Clean HTML5 Documents & Forms',
        paragraphs: [
          'Every valid HTML5 document starts with <!DOCTYPE html> wrapping <html>, an invisible <head> (holding page <title>, UTF-8 charset, responsive viewport meta tag, and <link rel="stylesheet" href="style.css">), and a visible <body> containing user content. Organize titles cleanly with ONE main <h1> followed sequentially by <h2> and <h3>—never pick heading sizes solely because you like big text!',
          'Interactive portals capture student data cleanly using <form> paired with <label>, <input type="text|email|password|number">, and <button type="submit"> alongside clear accessibility attributes (`alt` text on images, `label for` linking names to inputs).',
        ],
      },
      {
        heading: 'Styling Layouts with CSS Selectors, Specificity & Box Model',
        paragraphs: [
          'CSS selects elements cleanly by tag (`p { ... }`), reusable class (`.card { ... }`), or unique ID (`#header { ... }`). Linking ONE shared external stylesheet (`style.css`) lets a web designer switch an entire 40-page school portal from blue to green in one single line edit—just like Slide Master in PowerPoint!',
          'Mastering the CSS Box Model eliminates cramped layouts: Padding adds breathing room INSIDE a button’s border, Border frames the box edge, and Margin pushes neighbouring cards cleanly apart outside the border. Combined with Responsive viewport tags and Flexbox/Grid, pages adapt cleanly down to budget Android screens.',
        ],
      },
    ],
    typesList: [
      { name: 'HTML Lists & Tables', description: '<ul> (unordered bullet list), <ol> (ordered 1-2-3 list), <table> with <tr> (row), <th> (header cell), <td> (data cell).', example: 'Use <table> purely for tabular datasets—never for whole page grid layouts!' },
      { name: 'Three Ways to Apply CSS', description: 'External .css stylesheet (BEST practice!), Internal <style> in head, Inline style="" attribute (avoid!).', example: 'External CSS gets cached once by browsers and cuts mobile data cost!' },
      { name: 'CSS Layout Engines', description: 'Flexbox (1D rows or columns—navbars, cards) and CSS Grid (2D dashboards and galleries).', example: 'display: flex; gap: 16px; aligns nav buttons effortlessly.' },
    ],
    characteristics: [
      'HTML is a markup language (not a programming language with loops/logic—JavaScript adds logic!).',
      'Most HTML tags come in opening/closing pairs (<p>...</p>), while void tags (<img>, <br>, <hr>, <input>) self-close.',
      'Class selectors (.) style multiple similar elements cleanly; ID selectors (#) target one unique element.',
      'Adding `<meta name="viewport" content="width=device-width, initial-scale=1">` prevents tiny zoomed-out mobile text!',
    ],
    advantages: [
      'External CSS styling keeps code clean, reusable across dozens of pages, and fast via browser caching.',
      'Semantic HTML5 improves accessibility for visually impaired students using screen readers AND boosts Google SEO.',
      'Open web standards run everywhere across Windows, Mac, Android, and Linux browsers free of royalties.',
    ],
    disadvantages: [
      'Static plain HTML/CSS sites alone cannot store user logins or bank records persistently without JavaScript + Backend/DB.',
      'Forgetting alt attributes, labels, or mobile viewport rules shuts out blind and smartphone users.',
      'Complex CSS cascade specificity conflicts confuse beginners mixing inline styles with external sheets.',
    ],
    table: {
      title: 'Essential HTML5 Elements & CSS Box Model Layers',
      headers: ['Tag / CSS Layer', 'Exact Meaning', 'Practical Usage Example'],
      rows: [
        ['<h1> ... <h6>', 'Six hierarchical section headings', '<h1>School Portal</h1> -> <h2>Admissions</h2>'],
        ['<a href="...">', 'Hyperlink anchor to page/URL', '<a href="fees.html">Pay Fees</a>'],
        ['<img src="" alt="">', 'Embeds image + text fallback', '<img src="lab.jpg" alt="Students in CBT Lab">'],
        ['Padding (CSS)', 'Inner cushion between text & border', 'padding: 12px 20px; gives comfortable button space'],
        ['Margin (CSS)', 'Outer gap separating neighbour boxes', 'margin-bottom: 16px; separates stacked cards'],
      ],
    },
    diagram: {
      title: 'The Four Concentric Layers of the CSS Box Model',
      ascii:
        '┌───────────────────── MARGIN (Transparent Outer Gap) ─────────────────────┐\n' +
        '│  ┌────────────────── BORDER (Visible Frame Line) ─────────────────────┐  │\n' +
        '│  │  ┌─────────────── PADDING (Inner Cushion Space) ────────────────┐  │  │\n' +
        '│  │  │         CONTENT (Text, Image, Button Label)                  │  │  │\n' +
        '│  │  └──────────────────────────────────────────────────────────────┘  │  │\n' +
        '│  └────────────────────────────────────────────────────────────────────┘  │\n' +
        '└──────────────────────────────────────────────────────────────────────────┘',
      description: 'Total rendered box spacing grows outward sequentially from Content -> Padding -> Border -> Margin.',
    },
    workedExamples: [
      {
        problem: 'Write clean semantic HTML5 code for a small page section showing an H2 heading "JSS/SSS Subjects", an ordered numbered list of 3 subjects (Data Processing, Biology, Mathematics), and a hyperlink to "https://waeconline.org.ng" labelled "WAEC Portal".',
        steps: [
          'Open semantic <section> with <h2>JSS/SSS Subjects</h2>.',
          'Use <ol> (Ordered List—numbered 1, 2, 3) rather than <ul> bullets.',
          'Wrap the link neatly in <a href="https://waec.org.ng" target="_blank" rel="noopener">WAEC Portal</a>.',
        ],
        answer: '<section><h2>JSS/SSS Subjects</h2><ol><li>Data Processing</li><li>Biology</li><li>Mathematics</li></ol><p><a href="https://waeconline.org.ng" target="_blank">WAEC Portal</a></p></section>',
      },
      {
        problem: 'Calculate the total horizontal width occupied on screen by a card styled with `width: 300px; padding: 20px; border: 5px solid navy; margin: 15px;` under standard `content-box` sizing.',
        steps: [
          'Left + Right inside width = Content (300) + Left/Right Padding (20+20) + Left/Right Border (5+5) = 350 px visible box.',
          'Including Left + Right Margin (15+15 = 30 px): Total layout footprint = 350 + 30 = 380 px!',
          'Note: Modern CSS often uses `box-sizing: border-box;` so padding + border stay neatly INSIDE 300 px!',
        ],
        answer: 'Visible box = 350 px wide; total footprint with margin = 380 px.',
      },
    ],
    keyPoints: [
      'HTML defines semantic webpage content structure; CSS styles appearance; JavaScript adds logic and interactivity.',
      'Use semantic tags (<header>, <nav>, <main>, <article>, <footer>) and descriptive alt text for accessibility and SEO.',
      'Prefer ONE external .css stylesheet over scattered inline styles for rapid multi-page maintenance.',
      'Master the CSS Box Model inside-out: Content -> Padding -> Border -> Margin.',
      'Include the viewport meta tag and fluid Flexbox/Grid CSS for mobile responsiveness.',
    ],
    topicSummary:
      'Clean semantic HTML5 markup paired with external CSS Box Model and responsive layout rules builds accessible, maintainable web interfaces.',
    practiceQuestions: [
      { question: 'Explain why HTML is classified as a markup language rather than a programming language.', answer: 'HTML marks up document structure and meaning with tags rather than executing variables, loops, conditionals, or arithmetic logic.', explanation: 'JavaScript handles web programming logic.' },
      { question: 'Distinguish between <ul> and <ol> lists in HTML.', answer: '<ul> creates an Unordered bulleted list, whereas <ol> creates an Ordered numbered list (1, 2, 3...).', explanation: 'Both wrap items inside <li> tags.' },
      { question: 'Give two major reasons why Web Developers always place `alt="..."` inside `<img>` tags.', answer: 'Screen-readers read the description aloud to blind users, and browsers show readable fallback text if slow networks fail to load the picture.', explanation: 'Also improves search-engine image indexing.' },
      { question: 'Compare CSS Padding vs CSS Margin on a clickable button.', answer: 'Padding creates internal breathing room between the button text and its border (inside the clickable background); Margin creates empty space outside the border separating adjacent buttons.', explanation: 'Increasing padding makes buttons comfortably tappable.' },
      { question: 'Why is an external stylesheet (style.css) better than inline `style="..."` attributes across a 20-page school site?', answer: 'One single change inside style.css updates all 20 pages immediately, keeps HTML clean, and reduces mobile bandwidth via browser caching.', explanation: 'Follows Separation of Concerns.' },
      { question: 'Name two semantic HTML5 structural tags introduced to replace generic `<div>` blocks.', answer: 'Any two of: <header>, <nav>, <main>, <section>, <article>, <aside>, or <footer>.', explanation: 'Improves code clarity and screen-reader navigation.' },
    ],
  },
  {
    id: 'sss-data-proc-t2-s8',
    levelId: 'sss',
    subjectId: 'sss-data-proc',
    term: 'Second Term',
    order: 16,
    title: 'Graphics & Desktop Publishing',
    summary:
      'Raster bitmap (JPEG, PNG, Photoshop/GIMP) vs Vector graphics (SVG, CorelDRAW/Illustrator) scalability, DPI resolution (72–96 screen vs 300 DPI print), RGB vs CMYK colour models, and Desktop Publishing (DTP) grids, bleed, and typography.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why does a school logo copied off WhatsApp look razor-sharp on a phone yet turn into jagged ugly pixel blocks when printed onto a 6-metre graduation banner—and why do bright neon screen flyers print out dull muddy purple on paper? Mastering Raster vs Vector graphics, DPI print resolution, RGB vs CMYK colour models, and Desktop Publishing (DTP) layouts prevents expensive press mistakes!',
    definitions: [
      { term: 'Raster (Bitmap) vs Vector Graphics', meaning: 'RASTER images store tiny coloured grid dots called pixels (JPEG, PNG—great for photos, turn blurry/pixelated when enlarged!); VECTOR graphics store mathematical lines and Bezier curves (SVG, CDR, AI—scale infinitely from postage stamp to stadium billboard with razor-sharp edges!).' },
      { term: 'DPI / PPI Resolution', meaning: 'Dots Per Inch / Pixels Per Inch measuring detail density: websites/screens need ~72–96 PPI while crisp magazine and poster printing requires 300 DPI!' },
      { term: 'RGB vs CMYK Colour Models', meaning: 'RGB (Red, Green, Blue) is ADDITIVE light for glowing screens/monitors (R+G+B = White); CMYK (Cyan, Magenta, Yellow, Key/Black) is SUBTRACTIVE ink for physical offset/inkjet printers!' },
      { term: 'Desktop Publishing (DTP)', meaning: 'Specialized software (CorelDRAW, Adobe InDesign, Scribus, MS Publisher) uniting text frames, vector logos, high-res photos, gutters, and crop/bleed marks for newspapers, magazines, flyers, and books.' },
      { term: 'Lossy vs Lossless Compression', meaning: 'JPEG uses LOSSY compression discarding subtle colour shades to shrink photo size massively (cannot restore lost detail); PNG uses LOSSLESS compression preserving sharp logo edges and transparent backgrounds!' },
    ],
    formulas: [
      { label: 'Print Pixel Size Formula', expression: 'Minimum Image Pixels = Print Size (Inches) × 300 DPI\nExample: Clean 6" × 4" Flyer Photo  ──▶  Needs ≥ 1,800 × 1,200 px!', notes: 'Wait: downloading a tiny 400 × 300 px thumbnail for print gives ugly 67 DPI blurry blocks!' },
      { label: 'Media Colour Mode Rule', expression: 'Glowing Monitors / Phones / TVs = RGB   │   Physical Paper Ink Printing = CMYK', notes: 'Wait: ALWAYS convert posters to CMYK before sending files to commercial Nigerian printing presses!' },
    ],
    sections: [
      {
        heading: 'Raster vs Vector Selection & Format Fluency',
        paragraphs: [
          'Every image tool splits cleanly into two camps: Pixel/Raster editors (Adobe Photoshop, GIMP, Krita) excel at retouching portraits, adjusting wedding photo lighting, and blurring backgrounds because photographs hold millions of continuous shading pixels. Vector editors (CorelDRAW, Adobe Illustrator, Inkscape) shine for school crests, company logos, street maps, and vector typography because changing a banner from 5 cm to 5 metres mathematically recalculates smooth curves at full crispness!',
          'Pick export formats deliberately: save continuous real-world photographs as JPEG (small file size, no transparency), save flat icons, screenshots, and logos needing clean cut-out transparent backgrounds as PNG, and keep scalable web icons in SVG.',
        ],
      },
      {
        heading: 'Desktop Publishing Principles & Pre-Press Precision',
        paragraphs: [
          'In Nigeria’s vibrant print industry, Desktop Publishing software (especially CorelDRAW and Adobe InDesign) turns raw articles and photos into newspapers, WAEC past-question books, calendars, and product packaging. Clean DTP uses invisible Alignment Grids, Column Gutters, Margin Whitespace, and maximum 2 complementary typefaces (Serif for long printed body text + clean Sans-Serif for bold headlines).',
          'Before pressing "Export Print PDF", professional DTP operators set 300 DPI photo resolution, switch document swatches to CMYK (converting bright neon screen blues honestly into printable ink tones), embed fonts as curves/outlines, and add 3 mm Bleed margins beyond trim crop marks so guillotine blades never leave ugly white slivers along edge-to-edge covers!',
        ],
      },
    ],
    typesList: [
      { name: 'Graphics Software Categories', description: 'Raster (Photoshop, GIMP -> .psd, .jpg, .png) vs Vector (CorelDRAW, Illustrator, Inkscape -> .cdr, .ai, .svg).', example: 'Never draw company logos inside MS Paint as tiny bitmaps!' },
      { name: 'DTP Page Layout Elements', description: 'Master pages, text-wrap around photos, multi-column grids, kerning/leading, bleed & crop marks.', example: 'DTP handles wrapping newspaper text neatly across 4 columns automatically.' },
      { name: 'Print vs Digital File Check', description: 'Digital Web = 72–96 px/in + RGB + small KB size; Print Press = 300 DPI + CMYK + 3 mm Bleed.', example: 'WhatsApp auto-compresses sent photos, ruining 300 DPI—send print artwork via Document/Email!' },
    ],
    characteristics: [
      'Raster bitmaps pixelate ("stair-step") when stretched above 100%; Vectors scale cleanly to infinity.',
      'RGB mixes light (Black = 0,0,0; White = 255,255,255); CMYK mixes ink pigments onto white paper.',
      'PNG supports crisp Alpha transparency; JPEG fills transparent backgrounds solid white/black and degrades slightly each re-save.',
      'Bleed extends background graphics ~3 mm past final trim edges to survive slight cutting-blade drift.',
    ],
    advantages: [
      'Vector logos stay crisp across business cards, jerseys, websites, and outdoor roadside billboards simultaneously.',
      'DTP page grids, master headers, and style sheets accelerate 200-page magazine formatting effortlessly.',
      'CMYK pre-flighting saves printers thousands of naira in wasted re-printed colour batches.',
    ],
    disadvantages: [
      'Vector shapes struggle to capture natural misty clouds, skin pores, or realistic DSLR photography.',
      'Uncompressed 300 DPI TIFF/CMYK posters create huge files slow to send over poor internet.',
      'Overusing 6 novelty fonts, starburst stickers, and clashing gradients screams amateur DTP design.',
    ],
    table: {
      title: 'Raster vs Vector Graphics Comparison',
      headers: ['Feature', 'Raster (Bitmap) Graphics', 'Vector Graphics'],
      rows: [
        ['Building Unit', 'Grid of coloured pixels', 'Mathematical points, lines & Bezier curves'],
        ['Enlargement Quality', 'Becomes blurry & jagged ("pixelated")', 'Remains razor-sharp at ANY billboard size!'],
        ['Best Use Cases', 'DSLR photographs, scanned paintings', 'Logos, emblems, icons, fonts, technical illustrations'],
        ['File Extensions', '.jpg, .png, .bmp, .tiff, .psd', '.svg, .cdr, .ai, .eps, vector .pdf'],
        ['Common Software', 'Adobe Photoshop, GIMP, Krita', 'CorelDRAW, Adobe Illustrator, Inkscape'],
      ],
    },
    diagram: {
      title: 'RGB Screen Light vs CMYK Print Ink Colour Systems',
      ascii:
        '      [DIGITAL SCREEN: RGB ADDITIVE]          [PAPER PRESS: CMYK SUBTRACTIVE]\n' +
        '        Red + Green + Blue = WHITE              Cyan + Magenta + Yellow (+ Black) = INK\n' +
        '         • Glowing pixels (72–96 PPI)            • Reflected paper ink (300 DPI)\n' +
        '         • Vibrant neon blues possible           • Uses 3 mm Bleed + Crop Marks',
      description: 'Screen monitors emit RGB light whereas physical presses subtract light using CMYK inks on paper.',
    },
    workedExamples: [
      {
        problem: 'A graphic designer downloads a 500 × 500 px JPEG logo from a website (screen RGB) and tries printing it on a 10 × 10 inch glossy book cover. Explain BOTH why it prints terribly blurry AND why the bright sky-blue looks dull on paper.',
        steps: [
          'Blurriness Cause: 500 pixels ÷ 10 inches = just 50 DPI—six times coarser than the 300 DPI print minimum, creating blocky pixelation!',
          'Colour Shift Cause: Bright glowing neon RGB screen colours sit outside physical CMYK paper ink gamut; without early CMYK conversion, the press clips bright blues duller!',
          'Complete Fix: Recreate the logo as a scalable Vector (.cdr/.svg/.ai) in CMYK mode with 3 mm bleed!',
        ],
        answer: '50 DPI falls way short of 300 DPI (causing pixels), and un-converted RGB clips to duller CMYK ink; fix using Vector CMYK artwork.',
      },
      {
        problem: 'State which file format—JPEG, PNG, or SVG—you should export for: (a) a school sports day photograph gallery, (b) a transparent cutout company stamp overlay, and (c) an infinitely scalable website brand logo.',
        steps: [
          '(a) Sports photograph -> JPEG (tiny lossy size handles millions of photo colours cleanly).',
          '(b) Transparent stamp overlay -> PNG (supports clean lossless alpha transparency).',
          '(c) Scalable website logo -> SVG (tiny crisp XML vector sharp on every retina/mobile screen!).',
        ],
        answer: '(a) JPEG, (b) PNG, (c) SVG.',
      },
    ],
    keyPoints: [
      'Raster graphics store pixel grids (best for photography: JPEG/PNG); Vector graphics store math curves (best for logos: SVG/CDR/AI).',
      'Use PNG for transparent cutouts and crisp screenshots; use JPEG for compact natural photographs.',
      'Screens display 72–96 PPI in additive RGB light; print presses demand 300 DPI in subtractive CMYK ink.',
      'Desktop Publishing software (CorelDRAW, InDesign) integrates column grids, typography, bleed, and crop marks.',
      'Always send high-resolution press artwork uncompressed rather than shrunk through WhatsApp auto-compression!',
    ],
    topicSummary:
      'Choosing Raster vs Vector formats, matching 300 DPI print density, converting RGB cleanly to CMYK, and respecting DTP grid and bleed rules ensures pro-grade media output.',
    practiceQuestions: [
      { question: 'Differentiate cleanly between Raster and Vector graphics when zoomed in 500%.', answer: 'Raster images reveal square blurry pixel blocks when zoomed heavily, whereas Vector curves recalculate mathematically and stay crisp at any zoom.', explanation: 'Pixels vs mathematical equations.' },
      { question: 'Which colour model should be configured before printing a flyer on a commercial press, and what do its letters stand for?', answer: 'CMYK: Cyan, Magenta, Yellow, and Key (Black).', explanation: 'Matches physical printer ink cartridges.' },
      { question: 'Contrast JPEG and PNG image formats on compression style and transparency support.', answer: 'JPEG uses lossy compression (smaller photo files, NO transparent background); PNG uses lossless compression (larger files, full clean transparency).', explanation: 'Ideal for logos and screenshots over websites.' },
      { question: 'What is Desktop Publishing (DTP), and name two DTP software packages widely used in Nigeria?', answer: 'Software combining typography, grids, images, and colour layout for publication printing; examples: CorelDRAW, Adobe InDesign (or Microsoft Publisher / Scribus).', explanation: 'Powers magazines, flyers, and textbooks.' },
      { question: 'Calculate the minimum pixel dimensions needed for a sharp 5-inch × 7-inch 300 DPI printed magazine portrait.', answer: '1,500 × 2,100 pixels.', explanation: '5 × 300 = 1,500 px; 7 × 300 = 2,100 px.' },
      { question: 'Explain the printing purpose of adding a 3 mm "Bleed" around a book cover layout.', answer: 'Extends background artwork slightly past cut lines so tiny mechanical guillotine paper shifts never leave thin white borders along finished edges.', explanation: 'Standard commercial pre-press safeguard.' },
    ],
  },
];
