import type { ExtraSubjectTopic } from '../../types';

export const ICT_T2_TOPICS: ExtraSubjectTopic[] = [
  {
    id: 'ng-ict-t2-s1',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Second Term',
    order: 9,
    title: 'Operating System Desktop & Files',
    summary:
      'OS boot cycle, Desktop GUI (icons, taskbar, file explorer), hierarchical folder directories, file extensions (.docx, .xlsx, .pdf, .jpg, .mp3), and safe file management.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Saving fifty chemistry notes, three music tracks, and ten scanned receipts straight onto your Desktop turns any clean laptop into an impossible digital haystack within one week! Organizing hierarchical folders, recognizing file extensions like .pdf vs .exe, and managing Windows/Linux desktops cleanly lets students locate any file in under five seconds.',
    definitions: [
      { term: 'GUI (Graphical User Interface)', meaning: 'Visual operating system screen combining Windows, Icons, Menus, and Pointer (WIMP) so users interact intuitively without memorizing text commands.' },
      { term: 'File vs Folder (Directory)', meaning: 'A File is a single named container storing data (document, song, photo); a Folder (Directory) is a named organizer holding files and nested subfolders.' },
      { term: 'File Path', meaning: 'Exact address route locating a file from root drive through folders (e.g., C:\\Users\\Ada\\Documents\\Chemistry\\AcidNotes.pdf).' },
      { term: 'File Extension', meaning: 'Three- or four-letter suffix after the dot (.docx, .pdf, .png, .exe) telling the OS which program opens that file—and exposing disguised malware!' },
      { term: 'Recycle Bin / Trash', meaning: 'Temporary safety folder holding softly deleted files until permanently emptied (Shift+Delete bypasses Recycle Bin!).' },
    ],
    formulas: [
      { label: 'Hierarchical Directory Tree', expression: 'Root Drive (C:)  -->  Parent Folder (SSS2)  -->  Subfolder (Chemistry)  -->  File (LabReport.docx)', notes: 'Wait: Backslash \\ separates Windows path folders; forward slash / separates macOS, Linux, and web URLs!' },
      { label: 'Safe File Naming Rule', expression: 'Subject_Topic_YYYY-MM-DD_v1.pdf    (Avoid spaces & forbidden chars: \\ / : * ? " < > |)', notes: 'ISO dates (2026-03-14) make alphabetical sorting automatically match chronological order!' },
    ],
    sections: [
      {
        heading: 'Navigating Desktop, Taskbar, and File Explorer Cleanly',
        paragraphs: [
          'Once ROM BIOS hands control to Windows, Ubuntu, or macOS, the Desktop appears featuring shortcut icons, the Start/App Launcher, and the Taskbar (showing open apps, Wi-Fi/battery tray, and system clock). Pressing Win+E launches File Explorer instantly.',
          'Remember: clicking Close (X) shuts an app; Minimize (-) hides it cleanly on the Taskbar; Maximize ([]) fills the screen. Keeping only active shortcuts on the Desktop keeps RAM tidy and boot screens clean.',
        ],
      },
      {
        heading: 'File Extensions, Hidden Risks, and Clean Organization',
        paragraphs: [
          'Every file carries a two-part name: BaseName + .Extension (e.g., Budget.xlsx). Office files use .docx (Word), .xlsx (Excel), .pptx (PowerPoint), and .pdf (read-only portable layout). Media files use .jpg/.png (images), .mp3 (audio), and .mp4 (video).',
          'Safety alert: NEVER open suspicious email attachments ending in .exe, .bat, or .vbs disguised as "Invoice.pdf.exe"! Enable "Show file name extensions" inside File Explorer View settings so double extensions never trick you.',
        ],
      },
    ],
    typesList: [
      { name: 'Document Extensions', description: '.docx (editable Word), .txt (plain text), .pdf (locked layout), .rtf.', example: 'Export essays as .pdf before submitting!' },
      { name: 'Data & Presentation Files', description: '.xlsx / .csv (spreadsheets), .pptx (slides), .accdb / .sqlite (databases).', example: '.csv opens easily in any spreadsheet app.' },
      { name: 'Multimedia & Executable Files', description: '.jpg / .png / .svg (graphics), .mp3 / .mp4 (audio/video), .exe / .apk (installers).', example: 'Scan .exe installers with antivirus before running.' },
    ],
    characteristics: [
      'A folder can store both files and deeper nested subfolders cleanly.',
      'Two files CANNOT share the exact same name AND extension inside the same folder.',
      'Right-click -> Cut (Ctrl+X) + Paste (Ctrl+V) moves a file; Copy (Ctrl+C) duplicates it.',
      'Shift + Delete permanently bypasses the Recycle Bin.',
    ],
    advantages: [
      'Logical Subject -> Term folders cut search time from minutes to seconds.',
      'ISO date naming prevents overwriting yesterday’s clean draft accidentally.',
      'Visible file extensions expose fake disguised virus executables immediately.',
    ],
    disadvantages: [
      'Dumping hundreds of "New Document (12).docx" files on Desktop causes accidental deletions.',
      'Hiding file extensions tricks beginners into running dangerous .pdf.exe malware.',
      'Moving system program files out of C:\\Windows or C:\\Program Files breaks installed apps.',
    ],
    table: {
      title: 'Common File Extensions & Default Applications',
      headers: ['Extension', 'Category', 'Typical Application', 'Editable / Purpose'],
      rows: [
        ['.docx / .odt', 'Word Document', 'MS Word / LibreOffice Writer', 'Fully editable essays & reports'],
        ['.pdf', 'Portable Document', 'Browser / Adobe Reader', 'Fixed layout across phones & printers'],
        ['.xlsx / .csv', 'Spreadsheet / Table', 'MS Excel / Calc', 'Calculations, budgets, exam tables'],
        ['.pptx', 'Presentation Deck', 'PowerPoint / Impress', 'Classroom slides & visuals'],
        ['.jpg / .png', 'Raster Image', 'Photos / GIMP', 'JPG for photos; PNG keeps transparent backgrounds'],
        ['.exe / .apk', 'Program Installer', 'Windows / Android OS', 'Executable code—verify source strictly!'],
      ],
    },
    diagram: {
      title: 'Clean Student Drive Folder Tree',
      ascii: `D:\\SchoolWork\n +-- SS2_FirstTerm\n |    +-- ICT\n |    |    +-- ICT_HardwareNotes_2026-01-12.pdf\n |    |    +-- ICT_Practice_v1.docx\n |    +-- Mathematics\n +-- Backups (Synced weekly to External USB)`,
      description: 'Grouping by Class -> Term -> Subject keeps thousands of notes cleanly indexed and effortless to back up.',
    },
    workedExamples: [
      {
        problem: 'A phishing email claims to send a bank receipt named "GTB_Receipt_2026.pdf.exe". Why is this dangerous even though ".pdf" appears in the name?',
        steps: [
          'Step 1: An operating system reads ONLY the FINAL extension after the last dot to decide how to launch a file.',
          'Step 2: Here the final extension is ".exe" (Windows Executable program), NOT ".pdf". Clicking it runs hidden program code instead of opening a document!',
        ],
        answer: 'Delete immediately without opening—the final .exe extension reveals it is an executable program disguised with a fake .pdf decoy.',
      },
      {
        problem: 'Tunde selected "ScienceProject.pptx" on his USB vs on his internal C: drive and pressed Delete normally on both. Where can he restore the C: drive file, and what happened to the USB file?',
        steps: [
          'Step 1: Standard Delete on an internal Windows/Linux drive sends the file to Recycle Bin / Trash -> open Recycle Bin, right-click, choose Restore.',
          'Step 2: Files deleted from removable USB flash drives normally skip Recycle Bin immediately—requiring specialized file-recovery software before new writes overwrite it!',
        ],
        answer: 'Restore the internal drive file directly from Recycle Bin; stop writing to the USB immediately because removable USB deletes bypass Recycle Bin.',
      },
    ],
    keyPoints: [
      'GUI desktops organize tasks via Windows, Icons, Menus, and Taskbar indicators.',
      'Organize files into logical hierarchical folders (Class -> Term -> Subject) with clear date names.',
      'The final file extension (.docx, .pdf, .xlsx, .jpg, .exe) determines how the OS opens the file.',
      'Always enable "Show file extensions" to catch malicious double extensions like .pdf.exe.',
      'Standard internal Delete goes to Recycle Bin; Shift+Delete and USB deletes bypass it permanently.',
    ],
    topicSummary:
      'Disciplined folder hierarchies, recognizable file extensions, and clean desktop shortcuts transform operating systems into fast, reliable academic workspaces.',
    practiceQuestions: [
      { question: 'What does GUI stand for, and name its four WIMP elements?', answer: 'Graphical User Interface; Windows, Icons, Menus, and Pointer.', explanation: 'GUIs replaced text-only command lines for everyday users.' },
      { question: 'Distinguish a file from a folder and write one sample file path.', answer: 'A file holds specific data (essay, photo), while a folder stores files and subfolders; sample: C:\\Users\\Tolu\\Documents\\ICT\\Notes.pdf.', explanation: 'Paths trace hierarchical location from root drive to filename.' },
      { question: 'State the exact use of .pdf, .xlsx, .png, and .pptx extensions.', answer: '.pdf (portable fixed document), .xlsx (spreadsheet workbook), .png (lossless image with transparency support), .pptx (presentation slideshow).', explanation: 'Choosing the right format preserves layout or formulas properly.' },
      { question: 'Why is sending an important CV or school notice as .pdf safer than .docx?', answer: 'PDF locks fonts, margins, and line breaks identically across all computers and phones without easy accidental edits.', explanation: '.docx layouts shift slightly if the recipient lacks your exact fonts.' },
      { question: 'Explain the danger of pressing Shift + Delete vs normal Delete.', answer: 'Normal Delete moves internal drive files into Recycle Bin safely; Shift + Delete removes them permanently immediately.', explanation: 'Pause carefully before using permanent delete shortcuts.' },
      { question: 'Which character separates folders in Windows local paths vs web URLs?', answer: 'Backslash (\\) for Windows drives; forward slash (/) for macOS, Linux, and web URLs.', explanation: 'Web browsers standardize forward slashes globally.' },
    ],
  },
  {
    id: 'ng-ict-t2-s2',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Second Term',
    order: 10,
    title: 'Word Processing Fundamentals',
    summary:
      'Word processors (MS Word, LibreOffice Writer, Google Docs), formatting (fonts, alignment, line spacing, styles), page setup, headers/footers, tables, and Spellcheck.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Imagine submitting a scholarship cover letter typed in uneven Comic Sans, cramped into tiny margins with zero page numbers and misspelled words—vs a crisp, balanced PDF report sporting clear bold headings, neat comparison tables, and clean headers! Word processing software gives every student effortless publishing power when formatted purposefully.',
    definitions: [
      { term: 'Word Processor', meaning: 'Application software designed for creating, editing, formatting, spell-checking, saving, and printing text-rich documents (MS Word, Writer, Google Docs).' },
      { term: 'Word Wrap', meaning: 'Automatic feature flowing a typed word smoothly onto the next line once it reaches the right margin—so you only press Enter between whole paragraphs!' },
      { term: 'Text Alignment', meaning: 'Horizontal arrangement of lines between left and right margins: Left, Center, Right, or Justified (flush straight on both left and right edges).' },
      { term: 'Header & Footer', meaning: 'Repeated margin bands at the top (Header) and bottom (Footer) of every page displaying document titles, dates, or automatic Page Numbers.' },
      { term: 'Find & Replace (Ctrl+H)', meaning: 'Tool automatically locating every occurrence of a misspelled word or outdated term across an entire document and updating it in seconds.' },
    ],
    formulas: [
      { label: 'Formatting Hierarchy', expression: 'Character Format (Font, Size, Bold)  <  Paragraph Format (Align, Spacing, Bullets)  <  Page Setup (Margins, Portrait/Landscape)', notes: 'Wait: Use Heading Styles (Heading 1, Heading 2) instead of manual bold lines so Word builds an Automatic Table of Contents!' },
      { label: 'Academic Readability Rule', expression: 'Clean Body Font (11–12 pt Calibri/Times/Arial)  +  1.15–1.5 Line Spacing  +  1-Inch (2.54 cm) Margins', notes: 'Avoid mixing 4+ flashy fonts or glowing colours inside formal school or business letters!' },
    ],
    sections: [
      {
        heading: 'Core Editing, Proofing, and Paragraph Formatting',
        paragraphs: [
          'Good typists let Word Wrap handle line breaks automatically—pressing Enter ONLY when starting a new paragraph or heading, and using Ctrl+Enter (Page Break) instead of pounding Enter twenty times to force a fresh page!',
          'Use Left alignment for letters, Center for main titles, Right for return letter addresses/dates, and Justify for crisp newspaper/book body paragraphs. Spellcheck marks likely typos in wavy red underlines and grammar issues in blue/green—though human proofreading remains vital for real-word mix-ups ("form" vs "from"!).',
        ],
      },
      {
        heading: 'Page Setup, Tables, Headers/Footers, and Mail Merge',
        paragraphs: [
          'Orientation chooses Portrait (vertical—letters, essays) vs Landscape (horizontal—wide financial tables or certificates). Insert Tables cleanly to line up columns rather than tapping Spacebar endlessly.',
          'For sending 200 personalized PTA invitation letters with unique parent names and balances, use Mail Merge—connecting one Word template cleanly to an Excel contact list instead of editing 200 files by hand!',
        ],
      },
    ],
    typesList: [
      { name: 'Desktop Word Processors', description: 'Microsoft Word (paid/Office 365) & LibreOffice Writer (free open-source offline).', example: 'Full layout precision offline.' },
      { name: 'Cloud Collaborative Docs', description: 'Google Docs & Word Online enabling live multi-student co-editing & comment history.', example: 'Auto-saves continuously to cloud.' },
      { name: 'Page Layout Tools', description: 'Margins, Portrait vs Landscape orientation, Columns, Page Breaks, Watermarks.', example: 'Switch one wide table page to Landscape via Section Break.' },
    ],
    characteristics: [
      'Word Wrap eliminates manual Enter presses at the end of every line.',
      'Ctrl+H performs instant global Find & Replace across hundreds of pages.',
      'Styles (Heading 1/2/Normal) enforce uniform look and power automatic Tables of Contents.',
      'Mail Merge joins a single letter template with a spreadsheet recipient list.',
    ],
    advantages: [
      'Editing, moving paragraphs (Cut/Paste), and inserting images take seconds without retyping.',
      'Automatic Page Numbers, Footnotes, and Tables of Contents handle huge projects cleanly.',
      'Built-in PDF export produces portable, printer-ready copies instantly.',
    ],
    disadvantages: [
      'Spellcheck misses valid wrong words ("their" vs "there", "weather" vs "whether").',
      'Pushing lines down using empty Enter presses breaks pagination completely whenever edits happen earlier.',
      'Unsaved offline desktop documents vanish if blackouts hit before Ctrl+S (unless AutoRecover catches it).',
    ],
    table: {
      title: 'Four Word-Processing Alignments & Best Uses',
      headers: ['Alignment', 'Shortcut', 'Visual Appearance', 'Ideal Document Use'],
      rows: [
        ['Align Left', 'Ctrl + L', 'Straight left edge, natural ragged right', 'Everyday essays, emails, notes'],
        ['Center', 'Ctrl + E', 'Balanced evenly around center axis', 'Report titles, certificates, invitations'],
        ['Align Right', 'Ctrl + R', 'Straight right edge, ragged left', 'Formal letter sender address / date / currency figures'],
        ['Justify', 'Ctrl + J', 'Flush straight along BOTH margins', 'Textbooks, newspapers, formal thesis body'],
      ],
    },
    diagram: {
      title: 'Clean Document Page Anatomy',
      ascii: `+---------------------------------------+\n| HEADER: SS2 ICT Term Report           |\n+---------------------------------------+\n|  [1" Margin]  TITLE (Centered, Bold)  |\n|  Body paragraphs cleanly wrapped      |\n|  with 1.15 spacing and neat Table:    |\n|  +-----------+-----------+            |\n|  | Item      | Qty       |            |\n+---------------------------------------+\n| FOOTER: Page 2 of 6       2026-02-10  |\n+---------------------------------------+`,
      description: 'Headers, margins, clear hierarchy, structured tables, and dynamic page-numbered footers make documents look publication-grade.',
    },
    workedExamples: [
      {
        problem: 'Grace pressed Enter 22 times after her title page so Chapter 1 began on Page 2. Later she added two lines to her title page, pushing Chapter 1 down halfway into Page 2! What built-in command fixes this permanently?',
        steps: [
          'Step 1: Delete all extra empty blank paragraphs created with Enter.',
          'Step 2: Place cursor right after the title page text and insert a hard Page Break (Ctrl + Enter).',
          'Step 3: Now edits on Page 1 never shift the top start position of Chapter 1 on Page 2.',
        ],
        answer: 'Remove manual blank Enter lines and insert a Page Break (Ctrl + Enter).',
      },
      {
        problem: 'A Vice Principal needs 450 individual end-of-term fee & resumption notices with each student’s name, class, and unique balance from an Excel sheet. Why use Mail Merge?',
        steps: [
          'Step 1: Typing 450 letters manually wastes days and invites typo/balance mix-ups.',
          'Step 2: Mail Merge links ONE Word notice template containing placeholders («StudentName», «Class», «FeeBalance») directly to the Excel data table and generates all 450 accurate letters in seconds.',
        ],
        answer: 'Mail Merge automates mass personalized documents cleanly from a spreadsheet data source.',
      },
    ],
    keyPoints: [
      'Word processors (Word, LibreOffice Writer, Google Docs) handle drafting, formatting, proofing, and PDF export.',
      'Let Word Wrap flow text inside paragraphs; use Ctrl+Enter Page Breaks cleanly between chapters.',
      'Know alignments: Ctrl+L (Left), Ctrl+E (Center), Ctrl+R (Right), Ctrl+J (Justify).',
      'Always proofread personally because automated spellcheck misses context homophones.',
      'Tables, Styles, Headers/Footers, Ctrl+H Find/Replace, and Mail Merge unlock pro productivity.',
    ],
    topicSummary:
      'Mastering word-wrap discipline, alignments, headers/footers, tables, styles, and mail merge turns any student into an efficient digital author.',
    practiceQuestions: [
      { question: 'Define Word Wrap and explain why you should not press Enter at the end of every line.', answer: 'Automatic wrapping of words to the next line at the right margin; manual Enter breaks shatter text flow whenever margins or font sizes change.', explanation: 'Press Enter only to conclude a paragraph.' },
      { question: 'Give the keyboard shortcuts for Left, Center, Right, and Justify text alignment.', answer: 'Ctrl+L (Left), Ctrl+E (Center), Ctrl+R (Right), Ctrl+J (Justify).', explanation: 'Ctrl+E avoids colliding with Ctrl+C (Copy).' },
      { question: 'Why is manual human proofreading still essential even after running Spellcheck with zero red underlines?', answer: 'Spellcheck verifies dictionary spelling only—not meaning context—so errors like "their/there", "form/from", or "principal/principle" slip through.', explanation: 'Always read important applications aloud once before printing.' },
      { question: 'Distinguish Portrait orientation from Landscape orientation with one document example each.', answer: 'Portrait is taller than wide (formal letters/essays); Landscape is wider than tall (wide timetable spreadsheets/certificates).', explanation: 'Match orientation to content width.' },
      { question: 'Explain what Header, Footer, and Ctrl+H (Find and Replace) accomplish.', answer: 'Header/Footer repeat top/bottom page info like titles and page numbers; Ctrl+H searches and swaps words/typos across an entire file automatically.', explanation: 'Saves immense manual repetition on long reports.' },
      { question: 'What is Mail Merge used for in a school administration office?', answer: 'Merging one standard letter/certificate template with a spreadsheet of student/parent records to auto-generate personalized copies.', explanation: 'Eliminates manual retyping of hundreds of names.' },
    ],
  },
  {
    id: 'ng-ict-t2-s3',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Second Term',
    order: 11,
    title: 'Spreadsheet Basics (Formulas/Charts)',
    summary:
      'Workbooks, worksheets, cell addresses (B4), relative vs absolute ($B$2) references, core functions (=SUM, =AVERAGE, =MAX, =MIN, =COUNT, =IF), and clean charting.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Try calculating term averages, highest scores, pass/fail remarks, and percentage ranks for forty students by pocket calculator—and watch what happens when one teacher updates a single Continuous Assessment score! Electronic spreadsheets (Excel, LibreOffice Calc, Google Sheets) recalculate every dependent figure instantaneously the millisecond a cell changes.',
    definitions: [
      { term: 'Spreadsheet / Workbook', meaning: 'Grid-based calculation application organizing tabular pages (Worksheets) inside one saved file (Workbook, .xlsx).' },
      { term: 'Cell & Cell Address', meaning: 'Single intersection rectangle of a vertical Column letter and horizontal Row number (e.g., Column C, Row 5 = Cell C5).' },
      { term: 'Range', meaning: 'Contiguous rectangular block of cells written with a colon separating top-left and bottom-right corners (e.g., B2:B15).' },
      { term: 'Formula vs Function', meaning: 'Every calculation begins with equals (=): a Formula uses custom cell operators (=B2+C2*0.4), while a Function uses named built-in shortcuts (=SUM(B2:B10)).' },
      { term: 'Absolute Reference ($)', meaning: 'Dollar-locked cell address ($D$1) preventing Excel from shifting that row/column when formulas are dragged/copied via AutoFill.' },
    ],
    formulas: [
      { label: 'Essential School Excel Functions', expression: '=SUM(range) | =AVERAGE(range) | =MAX(range) | =MIN(range) | =COUNT(range)', notes: 'Wait: ALWAYS start every formula or function with an equals sign (=), or Excel treats it as plain text!' },
      { label: 'Conditional =IF() Syntax', expression: '=IF(Logical_Test, Value_If_True, Value_If_False)    e.g. =IF(E2>=50, "PASS", "FAIL")', notes: 'Text labels inside formulas MUST be enclosed in double quotes ("PASS"); numbers stay unquoted!' },
    ],
    sections: [
      {
        heading: 'Navigating Cells, AutoFill, and Relative vs Absolute References',
        paragraphs: [
          'Columns run vertically labelled A–Z, AA–XFD; rows run horizontally numbered 1, 2, 3.... The active selection appears in the Name Box (e.g., D4), while the Formula Bar reveals the underlying equation behind any displayed number.',
          'Dragging the tiny bottom-right Fill Handle square copies a formula down 40 rows seamlessly! Relative references (B2+C2) auto-adjust cleanly to B3+C3, B4+C4. Whenever every row multiplies by ONE fixed VAT rate or exchange rate sitting in cell $H$1, lock it using dollar signs ($H$1, toggled via F4) so AutoFill never drifts to empty H2, H3!',
        ],
      },
      {
        heading: 'Functions, Error Messages, and Choosing Honest Charts',
        paragraphs: [
          'Know common error alerts: #DIV/0! (dividing by zero or empty cell), #NAME? (misspelled function name like =AVRG()), #VALUE! (trying math on text letters), and ### (column merely too narrow—double-click column border to widen!).',
          'Visualize data cleanly: Bar/Column Charts compare categories (House Sports points), Line Charts track trends over time (monthly rainfall or sales), and Pie Charts display percentage parts of one 100% whole.',
        ],
      },
    ],
    typesList: [
      { name: 'Arithmetic & Statistical Functions', description: '=SUM, =AVERAGE, =MAX, =MIN, =COUNT (numbers only), =COUNTA (all non-empty cells).', example: '=AVERAGE(C2:C41) computes class mean.' },
      { name: 'Logical Decision Functions', description: '=IF, =AND, =OR automating pass/fail remarks or discount tiers.', example: '=IF(D5>=75, "A1", "Below A1")' },
      { name: 'Spreadsheet Chart Types', description: 'Column/Bar (category comparison), Line (time trend), Pie (share of 100% total).', example: 'Never cram 25 tiny slices onto one unreadable Pie Chart!' },
    ],
    characteristics: [
      'Every formula MUST begin with = (equals sign).',
      'Parentheses () and BODMAS/PEMDAS order apply inside spreadsheet formulas.',
      'Pressing F4 while typing a cell address cycles relative (A1) -> absolute ($A$1).',
      'Sorting a single column without selecting linked neighbour columns scrambles student records!',
    ],
    advantages: [
      'Dynamic recalculation updates totals, rankings, and charts instantaneously when one entry changes.',
      'AutoFill & Functions slash multi-hour manual ledger errors to near zero.',
      'What-If analysis lets businesses test price/cost scenarios safely before spending cash.',
    ],
    disadvantages: [
      'One silent formula typo copied across 500 rows spreads errors invisibly unless spot-checked.',
      'Dividing by blank cells triggers #DIV/0! error flags.',
      'Unsorted partial column selections break row integrity completely.',
    ],
    table: {
      title: 'Common Excel Error Codes & Quick Fixes',
      headers: ['Error Display', 'Root Cause', 'Fast Fix'],
      rows: [
        ['####', 'Column width too narrow to display formatted number/date', 'Double-click right header divider to AutoFit column'],
        ['#DIV/0!', 'Formula divides by 0 or an empty blank cell', 'Verify denominator cell or wrap cleanly with IFERROR'],
        ['#NAME?', 'Misspelled function name or unquoted text string', 'Fix spelling (e.g., =AVERAGE not =AVG) or quote "PASS"'],
        ['#VALUE!', 'Attempting arithmetic on text instead of pure numbers', 'Remove currency/letter text inside numeric input cells'],
      ],
    },
    diagram: {
      title: 'Student Score Sheet Anatomy',
      ascii: `     A        B        C         D              E\n1 | Name   | CA (40) | Exam (60) | Total         | Remark\n2 | Musa   |   34    |    51     | =B2+C2        | =IF(D2>=50,"PASS","FAIL")\n3 | Ngozi  |   18    |    24     | =B3+C3        | =IF(D3>=50,"PASS","FAIL")\n4 | Class Mean:                  | =AVERAGE(D2:D3)`,
      description: 'Each row references its own relative scores while summary row 4 aggregates the full column range cleanly.',
    },
    workedExamples: [
      {
        problem: 'In a sheet, Cell B2 = 65 (Ada’s test score), B3 = 48 (Chidi’s score), and Cell F1 = 5 holds a fixed lab bonus applied to everyone. Write the exact drag-friendly formula for C2 (Ada’s adjusted score) plus the formula for D2 returning "Credit" if adjusted score >= 50 else "Review".',
        steps: [
          'Step 1 (C2 with Absolute Bonus): =B2+$F$1. Locking $F$1 keeps row 1 fixed when dragged to C3 (=B3+$F$1 = 53!), whereas B2 shifts cleanly to B3.',
          'Step 2 (D2 Decision): =IF(C2>=50, "Credit", "Review"). Since 65+5 = 70 >= 50, D2 outputs Credit!',
        ],
        answer: 'C2: =B2+$F$1; D2: =IF(C2>=50, "Credit", "Review").',
      },
      {
        problem: 'Range D2:D6 holds weekly shop sales: 12000, 18500, 9000, 22500, 18000. Evaluate (a) =SUM(D2:D6), (b) =AVERAGE(D2:D6), (c) =MAX(D2:D6), and pick the best chart to show weekly trend over those 5 consecutive weeks.',
        steps: [
          'Step 1 (=SUM): 12000 + 18500 + 9000 + 22500 + 18000 = 80000.',
          'Step 2 (=AVERAGE): 80000 / 5 = 16000.',
          'Step 3 (=MAX): 22500.',
          'Step 4 (Chart): Continuous time progression across Weeks 1–5 displays clearest on a LINE Chart!',
        ],
        answer: '=SUM -> 80,000; =AVERAGE -> 16,000; =MAX -> 22,500; Best chart: Line Chart.',
      },
    ],
    keyPoints: [
      'Every Excel/Calc formula begins strictly with = (equals sign).',
      'Cell references follow ColumnLetter + RowNumber (e.g., C4); ranges use colon (C4:C20).',
      'Lock constant rates/cells with $ ($F$1) so AutoFill dragging never shifts them off target.',
      'Core functions: =SUM, =AVERAGE, =MAX, =MIN, =COUNT, and =IF(test, true_val, false_val).',
      'Match charts cleanly: Bar/Column (categories), Line (time trends), Pie (parts of 100%).',
    ],
    topicSummary:
      'Electronic spreadsheets combine cell formulas, dollar-locked absolute references, built-in functions, and clean charts to compute and visualize numeric data error-free.',
    practiceQuestions: [
      { question: 'What symbol MUST start every formula in Microsoft Excel or LibreOffice Calc?', answer: 'The equals sign (=).', explanation: 'Without =, spreadsheets display the text literally instead of calculating.' },
      { question: 'Distinguish relative reference C2 from absolute reference $C$2 during AutoFill copying.', answer: 'C2 shifts automatically row-by-row (C3, C4...) when copied downward; $C$2 locks both column C and row 2 permanently.', explanation: 'Use $ whenever multiple rows point to one shared tax rate or constant.' },
      { question: 'Write the Excel formula to display "Merit" if score in D4 is at least 70, otherwise "Pass".', answer: '=IF(D4>=70, "Merit", "Pass")', explanation: 'Enclose text results strictly in double quotation marks.' },
      { question: 'State what triggers ####, #DIV/0!, and #NAME? errors.', answer: '#### = column too narrow for number; #DIV/0! = division by 0/blank; #NAME? = misspelled function or unquoted text.', explanation: 'Reading error names makes spreadsheet debugging immediate.' },
      { question: 'Compare =COUNT(A1:A10) and =COUNTA(A1:A10).', answer: '=COUNT counts cells containing pure numbers only; =COUNTA counts all non-empty cells including text names.', explanation: 'Useful for checking student attendance vs numeric test submissions.' },
      { question: 'Which chart type best visualizes monthly electricity bills from January to December, and why?', answer: 'A Line Chart—because connected points highlight upward/downward time trends clearly.', explanation: 'Pie charts work for shares of one total, not sequential months.' },
    ],
  },
  {
    id: 'ng-ict-t2-s4',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Second Term',
    order: 12,
    title: 'Presentation Slides (PowerPoint)',
    summary:
      'Slide decks (PowerPoint, Impress, Slides), Layouts vs Slide Master, the 6×6 readability rule, clean contrast, tasteful animations/transitions, and confident delivery.',
    readMinutes: 15,
    notes: [],
    introduction:
      'We have all suffered through a dull classroom presentation where the speaker crammed fifteen sentences onto one slide in yellow tiny text and stood facing the projector reading word-for-word! Presentation software (PowerPoint, LibreOffice Impress, Google Slides) exists to AMPLIFY your spoken message with crisp visual anchors—never to replace you with a wall of text.',
    definitions: [
      { term: 'Presentation Software', meaning: 'Application assembling digital Slides containing concise bullet points, charts, photos, audio, and transitions for projected talks (PowerPoint, Google Slides, Impress).' },
      { term: 'Slide Layout', meaning: 'Pre-arranged placeholder structure defining where Titles, Content boxes, or Two-Column comparisons sit cleanly on a slide.' },
      { term: 'Slide Master', meaning: 'Top-level blueprint template controlling fonts, school logo, colours, and footer numbers globally across EVERY slide in one edit.' },
      { term: 'Transition vs Animation', meaning: 'Transition controls how one WHOLE slide shifts smoothly to the next; Animation controls individual text bullet or image entrances INSIDE one slide.' },
      { term: 'Speaker Notes', meaning: 'Private cue notes below each slide visible on Presenter View laptop screen while audience sees only clean full-screen visuals.' },
    ],
    formulas: [
      { label: 'The Golden 6×6 (or 5×5) Slide Rule', expression: 'Max ~6 Bullet Lines per Slide  ×  Max ~6 Words per Bullet   (Body Font >= 24 pt)', notes: 'Wait: Slides are visual billboards, NOT Word essays—if someone in the back row squints, your font is too small!' },
      { label: 'Slide Deck Flow Blueprint', expression: 'Title Slide  ->  Agenda (1)  ->  Core Visual Points (4–8 slides)  ->  Chart/Demo  ->  Crisp Summary & Q/A', notes: 'F5 launches Slideshow from Slide 1; Shift+F5 starts from the CURRENT slide!' },
    ],
    sections: [
      {
        heading: 'Designing High-Contrast, Clutter-Free Visual Slides',
        paragraphs: [
          'Always enforce strong foreground/background contrast: dark navy/black text on crisp white/cream canvas, or bright white text on deep slate—NEVER light green text over noisy rainbow clipart photos! Keep Slide Master consistent so your school badge sits in the exact top-right pixel on every page.',
          'Replace three dense descriptive paragraphs with one crisp spreadsheet chart or labelled diagram, using bold Speaker Notes underneath to prompt your detailed oral explanation smoothly.',
        ],
      },
      {
        heading: 'Purposeful Animations, Transitions, and Audience Delivery',
        paragraphs: [
          'Less is more! Pick ONE clean transition ("Fade" or "Push") rather than spinning spirals on every slide that make audiences dizzy. Use subtle "Appear" animation only to reveal stepped quiz answers or sequential diagram stages one at a time while speaking.',
          'During delivery: stand angled toward listeners rather than staring backward at the projector screen, speak slightly louder toward the back row, and press B (black screen) or W (white screen) during F5 slideshow whenever pausing for class discussion!',
        ],
      },
    ],
    typesList: [
      { name: 'Desktop Slide Suites', description: 'Microsoft PowerPoint (.pptx) & LibreOffice Impress (.odp).', example: 'Works smoothly offline via school projectors.' },
      { name: 'Cloud & Browser Slides', description: 'Google Slides & Canva Presentations.', example: 'Instant team collaboration via share link.' },
      { name: 'Key Slideshow Views', description: 'Normal View (edit), Slide Sorter (reorder thumbnails), Slideshow (F5), Presenter View.', example: 'Presenter View hides private Speaker Notes from audience.' },
    ],
    characteristics: [
      'Body text size should stay 24 pt or larger; Titles 36–44 pt.',
      'Slide Master updates logos/fonts across 30 slides in one click.',
      'Transitions apply between slides; Animations apply to objects within a slide.',
      'Pressing F5 starts slideshow from Slide 1; Esc exits back to editing.',
    ],
    advantages: [
      'Strong charts and photos help visual learners grasp complex concepts rapidly.',
      'Presenter View keeps speakers organized cleanly without holding crumpled paper cue cards.',
      'Exporting decks to PDF preserves layout even if target hall PCs lack custom fonts.',
    ],
    disadvantages: [
      'Overusing bouncing/whirling sound-effect animations distracts severely from core learning.',
      'Reading whole wall-of-text paragraphs off slides bores audiences instantly ("Death by PowerPoint").',
      'Embedded unlinked video files sometimes break when copying only the .pptx onto a strange PC.',
    ],
    table: {
      title: 'Amateurs’ Slide Mistakes vs Pro Slide Design',
      headers: ['Design Element', 'Common Mistake', 'Clean Professional Standard'],
      rows: [
        ['Text Density', 'Full 12-line paragraphs in 12 pt font', 'Max 5–6 short keyword bullets in 24–28 pt font'],
        ['Colour Contrast', 'Yellow font on white or busy photo backdrop', 'Dark text on clean light canvas (or white on deep navy)'],
        ['Animations', 'Different spinning/bouncing sound effect every bullet', 'Subtle uniform Fade/Appear strictly where step-reveal helps'],
        ['Presenter Style', 'Back turned reading projector verbatim', 'Eye contact with class while Speaker Notes cue details'],
      ],
    },
    diagram: {
      title: 'PowerPoint Slideshow View vs Presenter Screen',
      ascii: `[Laptop Monitor (Presenter View)]          [Hall Projector (Audience Screen)]\n+-------------------+-------------+        +-------------------------------+\n| Current Slide     | Speaker     |        | Clean Full-Screen Visual      |\n| (With Timer)      | Notes Cues  |  ===>  | (Zero cluttered sidebars or   |\n| Next Slide Preview|             |        |  private speaker notes!)      |\n+-------------------+-------------+        +-------------------------------+`,
      description: 'Dual-screen Presenter View keeps timing and cue notes private on your laptop while audiences see crisp full-screen visuals.',
    },
    workedExamples: [
      {
        problem: 'A student typed 85 words on Slide 3 explaining Solar PV Panels in 14 pt font. Condense it cleanly into 4 presenter-friendly slide bullets.',
        steps: [
          'Step 1: Strip filler grammar words ("In this slide we can clearly see that...") keeping punchy noun/verb phrases.',
          'Step 2: Move technical details into Speaker Notes.',
          'Step 3: Write clean slide bullets (>=24 pt): (1) Sunlight hits silicon PV cells; (2) Produces clean DC electricity; (3) Inverter converts DC to AC power; (4) Batteries store energy for night use.',
        ],
        answer: '4 crisp 5–7 word bullets on screen + visual diagram; detailed math explanations delivered vocally via Speaker Notes.',
      },
      {
        problem: 'Your Principal updates the school crest five minutes before assembly, and 25 slides already exist. Instead of pasting 25 times, which feature updates all slides simultaneously?',
        steps: [
          'Step 1: Open View -> Slide Master.',
          'Step 2: Replace the old logo on the top Master Slide layout once.',
          'Step 3: Close Master View—every inheriting slide updates instantly!',
        ],
        answer: 'Edit the top Slide Master layout once (View -> Slide Master) so all 25 slides inherit the new crest automatically.',
      },
    ],
    keyPoints: [
      'Slides visually support your spoken talk—follow the 6×6 rule and keep body text >=24 pt.',
      'Use Slide Master for uniform fonts, school logos, and page numbers across an entire deck.',
      'Transitions animate slide-to-slide switches; Animations control objects inside a slide.',
      'Keep high colour contrast and restrained, non-distracting motion effects.',
      'Use F5 (start show), Shift+F5 (from current slide), and Speaker Notes in Presenter View.',
    ],
    topicSummary:
      'Clean typography, high visual contrast, restrained animations, Slide Master consistency, and concise bullet cues make presentations clear, memorable, and engaging.',
    practiceQuestions: [
      { question: 'Differentiate a Slide Transition from an Object Animation.', answer: 'A Transition controls visual change when moving from one slide to the next; an Animation moves individual text boxes or pictures within a single slide.', explanation: 'Both live on separate PowerPoint tabs for distinct timing control.' },
      { question: 'Explain the 6×6 slide design rule and why 24 pt minimum body font matters.', answer: 'Limit slides to ~6 short lines of ~6 words each at >=24 pt so people seated far back read cleanly while listening to you.', explanation: 'Detailed explanations belong in your spoken talk and Speaker Notes.' },
      { question: 'What is the purpose of Slide Master view?', answer: 'It edits master backgrounds, fonts, logos, and footers in one central template affecting every slide automatically.', explanation: 'Guarantees brand consistency across dozens of slides.' },
      { question: 'Name the keyboard shortcut to launch Slideshow from Slide 1 vs Current Slide.', answer: 'F5 launches from Slide 1; Shift+F5 launches from the currently selected slide.', explanation: 'Saves scrolling during rehearsal checks.' },
      { question: 'How does Presenter View help nervous speakers during assembly?', answer: 'It shows upcoming slide previews, elapsed clock timer, and private Speaker Notes on the laptop while audiences view clean full-screen slides.', explanation: 'Reduces glancing backward at the projection wall.' },
      { question: 'Why should you export a copy of your slides to PDF before travelling to an unfamiliar hall?', answer: 'In case the venue computer lacks PowerPoint/your custom fonts—PDF guarantees clean display on almost any browser/PC.', explanation: 'Always carry both .pptx (editable/animated) and .pdf (failsafe backup).' },
    ],
  },
  {
    id: 'ng-ict-t2-s5',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Second Term',
    order: 13,
    title: 'Database Concepts (Tables/Records)',
    summary:
      'Structured Databases & DBMS, hierarchical bits-to-database model (Field, Record, Table, Primary Key, Foreign Key), Data Types, Forms, Queries, and Reports.',
    readMinutes: 17,
    notes: [],
    introduction:
      'Imagine a national exam body tracking two million candidates across thirty-six states, nine subjects each, fees paid, and center postings—how does a server pull YOUR exact result in 0.1 seconds without mixing up two students named "Chinedu Okafor"? Not from scattered folders—from a structured Relational Database managed cleanly by unique Primary Keys!',
    definitions: [
      { term: 'Database', meaning: 'Organized, electronically stored collection of related records structured for instant searching, sorting, updating, and reporting.' },
      { term: 'DBMS (Database Management System)', meaning: 'Software managing creation, security, querying, and integrity of databases (e.g., Microsoft Access, MySQL, PostgreSQL, SQLite, Oracle).' },
      { term: 'Field (Column / Attribute)', meaning: 'Single category of data stored across every record in a table (e.g., AdmissionNo, Surname, DateOfBirth).' },
      { term: 'Record (Row / Tuple)', meaning: 'Complete set of related fields describing one single person, book, or transaction (one entire horizontal row).' },
      { term: 'Primary Key vs Foreign Key', meaning: 'A Primary Key uniquely identifies every record in its own table with ZERO duplicates or blanks (e.g., StudentID); a Foreign Key links cleanly to a Primary Key in another table.' },
    ],
    formulas: [
      { label: 'Data Storage Hierarchy', expression: 'Bit  <  Byte (Character)  <  Field (Column)  <  Record (Row)  <  Table (File)  <  Database', notes: 'Wait: Memorize this exact 6-level upward hierarchy—a favourite objective & theory question!' },
      { label: 'Four Access / Relational Database Objects', expression: 'Tables (Store Raw Data)  |  Queries (Ask/Filter Questions)  |  Forms (Friendly Data Entry)  |  Reports (Print Summaries)', notes: 'Queries NEVER store separate duplicate student data; they ask live questions straight from linked Tables!' },
    ],
    sections: [
      {
        heading: 'Designing Relational Tables, Data Types, and Primary Keys',
        paragraphs: [
          'Every column in a clean Table takes an exact Data Type: Text/Short Text (names, phone numbers with leading zeros like "0803..."), Number/Integer (scores, quantities), Currency (₦ prices), Date/Time (admission dates), and Boolean Yes/No (FeePaid). Never make "StudentName" a Primary Key—two cousins can share the same name! Instead use StudentID or JAMBRegNo.',
          'Flat-file databases shove everything into one giant messy table repeating student addresses endlessly. Relational databases (RDBMS) split Students, Subjects, and ExamScores into linked separate tables via Foreign Keys—slashing duplication and update contradictions.',
        ],
      },
      {
        heading: 'Forms, Queries, and Printable Reports in DBMS',
        paragraphs: [
          'School bursars rarely type directly inside raw datasheet grids—they enter cash receipts cleanly through a user-friendly Form enforcing validation checks (e.g., blocking ages < 5 or negative fees!).',
          'Queries filter millions of rows immediately (e.g., SQL: SELECT Surname, Score FROM Results WHERE Class = "SS2" AND Score >= 70), while Reports format sorted, totalled output neatly for printing official transcripts.',
        ],
      },
    ],
    typesList: [
      { name: 'Flat-File Database', description: 'Single standalone table (like one CSV/Excel contact list).', example: 'Simple for tiny lists; repeats data heavily at scale.' },
      { name: 'Relational Database (RDBMS)', description: 'Multiple normalized tables linked cleanly via Primary/Foreign Keys.', example: 'MySQL, PostgreSQL, MS Access, Banking/School ERPs.' },
      { name: 'Core Data Types', description: 'Text (alphanumeric), Integer/Float (math), Currency, Date/Time, Boolean (True/False).', example: 'Phone numbers use Text so leading zero "080..." never disappears!' },
    ],
    characteristics: [
      'A Primary Key MUST be 100% unique and NEVER null/blank.',
      'Storing Nigerian phone numbers ("08031234567") as Text preserves the leading 0.',
      'Forms ease safe user input; Queries filter/sort; Reports format clean printouts.',
      'Data validation rules catch typos at entry time before bad data enters tables.',
    ],
    advantages: [
      'Eliminates redundant duplicate storage and mismatched address errors across departments.',
      'Queries retrieve specific subsets across millions of citizens in fractions of a second.',
      'Role-based passwords restrict confidential salary or exam edits to authorized staff.',
    ],
    disadvantages: [
      'Requires careful initial table schema design before importing thousands of records.',
      'Single centralized database server failure halts all terminals unless backed up redundantly.',
      'Enterprise DBMS software and specialist administrators cost significantly more than simple spreadsheets.',
    ],
    table: {
      title: 'Students Table Example (Fields, Data Types & Records)',
      headers: ['StudentID (PK)', 'FullName (Text)', 'DOB (Date)', 'Boarding (Boolean)', 'Balance (Currency)'],
      rows: [
        ['STU-1041', 'Amina Bello', '2009-04-18', 'Yes', '₦0.00'],
        ['STU-1042', 'Chidi Okafor', '2009-11-02', 'No', '₦15,000.00'],
        ['STU-1043', 'Amina Bello', '2010-01-25', 'Yes', '₦5,000.00'],
      ],
    },
    diagram: {
      title: 'Relational Link (1-to-Many) Between Two Tables',
      ascii: `[STUDENTS TABLE]                         [EXAM_SCORES TABLE]\n  StudentID (PK) <----1---------∞----->  ScoreID (PK)\n  FullName                               StudentID (FK)\n  ClassLevel                             SubjectCode | Score`,
      description: 'One StudentID in Students links cleanly to many Subject scores in Exam_Scores via Foreign Key without repeating name/class everywhere.',
    },
    workedExamples: [
      {
        problem: 'A school library stores books with fields: BookTitle, AccessionNo, Author, YearPublished, IsAvailable. Pick the rightful Primary Key and assign clean Data Types.',
        steps: [
          'Step 1 (Primary Key): Two copies of the same textbook share identical BookTitle and Author—ONLY AccessionNo uniquely tags each physical library book (so AccessionNo = Primary Key!).',
          'Step 2 (Data Types): AccessionNo -> Text (alphanumeric e.g., LIB-0045); BookTitle/Author -> Text; YearPublished -> Number (Integer); IsAvailable -> Boolean (Yes/No).',
        ],
        answer: 'Primary Key: AccessionNo (unique per physical copy); Types: Text, Text, Text, Number, Boolean.',
      },
      {
        problem: 'An ICT store table has 6 columns (ItemCode, ItemName, Brand, UnitPrice, StockQty, ReorderFlag) and 140 rows of equipment. State (a) number of Fields, (b) number of Records, and (c) which object prints a tidy low-stock report for the Principal.',
        steps: [
          'Step 1: Columns = Attributes/Fields -> 6 Fields.',
          'Step 2: Rows = Records/Tuples -> 140 Records.',
          'Step 3: Filter StockQty <= 5 via a Query, then format professionally for printing using a REPORT object.',
        ],
        answer: '6 Fields, 140 Records; combine a Query filter with a Report for printing.',
      },
    ],
    keyPoints: [
      'Data Hierarchy runs: Bit < Byte < Field < Record < Table < Database.',
      'A Field is one column attribute; a Record is one full horizontal row entity.',
      'Primary Keys must be strictly unique and non-null to identify every record reliably.',
      'Store phone numbers and ID codes as Text to preserve leading zeros and hyphens.',
      'Use Tables to store, Forms to enter safely, Queries to filter/search, and Reports to print.',
    ],
    topicSummary:
      'Relational databases organize massive real-world records into linked Tables governed by Primary Keys, typed Fields, protective Forms, instant Queries, and clean Reports.',
    practiceQuestions: [
      { question: 'Arrange these six database terms from smallest to largest: Table, Field, Bit, Database, Record, Byte.', answer: 'Bit -> Byte -> Field -> Record -> Table -> Database.', explanation: 'Each level groups multiple items from the tier immediately below.' },
      { question: 'Why is "PhoneNumber" or "StudentName" unsafe as a Primary Key compared with "AdmissionNumber"?', answer: 'Two students can share identical names or switch/share family phones; AdmissionNumber is guaranteed permanently unique and non-blank per student.', explanation: 'Primary Keys forbid duplicates and null entries.' },
      { question: 'Why should phone numbers like 08023456789 be saved as Text data type rather than Number?', answer: 'Numeric types automatically strip leading zeros (turning 0802... into 802...), whereas Text keeps every digit intact.', explanation: 'Use Number types strictly for fields you perform arithmetic on.' },
      { question: 'Differentiate the four core DBMS objects: Table, Form, Query, and Report.', answer: 'Table stores raw records; Form offers structured data-entry screen; Query searches/filters records by condition; Report formats clean summaries for printing.', explanation: 'Separating storage, input, querying, and printing improves accuracy.' },
      { question: 'What is a Foreign Key in a relational database?', answer: 'A field in one table storing the Primary Key value of a related record in another table to establish a clean relationship.', explanation: 'Enables multi-table joins without duplicating personal details.' },
      { question: 'State two advantages of a Relational Database over storing all student records in one plain spreadsheet.', answer: 'Minimal duplicate data/update anomalies, enforced data-type validation, and fast multi-user concurrent querying.', explanation: 'Relational structure scales cleanly to millions of rows.' },
    ],
  },
  {
    id: 'ng-ict-t2-s6',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Second Term',
    order: 14,
    title: 'Basic Logic & Flowcharts',
    summary:
      'Computational problem solving, Algorithms, Pseudocode, standard ANSI Flowchart symbols (Oval, Parallelogram, Rectangle, Diamond, Arrows), Sequence/Selection/Iteration, and Logic Gates (AND, OR, NOT).',
    readMinutes: 17,
    notes: [],
    introduction:
      'Long before a programmer types a single line of Python or JavaScript, engineers sketch the exact step-by-step recipe on paper—catching missing conditions, infinite loops, and wrong calculations BEFORE wasting hours debugging code! Flowcharts, structured pseudocode, and binary Logic Gates (AND, OR, NOT) form the timeless visual grammar of computer science.',
    definitions: [
      { term: 'Algorithm', meaning: 'Finite, unambiguous, step-by-step sequence of precise instructions guaranteed to solve a well-defined problem cleanly.' },
      { term: 'Pseudocode', meaning: 'Structured English-like outline mimicking programming control flow (IF/ELSE, WHILE, INPUT, PRINT) without strict language syntax rules.' },
      { term: 'Flowchart', meaning: 'Standardized diagrammatic map showing program steps and decisions using shaped boxes connected by directional arrows.' },
      { term: 'Loop / Iteration', meaning: 'Control structure repeating a block of instructions automatically until a specified stopping condition becomes true or false.' },
      { term: 'Logic Gate (AND, OR, NOT)', meaning: 'Elementary digital hardware switch taking binary inputs (0/1) and producing one deterministic binary output per its Truth Table.' },
    ],
    formulas: [
      { label: 'Three Structured Programming Controls', expression: '1. SEQUENCE (Step after step)   |   2. SELECTION (IF/ELSE branching)   |   3. ITERATION (WHILE/FOR loops)', notes: 'Wait: EVERY software program ever written is built from combinations of just these three controls!' },
      { label: 'Basic Logic Gate Rules', expression: 'AND (A·B): 1 only if BOTH=1  |  OR (A+B): 1 if AT LEAST ONE=1  |  NOT (Ā): flips 1<->0', notes: 'Wait: For 2 inputs A,B check all 4 combinations (00, 01, 10, 11) cleanly in every Truth Table!' },
    ],
    sections: [
      {
        heading: 'Standard ANSI Flowchart Symbols and Tracing Algorithms',
        paragraphs: [
          'Every flowchart must use standard shapes unambiguously: (1) Oval / Terminator marks START and STOP; (2) Parallelogram handles INPUT / OUTPUT (Read score, Print average); (3) Rectangle handles PROCESSING calculations (Total = A + B); (4) Diamond asks a YES/NO DECISION branching out along two labelled paths; and (5) Directional Flowlines (arrows) prevent confusion.',
          'Always dry-run ("desk-check") every flowchart using sample test values in a Trace Table before coding—watching carefully that every Diamond outputs YES and NO clearly and loops actually terminate instead of spinning forever!',
        ],
      },
      {
        heading: 'Introduction to Binary Logic Gates (AND, OR, NOT)',
        paragraphs: [
          'Inside the CPU ALU, billions of microscopic logic gates realize arithmetic and IF-decisions physically! An AND gate outputs HIGH (1) ONLY when ALL inputs are 1 (like requiring BOTH ATM Card AND Correct PIN). An OR gate outputs 1 whenever ANY input is 1 (like ringing an alarm if Front Door OR Back Window triggers).',
          'A NOT gate (Inverter) takes a single input and flips it cleanly: 0 becomes 1, and 1 becomes 0. Combining AND/OR/NOT builds NAND, NOR, and full binary adders.',
        ],
      },
    ],
    typesList: [
      { name: 'Sequence Flow', description: 'Top-to-bottom single execution path (Input -> Compute -> Print).', example: 'Area = Length × Breadth.' },
      { name: 'Selection (Branching)', description: 'Diamond YES/NO split (IF Score >= 50 THEN "Pass" ELSE "Resit").', example: 'Routes data dynamically per condition.' },
      { name: 'Iteration (Looping)', description: 'Arrow looping backward to repeat steps while Count <= 10.', example: 'Processes 1,000 student grades cleanly with one routine.' },
    ],
    characteristics: [
      'A valid algorithm MUST be clear, unambiguous, have valid inputs/outputs, and terminate in finite steps.',
      'Flowcharts start with one Oval (Start) and end at an Oval (Stop).',
      'Decision Diamonds strictly have one incoming arrow and two clear outgoing YES/NO branches.',
      'NOT has 1 input; AND and OR typically take 2+ inputs.',
    ],
    advantages: [
      'Flowcharts make hidden logic flaws immediately visible to classmates and teachers.',
      'Pseudocode translates rapidly into Python, C, Java, or BASIC without rewriting logic.',
      'Truth Tables verify security rules (Card + PIN AND-gate) with 100% mathematical precision.',
    ],
    disadvantages: [
      'Huge enterprise programs create gigantic wall-sized flowcharts that are hard to update on paper.',
      'Forgetting to increment a loop counter causes an endless "infinite loop" freeze.',
      'Drawing wrong shapes (Rectangle for Input instead of Parallelogram) violates standard convention.',
    ],
    table: {
      title: 'Truth Table for 2-Input AND, OR, and NOT Gates',
      headers: ['Input A', 'Input B', 'A AND B', 'A OR B', 'NOT A'],
      rows: [
        ['0', '0', '0', '0', '1'],
        ['0', '1', '0', '1', '1'],
        ['1', '0', '0', '1', '0'],
        ['1', '1', '1', '1', '0'],
      ],
    },
    diagram: {
      title: 'Standard Flowchart Symbols & Even/Odd Check Flow',
      ascii: `      ( START )                  [Oval = Terminator]\n          |\n     / Read N /                  [Parallelogram = Input]\n          |\n  < Is N mod 2 = 0 ? > --NO--> / Print "Odd" / --+\n          | YES                                  |\n  / Print "Even" /                               |\n          |                                      |\n          +----------------> ( STOP ) <----------+`,
      description: 'Ovals begin and end execution, Parallelograms read/print N, and a Diamond splits cleanly along YES and NO branches.',
    },
    workedExamples: [
      {
        problem: 'Write clean pseudocode that reads 3 test scores (S1, S2, S3), computes their average AVG, and prints "Distinction" if AVG >= 75, "Pass" if AVG >= 50, else "Fail". Trace for inputs 80, 72, 88.',
        steps: [
          'Pseudocode: START -> INPUT S1, S2, S3 -> AVG = (S1 + S2 + S3) / 3 -> IF AVG >= 75 THEN PRINT "Distinction" ELSE IF AVG >= 50 THEN PRINT "Pass" ELSE PRINT "Fail" -> STOP.',
          'Trace (80, 72, 88): AVG = (80 + 72 + 88) / 3 = 240 / 3 = 80.',
          'Check condition: 80 >= 75 is TRUE -> Prints "Distinction".',
        ],
        answer: 'AVG = 80 -> Outputs "Distinction".',
      },
      {
        problem: 'Compute Output X = (A AND B) OR (NOT A) when Input A = 0 and Input B = 1.',
        steps: [
          'Step 1 (A AND B): 0 AND 1 = 0.',
          'Step 2 (NOT A): NOT 0 = 1.',
          'Step 3 (Combine with OR): 0 OR 1 = 1.',
        ],
        answer: 'Output X = 1.',
      },
    ],
    keyPoints: [
      'Algorithms give finite, clear step-by-step instructions; Pseudocode writes them cleanly in structured text.',
      'Flowchart symbols: Oval (Start/Stop), Parallelogram (Input/Output), Rectangle (Process), Diamond (Decision).',
      'Every program rests on Sequence, Selection (IF/ELSE), and Iteration (Loops).',
      'AND outputs 1 iff all inputs=1; OR outputs 1 if any input=1; NOT inverts 0<->1.',
      'Always dry-run algorithms with sample boundary inputs before writing actual code.',
    ],
    topicSummary:
      'Algorithms, pseudocode, standardized flowchart diagrams, and elementary AND/OR/NOT logic gates connect human problem-solving cleanly to digital computer execution.',
    practiceQuestions: [
      { question: 'Name the exact flowchart shape used for (a) Start/Stop, (b) Reading Keyboard Input, (c) Calculating Total = P × Q, and (d) Checking Age >= 18.', answer: '(a) Oval/Terminator, (b) Parallelogram, (c) Rectangle, (d) Diamond.', explanation: 'Standard ANSI shapes make flowcharts universally readable.' },
      { question: 'State four essential properties of a good algorithm.', answer: 'Clear/unambiguous steps, well-defined inputs, definite finite termination (no infinite loop), and produces valid output.', explanation: 'Ambiguous or endless procedures are not valid algorithms.' },
      { question: 'Explain the three fundamental control structures used in structured programming.', answer: 'Sequence (instructions run straight in order), Selection (branching via IF/ELSE decisions), and Iteration (repeating via loops until condition clears).', explanation: 'Together they express all computable logic.' },
      { question: 'Given A = 1 and B = 0, evaluate (a) A AND B, (b) A OR B, and (c) NOT B.', answer: '(a) 1 AND 0 = 0; (b) 1 OR 0 = 1; (c) NOT 0 = 1.', explanation: 'Apply standard two-value Boolean truth tables.' },
      { question: 'Why is dry-running (Trace Table) a flowchart important before writing Python or C code?', answer: 'It catches missing branches, wrong formulas, and infinite loops cheaply on paper early.', explanation: 'Fixing design flaws on paper takes seconds compared with debugging complex code.' },
      { question: 'Give a real-life security analogy for an AND gate vs an OR gate.', answer: 'AND gate: ATM cash release needing BOTH physical card AND right PIN; OR gate: Fire alarm ringing if kitchen smoke detector OR hallway pull-switch activates.', explanation: 'Everyday logic mirrors digital gates directly.' },
    ],
  },
  {
    id: 'ng-ict-t2-s7',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Second Term',
    order: 15,
    title: 'Computer Maintenance & Antivirus',
    summary:
      'Preventive hardware care (cleaning, dust, ventilation, UPS/stabilizer), software maintenance (OS updates, disk cleanup, startup control), and malware defence (Virus, Worm, Trojan, Ransomware).',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why do some school computers slow down to a crawl, overheat loudly, and lose entire term folders within eighteen months while carefully maintained lab PCs run smoothly for seven years? Hardware and software deteriorate silently under dust blankets, voltage surges, bloated startup junk, and USB-borne malware unless cleaned proactively!',
    definitions: [
      { term: 'Preventive Maintenance', meaning: 'Routine hardware and software servicing—dusting fans, checking UPS batteries, updating patches, and scanning disks—BEFORE sudden crashes happen.' },
      { term: 'Malware', meaning: 'Umbrella term ("Malicious Software") covering Viruses, Worms, Trojans, Spyware, Adware, and Ransomware coded to steal, encrypt, or damage data.' },
      { term: 'Computer Virus vs Worm', meaning: 'A Virus attaches inside host files/USB executables requiring human launching to spread; a Worm self-replicates automatically across network links without needing host files.' },
      { term: 'Trojan Horse & Ransomware', meaning: 'A Trojan hides malicious code inside innocent-looking free apps/games; Ransomware encrypts victims’ files and demands cash payment for decryption keys.' },
      { term: 'Antivirus Software', meaning: 'Utility scanning RAM, downloads, and USB drives against known virus signatures and suspicious behaviour to quarantine or delete threats cleanly.' },
    ],
    formulas: [
      { label: 'Two-Front Maintenance Formula', expression: 'Physical Care (Dry Dusting + Cool Airflow + UPS)  +  Digital Care (Updates + Antivirus + Cloud Backup)', notes: 'Wait: NEVER block laptop bottom/side exhaust vents by placing hot laptops directly on soft beds or pillows!' },
      { label: 'Malware Infection Defence', expression: 'Updated OS + Active Antivirus + Scan Every External USB + Zero Pirated Cracks  =  Clean Machine', notes: 'Most school-lab infections walk straight in via un-scanned student flash drives containing hidden shortcut viruses!' },
    ],
    sections: [
      {
        heading: 'Physical Cleaning, Cooling, and Power Hygiene',
        paragraphs: [
          'Dust acts like a winter blanket around CPU heatsink fins—trapping deadly heat that throttles speed and weakens solder joints. Gently blow out desktop vents using compressed dry air or soft anti-static brushes (NEVER wet cloths inside ports!), wipe screens ONLY with lightly dampened microfibre cloths, and never vacuum open motherboards with domestic carpet vacuums that generate destructive static electricity.',
          'Always connect desktops through an Automatic Voltage Regulator (AVR) stabilizer plus a healthy UPS battery so sudden NEPA surges or brownouts cannot corrupt open OS sectors.',
        ],
      },
      {
        heading: 'Software Hygiene, Malware Types, and Antivirus Quarantine',
        paragraphs: [
          'Boost sluggish computers without spending cash: uninstall unused bloatware apps, trim heavy apps auto-launching at Startup (Task Manager -> Startup), run Disk Cleanup on temporary files, and apply official OS security patches promptly.',
          'Know your digital enemies cleanly: Viruses latch onto files; Worms flood Wi-Fi/LAN traffic; Trojans disguise inside pirated "free cracked games"; Spyware secretly logs keystrokes/bank PINs; Ransomware locks every school file until backed up copies bail you out!',
        ],
      },
    ],
    typesList: [
      { name: 'Hardware Care Tools', description: 'Soft microfibre screen cloth, compressed air blower, contact brush, UPS & surge protector.', example: 'Clean vents quarterly before harmattan dust clogs fans.' },
      { name: 'System Speed Utilities', description: 'Disk Cleanup, Task Manager Startup tab, SSD Trim / HDD Defragmenter, Backup sync.', example: 'Note: Defragment spinning HDDs ONLY—never waste SSD writes defragmenting flash!' },
      { name: 'Common Malware Families', description: 'Virus (host-attached), Worm (network auto-spreader), Trojan (fake innocent file), Spyware, Ransomware.', example: 'USB shortcut virus hides real folders behind fake .lnk icons.' },
    ],
    characteristics: [
      'Symptoms of infection include sudden slowdowns, unknown pop-ups, hijacked browser homepages, and missing/locked files.',
      'Antivirus must update its threat signature database continuously to recognize newly released malware.',
      'Quarantine locks suspicious infected files harmlessly aside so users check before permanent deletion.',
      'Offline 3-2-1 external backups are the ultimate cure if Ransomware strikes.',
    ],
    advantages: [
      'Routine fan dusting and UPS backup double computer hardware life reliably.',
      'Automated antivirus USB scanning protects shared school computers against student flash transfers.',
      'Disabling unwanted Startup programs cuts laptop boot time in half cleanly.',
    ],
    disadvantages: [
      'Running TWO competing third-party antivirus suites simultaneously slows PCs dramatically and causes conflicts.',
      'Outdated expired antivirus gives false security against modern threats.',
      'Cleaning screens with harsh window glass spray strips anti-glare coatings permanently.',
    ],
    table: {
      title: 'Five Common Malware Threats Compared',
      headers: ['Threat Type', 'How It Spreads / Enters', 'Primary Harm', 'Best Countermeasure'],
      rows: [
        ['Virus', 'Attaches to host program / USB autorun file', 'Corrupts/deletes files on launch', 'Scan USB drives; updated Antivirus'],
        ['Worm', 'Self-replicates rapidly over LAN/Wi-Fi', 'Clogs bandwidth & crashes servers', 'OS firewall & prompt security patches'],
        ['Trojan Horse', 'Disguised inside fake "cracked" games/apps', 'Opens secret hacker backdoor', 'Download ONLY from official trusted stores'],
        ['Spyware / Keylogger', 'Bundled silently in shady installs/links', 'Steals banking passwords & keystrokes', 'Antivirus + Multi-Factor Auth (MFA)'],
        ['Ransomware', 'Phishing email links / vulnerable RDP', 'Encrypts all files demanding ransom', 'Unplugged offline/cloud backup recovery!'],
      ],
    },
    diagram: {
      title: 'Safe USB & Download Screening Workflow',
      ascii: `[Insert USB / Download File] -> [1. Wait: Do NOT Double-Click Blindly!]\n                                        |\n                               [2. Right-Click -> Antivirus Scan]\n                                        |\n                 +----------------------+----------------------+\n                 | Clean                                       | Threat Flagged\n                 v                                             v\n           [Open Safely]                         [Quarantine / Delete Immediately!]`,
      description: 'Scanning external drives and internet installers before execution stops Viruses and Trojans at the digital gate.',
    },
    workedExamples: [
      {
        problem: 'After Harmattan season, Emeka’s 2-year-old laptop fan roars loudly, battery drains quickly, and the laptop shuts down suddenly whenever rested on his foam mattress. Identify 2 physical maintenance fixes.',
        steps: [
          'Fix 1 (Ventilation): Placing a laptop on soft beds/mattresses smothers intake vents. Always rest it on a flat hard desk or ventilated cooling stand.',
          'Fix 2 (Dust Removal): Use compressed air blasts through vents (or technician cleaning) to clear trapped Harmattan lint coating the internal heatsink fins.',
        ],
        answer: 'Use strictly on hard flat surfaces for airflow and clean accumulated Harmattan dust from heatsink/fan vents.',
      },
      {
        problem: 'A school bursar clicks a fake "NEPA Bill Invoice.zip" attachment; hours later every spreadsheet renames to ".locked" with a ransom note demanding cryptocurrency. Explain why paying is discouraged and how preventive backup saves the school.',
        steps: [
          'Step 1: Paying cyber-criminals offers zero guarantee of decryption and funds further attacks.',
          'Step 2: Disconnect infected PC from Wi-Fi/LAN immediately to prevent Worm/Ransomware spread to other school desktops.',
          'Step 3: Wipe/reformat cleanly and restore yesterday’s uncorrupted files straight from the school’s disconnected external USB drive or versioned Cloud Backup!',
        ],
        answer: 'Disconnect PC from network immediately, wipe clean, and restore verified files from offline/cloud 3-2-1 backup.',
      },
    ],
    keyPoints: [
      'Preventive maintenance pairs dry fan dusting, hard flat desk airflow, and UPS backup with OS/antivirus updates.',
      'Never use water or household glass cleaners directly on monitors or live ports.',
      'Distinguish Virus (needs host file), Worm (self-spreads on network), Trojan (fake innocent app), and Ransomware (encrypts data).',
      'Quarantine isolates suspicious files safely; keep only ONE active antivirus engine running.',
      'Offline/cloud backups guarantee swift recovery without surrendering to ransomware.',
    ],
    topicSummary:
      'Consistent physical dusting, voltage protection, software updates, safe USB scanning, and redundant backups keep computer systems fast, cool, and resilient against malware.',
    practiceQuestions: [
      { question: 'Differentiate a computer virus from a computer worm.', answer: 'A virus attaches itself inside host files/programs requiring user execution to spread; a worm replicates independently across network connections without needing host files.', explanation: 'Patching OS network holes halts worms while USB scanning blocks viruses.' },
      { question: 'Why is resting a working laptop on a blanket or pillow harmful hardware maintenance?', answer: 'Soft fabric blocks bottom/side air vents, trapping CPU heat and forcing sudden thermal shutdowns or hardware damage.', explanation: 'Always use laptops on flat, hard desks.' },
      { question: 'Explain what Antivirus Quarantine means.', answer: 'Moving detected malicious files into a secure isolated lockbox where they cannot execute or infect other folders while awaiting review/deletion.', explanation: 'Safer than deleting critical shared system files blindly.' },
      { question: 'How does a Trojan Horse trick cautious users, and what is the golden rule against it?', answer: 'It disguises destructive code inside attractive free pirated software or fake downloads; avoid cracked apps and install strictly from official sources.', explanation: 'Free cracked software almost always carries hidden spyware payloads.' },
      { question: 'State two software steps to speed up a slow desktop without buying new hardware.', answer: 'Disable unnecessary heavy apps from Startup, uninstall unused programs, run Disk Cleanup, and scan for background malware.', explanation: 'Frees up RAM and CPU cycles immediately.' },
      { question: 'Why should you NEVER run two heavy antivirus scanners simultaneously on one PC?', answer: 'They compete over identical system files, freezing performance and falsely flagging each other’s scans.', explanation: 'Pick one reliable updated security suite per machine.' },
    ],
  },
  {
    id: 'ng-ict-t2-s8',
    levelId: 'sss',
    subjectId: 'ng-ict',
    term: 'Second Term',
    order: 16,
    title: 'Units of Data: Bit, Byte, KB–TB',
    summary:
      'Data measurement hierarchy (Bit, Nibble, Byte, Kilobyte, Megabyte, Gigabyte, Terabyte), binary 1024 vs decimal 1000 conventions, Mbps vs MB/s internet speed calculations.',
    readMinutes: 16,
    notes: [],
    introduction:
      'Why does a brand-new "500 GB" external hard drive display roughly "465 GB" inside Windows, and why does a "16 Mbps" fibre connection download files at only ~2 MB/s instead of 16 MB/s?! Unraveling Bits vs Bytes and binary 1,024 steps across KB, MB, GB, and TB wipes out those everyday math surprises forever!',
    definitions: [
      { term: 'Bit (Binary Digit)', meaning: 'Smallest indivisible unit of digital data representing a single 0 or 1 state (abbreviated lowercase "b").' },
      { term: 'Nibble & Byte', meaning: 'A Nibble equals 4 bits (one hex digit); a Byte equals 8 bits (abbreviated uppercase "B"), encoding roughly one ASCII character like "A".' },
      { term: 'Kilobyte (KB) & Megabyte (MB)', meaning: '1 KB = 1,024 Bytes (text file); 1 MB = 1,024 KB (high-res photo or short MP3 song).' },
      { term: 'Gigabyte (GB) & Terabyte (TB)', meaning: '1 GB = 1,024 MB (HD movie / mobile RAM); 1 TB = 1,024 GB (large laptop SSD holding ~250,000 photos).' },
      { term: 'Word (Computer Word)', meaning: 'Natural data chunk handled by a CPU in one step (e.g., modern 64-bit processors handle 8-Byte words at once).' },
    ],
    formulas: [
      { label: 'Core Data Conversion Ladder (Binary 1024 Standard)', expression: '8 Bits = 1 Byte  |  1024 B = 1 KB  |  1024 KB = 1 MB  |  1024 MB = 1 GB  |  1024 GB = 1 TB', notes: 'Wait: Note uppercase B = Byte, lowercase b = bit! Dividing or multiplying by 8 converts between bits and Bytes!' },
      { label: 'Network Bandwidth vs Download Speed', expression: 'Download Speed (MB/s)  =  Connection Speed (Mbps) / 8', notes: 'Example: A 24 Mbps ISP line yields at most 24 / 8 = 3.0 MB/s theoretical max download speed!' },
    ],
    sections: [
      {
        heading: 'Bits, Nibbles, Bytes, and Binary Multiplier Steps',
        paragraphs: [
          'Remember the strict case distinction: lowercase "b" stands for bits, uppercase "B" stands for Bytes! Since 1 Byte = 8 bits, 1 Byte holds 2^8 = 256 possible binary patterns—plenty for every uppercase/lowercase letter, digit 0–9, and punctuation mark in standard English ASCII.',
          'In classic ICT/WAEC calculations, each storage step multiplies by 2^10 = 1,024 (sometimes rounded to 1,000 in SI decimal hard-drive marketing: 10^9 bytes vs 2^30 = 1,073,741,824 bytes, explaining why a "500 GB" manufacturer drive shows ~465.6 GiB on Windows!).',
        ],
      },
      {
        heading: 'Solving Storage Capacity and Download Time Problems',
        paragraphs: [
          'Two reliable rules solve any exam problem cleanly: when converting SMALLER -> LARGER units (Bytes -> KB -> MB -> GB), DIVIDE by 1,024 per jump (or divide bits by 8 first to get Bytes). When converting LARGER -> SMALLER units (GB -> MB -> KB -> Bytes), MULTIPLY by 1,024 per jump!',
          'For file transfers and data plans: first match BOTH numerator and denominator to the SAME unit (either both in Megabytes or both in Megabits!) before dividing Size by Speed.',
        ],
      },
    ],
    typesList: [
      { name: 'Micro Units (Bit, Nibble, Byte)', description: '1 bit (0/1), 4 bits (Nibble), 8 bits (1 Byte = 1 character).', example: 'Word "NIGERIA" = 7 ASCII bytes = 56 bits.' },
      { name: 'Medium Units (KB, MB)', description: '1 KB = 1,024 B (2-page essay ~25 KB); 1 MB = 1,024 KB (MP3 song ~4 MB).', example: 'CD holds ~700 MB; 3.5" vintage floppy held 1.44 MB.' },
      { name: 'Large Units (GB, TB, PB)', description: '1 GB = 1,024 MB; 1 TB = 1,024 GB; 1 Petabyte (PB) = 1,024 TB.', example: 'Cloud data centres measure storage in Petabytes & Exabytes.' },
    ],
    characteristics: [
      'Lowercase b = bit; Uppercase B = Byte (1 B = 8 b).',
      '4 bits make 1 Nibble; 2 Nibbles make 1 Byte.',
      'Binary/WAEC standard multiplier between adjacent storage tiers (KB->MB->GB->TB) is 1,024 (= 2^10).',
      'ISPs advertise internet speed in Megabits/sec (Mbps), while file sizes measure in Megabytes (MB).',
    ],
    advantages: [
      'Knowing 1,024 multipliers prevents underestimating USB or data-bundle capacity for videos.',
      'Distinguishing Mbps from MB/s prevents getting fooled by exaggerated ISP adverts.',
      'Prefix scaling (KB -> MB -> GB -> TB -> PB) expresses tiny to astronomical volumes cleanly.',
    ],
    disadvantages: [
      'Marketing firms using decimal 1,000 (GB) while operating systems report binary 1,024 (GiB) confuses buyers.',
      'Confusing "Mb" and "MB" creates an 8× calculation error in exams and data budgeting.',
      'High-definition 4K videos chew through gigabytes unexpectedly on metered mobile plans.',
    ],
    table: {
      title: 'Binary Storage Hierarchy Reference Table',
      headers: ['Unit', 'Symbol', 'Exact Binary Equivalent', 'Typical Real-World Item'],
      rows: [
        ['Bit', 'b', 'Single 0 or 1', 'One binary YES/NO switch'],
        ['Nibble', '—', '4 bits', 'One Hexadecimal digit (0–F)'],
        ['Byte', 'B', '8 bits', 'One typed ASCII letter ("K")'],
        ['Kilobyte', 'KB', '1,024 Bytes', 'Short 200-word plain note'],
        ['Megabyte', 'MB', '1,024 KB (= 1,048,576 B)', 'One crisp smartphone photo or ~3-min MP3'],
        ['Gigabyte', 'GB', '1,024 MB', 'Standard 90-min HD video or phone RAM'],
        ['Terabyte', 'TB', '1,024 GB', 'Modern laptop SSD storing huge media libraries'],
      ],
    },
    diagram: {
      title: 'Step-by-Step Conversion Staircase',
      ascii: `[Bit (b)] <--x8 / ÷8--> [Byte (B)] <--x1024 / ÷1024--> [KB] <--> [MB] <--> [GB] <--> [TB]\n    Rule: Going LEFT (Smaller units) = MULTIPLY; Going RIGHT (Larger units) = DIVIDE!`,
      description: 'Never mix steps: convert bits<->Bytes with factor 8, and step across KB/MB/GB/TB with factor 1,024.',
    },
    workedExamples: [
      {
        problem: 'How many uncompressed 4 MB school photographs fit onto a 16 GB USB flash drive (assume 100% usable capacity using 1 GB = 1,024 MB)?',
        steps: [
          'Step 1 (Match Units to MB): 16 GB = 16 × 1,024 MB = 16,384 MB.',
          'Step 2 (Divide by Photo Size): 16,384 MB / 4 MB per photo = 4,096 photos.',
        ],
        answer: '4,096 photos fit exactly (slightly fewer in practice after tiny file-system formatting overhead).',
      },
      {
        problem: 'A school downloads a 150 MB educational science video over a steady 40 Mbps internet line. Calculate (a) download rate in MB/s and (b) minimum download time in seconds.',
        steps: [
          'Step 1 (Convert Mbps to MB/s): 40 Mbps / 8 = 5 MB/s.',
          'Step 2 (Calculate Time): Time = Total Size / Speed = 150 MB / 5 MB/s = 30 seconds.',
          '(Alternative check in Megabits: 150 MB × 8 = 1,200 Mb; 1,200 Mb / 40 Mbps = 30 s!)',
        ],
        answer: '(a) 5 MB/s max download speed; (b) 30 seconds minimum download time.',
      },
    ],
    keyPoints: [
      '1 Nibble = 4 bits; 1 Byte = 8 bits; lowercase b = bit, uppercase B = Byte.',
      'Binary storage progression multiplies by 1,024 (2^10): Byte -> KB -> MB -> GB -> TB.',
      'Converting Larger to Smaller multiplies; Smaller to Larger divides.',
      'Divide ISP speed in Mbps by 8 to get file transfer speed in MB/s.',
      'Always match units identically (MB with MB, or bits with bits) before dividing!',
    ],
    topicSummary:
      'Fluency with Bits, Nibbles, Bytes, 1,024 binary prefixes (KB–TB), and the ×8 / ÷8 bit-to-Byte bridge makes storage sizing and internet bandwidth math effortless.',
    practiceQuestions: [
      { question: 'Define Bit, Nibble, and Byte, stating how many bits make one Word of size 4 Bytes.', answer: 'Bit = single binary 0/1; Nibble = 4 bits; Byte = 8 bits. A 4-Byte word contains 4 × 8 = 32 bits.', explanation: 'Processor architecture sizes (32-bit vs 64-bit) count bits per native word.' },
      { question: 'How many ASCII Bytes and Bits are needed to store the plain phrase "ICT LAB" (including space)?', answer: '7 characters ("I-C-T- -L-A-B") = 7 Bytes = 7 × 8 = 56 bits.', explanation: 'Even blank space characters occupy 1 full ASCII byte.' },
      { question: 'Convert 3.5 GB into (a) Megabytes (MB) and (b) Kilobytes (KB) using 1,024 factor.', answer: '(a) 3.5 × 1,024 = 3,584 MB; (b) 3,584 × 1,024 = 3,670,016 KB.', explanation: 'Each downward step multiplies by 1,024.' },
      { question: 'Calculate how many bits equal 2 Kilobytes (KB).', answer: '2 KB = 2 × 1,024 = 2,048 Bytes; 2,048 × 8 = 16,384 bits.', explanation: 'First convert KB to Bytes (×1024), then Bytes to bits (×8).' },
      { question: 'Explain why a 64 Mbps data connection downloads at ~8 MB/s rather than 64 MB/s.', answer: 'Mbps measures Megabits per second while file sizes display in Megabytes; dividing 64 / 8 yields 8 MB/s.', explanation: 'Notice case sensitivity: Mb vs MB differs by factor 8.' },
      { question: 'How long will downloading a 600 MB OS image take over a steady 16 Mbps connection?', answer: 'Speed = 16 / 8 = 2 MB/s; Time = 600 MB / 2 MB/s = 300 seconds (5 minutes).', explanation: 'Match Megabytes on top and Megabytes/sec below.' },
    ],
  },
];
