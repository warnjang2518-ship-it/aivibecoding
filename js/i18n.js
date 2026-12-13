/* ==========================================================================
   AI Vibe Code — Bilingual Dictionary (Thai / English)
   ========================================================================== */

window.I18N_DATA = {
  th: {
    pageTitle: 'AI Vibe Code — รายวิชาสร้างซอฟต์แวร์ยุคใหม่ด้วย AI',
    nav: {
      overview: 'ภาพรวมวิชา',
      syllabus: 'บทเรียน',
      lab: 'Prompt Lab',
      tools: 'เครื่องมือ',
      projects: 'โปรเจกต์',
      faq: 'คำถามที่พบบ่อย',
      quiz: 'แบบทดสอบ',
      register: 'ลงทะเบียน',
      menuToggle: 'เปิด/ปิดเมนูนำทาง'
    },
    controls: {
      langLabel: 'เลือกภาษา',
      fontDecrease: 'ลดขนาดตัวอักษร',
      fontReset: 'ขนาดตัวอักษรปกติ',
      fontIncrease: 'เพิ่มขนาดตัวอักษร',
      themeToDark: 'สลับเป็นโหมดกลางคืน',
      themeToLight: 'สลับเป็นโหมดกลางวัน',
      themeLightText: 'กลางวัน',
      themeDarkText: 'กลางคืน',
      templateLabel: 'เลือกแบบ Template:',
      templateAcademic: 'Clean Academic',
      templateTech: 'Modern Tech',
      templateBento: 'Cyber Bento'
    },
    hero: {
      badge: 'VIBE-101 • Project-Based Learning',
      titlePre: 'AI Vibe Code:',
      titleHighlight: 'เปลี่ยนไอเดียเป็นซอฟต์แวร์จริง',
      titlePost: 'ด้วยพลังการกำกับ AI',
      subtitle: 'เรียนรู้กระบวนการพัฒนาซอฟต์แวร์ยุคใหม่แบบ Human-in-the-Loop ตั้งแต่การวางสถาปัตยกรรม การเขียน Prompt เชิงวิศวกรรม การตรวจแก้บั๊ก ไปจนถึงการส่งมอบโปรดักต์ที่ใช้งานได้จริง',
      ctaPrimary: 'ดูแผนการเรียน (6 Modules)',
      ctaSecondary: 'ทดลอง Vibe Prompt Lab',
      metaDurationLabel: 'ระยะเวลาเรียน',
      metaDurationValue: '6 สัปดาห์ (30 ชม.)',
      metaLevelLabel: 'ระดับผู้เรียน',
      metaLevelValue: 'เริ่มต้น — กลาง',
      metaFormatLabel: 'รูปแบบ',
      metaFormatValue: 'ปฏิบัติการ 100%',
      terminalTitle: 'vibe-workflow.sh',
      tab1Label: '1. Prompt',
      tab2Label: '2. Plan',
      tab3Label: '3. Ship',
      viewIllustration: 'ภาพประกอบ',
      viewTerminal: 'Terminal จำลอง',
      illustrationAlt: 'ภาพประกอบผู้เรียนทำงานร่วมกับผู้ช่วย AI เพื่อออกแบบโครงสร้างโค้ดและหน้าเว็บ',
      illustrationTitle: 'Human + AI Co-Creation',
      illustrationSub: 'ผู้เรียนเป็นผู้ออกแบบและตรวจสอบ โดยมี AI ช่วยเร่งความเร็ว'
    },
    terminal: {
      tab1: [
        { type: 'comment', text: '# สั่งงาน AI ด้วยบริบทและเกณฑ์ที่ชัดเจน' },
        { type: 'prompt', text: '> สร้างหน้าเว็บรายวิชา AI Vibe Code ด้วย HTML/CSS/JS' },
        { type: 'line', text: '  - รองรับโหมดกลางวัน/กลางคืน (บันทึกใน localStorage)' },
        { type: 'line', text: '  - สลับภาษา ไทย/อังกฤษ แบบ Real-time' },
        { type: 'line', text: '  - ปรับขนาดตัวอักษรได้ 4 ระดับโดยไม่พัง Layout' }
      ],
      tab2: [
        { type: 'comment', text: '# AI วางโครงสร้างและตรวจสอบข้อจำกัดก่อนลงมือ' },
        { type: 'success', text: '✓ ออกแบบ CSS Variables สำหรับ Light/Dark Theme' },
        { type: 'success', text: '✓ ใช้หน่วย rem ทั้งระบบเพื่อรองรับ Font Scaling' },
        { type: 'success', text: '✓ แยกพจนานุกรม i18n พร้อม attribute data-i18n' }
      ],
      tab3: [
        { type: 'comment', text: '# ตรวจทานโค้ด ทดสอบ Responsive และส่งมอบ' },
        { type: 'success', text: '[PASS] Contrast ratio ผ่านเกณฑ์ WCAG AA ทั้ง 2 โหมด' },
        { type: 'success', text: '[PASS] ทดสอบสลับภาษา TH <-> EN และขนาด 14px-20px' },
        { type: 'prompt', text: '🚀 Ready to deploy: index.html' }
      ]
    },
    overview: {
      eyebrow: 'เกี่ยวกับรายวิชา',
      title: 'Vibe Coding ไม่ใช่แค่การพิมพ์สั่งแล้วรอลุ้น',
      desc: 'รายวิชานี้ฝึกให้คุณเป็น "ผู้กำกับซอฟต์แวร์" ที่ใช้ AI เป็นคู่คิดในการสร้างงานได้อย่างรวดเร็ว แม่นยำ และปลอดภัย โดยยังเข้าใจโครงสร้างและควบคุมคุณภาพโค้ดได้ด้วยตนเอง',
      card1Title: 'Prompt-to-Architecture',
      card1Text: 'ฝึกแปลงความต้องการทางธุรกิจและไอเดียให้เป็นสเปก โครงสร้างไฟล์ และ Prompt ที่ AI เข้าใจตรงกันตั้งแต่ครั้งแรก',
      card2Title: 'Context & Rules Mastery',
      card2Text: 'เรียนรู้การป้อนบริบท โค้ดอ้างอิง และกฎการเขียนโค้ด เพื่อให้ AI สร้างผลลัพธ์ที่สม่ำเสมอตลอดทั้งโปรเจกต์',
      card3Title: 'Review & Debug with AI',
      card3Text: 'จับจุดผิดพลาดของโค้ดที่ AI สร้าง อ่าน Stack Trace วิเคราะห์สาเหตุ และสั่งแก้ไขอย่างเป็นระบบแทนการสุ่มแก้',
      card4Title: 'Rapid UI/UX Prototyping',
      card4Text: 'ออกแบบหน้าเว็บ Responsive ระบบธีม และลูกเล่นโต้ตอบด้วย HTML, CSS และ JavaScript ภายในเวลาอันสั้น',
      card5Title: 'API & Full-Stack Flow',
      card5Text: 'เชื่อมต่อข้อมูลจริง REST API, JSON และการจัดเก็บสถานะ เพื่อยกระดับจากหน้าเว็บนิ่งเป็นเว็บแอปพลิเคชัน',
      card6Title: 'Security & Quality Gate',
      card6Text: 'ตรวจสอบช่องโหว่พื้นฐาน การจัดการคีย์ลับ (Secrets) และแนวทางทดสอบก่อนนำซอฟต์แวร์ขึ้นใช้งานจริง',
      compareOldLabel: 'การลองผิดลองถูกทั่วไป',
      compareOldTitle: 'Copy-Paste แบบไร้ทิศทาง',
      compareOldText: 'สั่ง AI สั้นๆ ได้โค้ดมาแล้วรันไม่ได้ แก้ไปแก้มาจนโค้ดพังทั้งไฟล์ ไม่เข้าใจว่าส่วนไหนทำหน้าที่อะไร',
      compareNewLabel: 'แนวทาง AI Vibe Code',
      compareNewTitle: 'Structured Vibe Engineering',
      compareNewText: 'วางแผนทีละขั้น แบ่งโมดูลชัดเจน กำหนดเกณฑ์ตรวจรับ และให้ AI ช่วยเขียนพร้อมตรวจสอบคุณภาพร่วมกัน',
      workflowAlt: 'ภาพประกอบขั้นตอนการทำงานแบบ 3 ระยะ: ร่างสเปก ตรวจสอบโค้ด และส่งมอบเว็บแอป',
      workflowTitle: 'กระบวนการ 3 ขั้นตอน: Prompt → Verify → Ship',
      workflowDesc: 'หัวใจของรายวิชาคือการวางแผนให้ชัดก่อนสั่งเขียนโค้ด จากนั้นตรวจสอบความถูกต้องด้วยสายตาและเครื่องมือทดสอบ ก่อนเผยแพร่ผลงานจริง',
      workflowPoint1: '1. Blueprint & Prompt — กำหนดเป้าหมาย โครงสร้างไฟล์ และข้อจำกัดให้ชัดเจน',
      workflowPoint2: '2. Inspect & Refine — อ่านทำความเข้าใจโค้ด ตรวจจุดผิดพลาด และปรับปรุงร่วมกับ AI',
      workflowPoint3: '3. Test & Deploy — ทดสอบบนหลายขนาดหน้าจอและเผยแพร่ขึ้นระบบจริง'
    },
    syllabus: {
      eyebrow: 'แผนการเรียน 6 สัปดาห์',
      title: 'โครงสร้างเนื้อหารายวิชา (Curriculum)',
      desc: 'ออกแบบให้เรียนจากพื้นฐานความคิดสู่การลงมือสร้างโปรเจกต์จริงทีละขั้น คลิกแต่ละบทเรียนเพื่อดูหัวข้อและกิจกรรมปฏิบัติการ',
      expandAll: 'เปิดดูทั้งหมด',
      collapseAll: 'พับเก็บทั้งหมด',
      labPrefix: 'ปฏิบัติการ:'
    },
    modules: [
      {
        tag: 'Module 01',
        title: 'Mindset & Foundations of Vibe Coding',
        summary: 'ทำความเข้าใจบทบาทของ LLM ในงานพัฒนาซอฟต์แวร์ หลักคิด Human-in-the-Loop และการสื่อสารแบบมีโครงสร้าง',
        topics: [
          'วิวัฒนาการของการเขียนโปรแกรมสู่ยุค AI-Native Development',
          'โครงสร้าง Prompt คุณภาพสูง: Role, Context, Constraints, Acceptance Criteria',
          'การแตกปัญหาใหญ่เป็นงานย่อย (Task Decomposition)'
        ],
        lab: 'Workshop ร่าง Blueprint และ System Prompt สำหรับเว็บพอร์ตโฟลิโอ'
      },
      {
        tag: 'Module 02',
        title: 'AI Coding Environments & Agentic Tools',
        summary: 'ตั้งค่าและใช้งานเครื่องมือ AI Coding ยอดนิยมอย่างคล่องตัว ทั้งโหมด Chat, Inline Edit และ Agent',
        topics: [
          'ทำความรู้จัก Cursor, Windsurf, Antigravity และ GitHub Copilot',
          'ความแตกต่างระหว่าง Inline Autocomplete, Multi-file Edit และ Agentic Workflow',
          'การสร้างไฟล์ Rules / Instructions เพื่อคุมสไตล์โค้ดของทีม'
        ],
        lab: 'ตั้งค่า Workspace และสร้างโปรเจกต์แรกด้วย AI Agent ภายใน 30 นาที'
      },
      {
        tag: 'Module 03',
        title: 'Rapid Frontend & Accessible UI Generation',
        summary: 'สั่งสร้างหน้าเว็บที่สวยงาม ใช้งานได้จริง รองรับมือถือ ระบบธีม 2 ภาษา และการเข้าถึง (Accessibility)',
        topics: [
          'การกำหนด Design Tokens, CSS Variables และ Responsive Grid ด้วย Prompt',
          'สร้างฟีเจอร์สลับโหมดกลางวัน/กลางคืน และปรับขนาดตัวอักษรอย่างถูกวิธี',
          'หลักการ Semantic HTML และความเข้ากันได้บนหน้าจอทุกขนาด'
        ],
        lab: 'สร้าง Landing Page ประจำรายวิชาแบบ Responsive พร้อมตัวควบคุม UI ครบชุด'
      },
      {
        tag: 'Module 04',
        title: 'Context Management, Debugging & Code Review',
        summary: 'เทคนิคควบคุมบริบทเมื่อโค้ดขยายตัว การอ่านทำความเข้าใจโค้ด และการแก้บั๊กอย่างเป็นระบบ',
        topics: [
          'การเลือกส่งไฟล์ที่เกี่ยวข้องเข้า Context โดยไม่ให้โมเดลสับสน',
          'วิธีอ่าน Console Error และส่งข้อมูลแวดล้อมให้ AI ช่วยวิเคราะห์จุดผิดพลาด',
          'Checklist ตรวจทานโค้ดที่ AI สร้าง (Logic, Edge Cases, Clean Code)'
        ],
        lab: 'ภารกิจ Debug Clinic: แก้ไขเว็บแอปที่มีบั๊กซ่อนอยู่ 5 จุดด้วย AI'
      },
      {
        tag: 'Module 05',
        title: 'APIs, Data Persistence & Interactive Apps',
        summary: 'ต่อยอดหน้าเว็บให้จัดการข้อมูลได้จริงด้วย JSON, LocalStorage และ Public REST APIs',
        topics: [
          'การออกแบบโครงสร้างข้อมูลและ State Management อย่างง่าย',
          'เชื่อม API ภายนอก การจัดการ Loading State และ Error Handling',
          'ข้อควรระวังด้านความปลอดภัย: API Keys, XSS และ Input Validation'
        ],
        lab: 'พัฒนาเว็บแอปค้นหาและจัดเก็บข้อมูลที่เชื่อม API จริง'
      },
      {
        tag: 'Module 06',
        title: 'Capstone Project, Testing & Deployment',
        summary: 'นำทักษะทั้งหมดมาสร้างผลงานจริง ตั้งแต่ร่างไอเดีย ทดสอบการใช้งาน จนถึงเผยแพร่บนอินเทอร์เน็ต',
        topics: [
          'การเขียนแผนงาน (Spec-first) และทดสอบฟังก์ชันหลักก่อนส่งมอบ',
          'การใช้ Git พื้นฐานเพื่อสำรองเวอร์ชันและทำงานร่วมกับ AI อย่างปลอดภัย',
          'Deploy เว็บไซต์ขึ้น GitHub Pages / Vercel / Cloudflare Pages'
        ],
        lab: 'นำเสนอ Capstone Project พร้อมสาธิตการทำงานจริง'
      }
    ],
    lab: {
      eyebrow: 'ทดลองเปรียบเทียบ',
      title: 'Interactive Vibe Prompt Lab',
      desc: 'ลองเลือกสถานการณ์ด้านล่างเพื่อดูความแตกต่างระหว่าง Prompt ที่คลุมเครือ กับ Prompt แบบ Vibe Engineering ที่ให้ผลลัพธ์แม่นยำกว่า',
      weakTitle: 'Prompt ที่คลุมเครือ (มักได้ผลลัพธ์ไม่ตรงใจ)',
      strongTitle: 'Structured Vibe Prompt (แนะนำ)',
      outputLabel: 'ตัวอย่างผลลัพธ์และโครงสร้างที่ AI สร้างให้:',
      scenarios: [
        {
          id: 'ui',
          label: 'สร้างหน้าเว็บ & ธีม',
          weakPrompt: '"ช่วยสร้างหน้าเว็บคอร์สเรียน AI สวยๆ หน่อย ขอปุ่มเปลี่ยนสีด้วย"',
          weakNote: 'ปัญหา: ไม่ระบุโครงสร้างไฟล์, ไม่มีโทนสี, ไม่ได้บอกว่าปุ่มเปลี่ยนสีต้องจำค่าไว้หรือปรับส่วนไหนบ้าง',
          strongPrompt: '"สร้าง index.html สำหรับรายวิชา AI Vibe Code แยก css/styles.css และ js/app.js ใช้ CSS Variables รองรับ Light/Dark mode บันทึกค่าใน localStorage พร้อมปุ่มสลับภาษา TH/EN และปรับขนาดตัวอักษรด้วยหน่วย rem"',
          strongNote: 'ข้อดี: ระบุสถาปัตยกรรมไฟล์ เกณฑ์การทำงาน และเทคนิค CSS/JS ชัดเจน ลดการแก้ซ้ำหลายรอบ',
          output: `📁 Project Blueprint Generated:
├── index.html      (Semantic sections + data-i18n attributes)
├── css/styles.css  (:root & [data-theme="dark"] + html[data-font-size])
└── js/app.js       (Theme / Lang / FontSize state + localStorage sync)

✓ Accessibility: aria-pressed & aria-expanded wired
✓ Responsive: Grid auto-fit + mobile drawer controls`
        },
        {
          id: 'debug',
          label: 'แก้บั๊ก Layout ล้นจอ',
          weakPrompt: '"เปิดในมือถือแล้วหน้าเว็บเลื่อนซ้ายขวาได้ แก้ให้หน่อย"',
          weakNote: 'ปัญหา: AI ไม่รู้ว่า Element ไหนทำให้ล้น และอาจแก้ด้วยการซ่อน overflow-x จนเนื้อหาขาดหาย',
          strongPrompt: '"เมื่อปรับขนาดตัวอักษรเป็น XL (20px) บนหน้าจอกว้าง 375px พบว่ากล่อง .terminal-body ดันความกว้างเกิน viewport ช่วยตรวจ CSS Grid/Flex และแก้ให้ห่อข้อความหรือ scroll เฉพาะกล่องโค้ดโดยไม่ตัดเนื้อหาส่วนอื่น"',
          strongNote: 'ข้อดี: ระบุเงื่อนไขที่เกิดบั๊ก ขนาดหน้าจอ คลาสเป้าหมาย และพฤติกรรมที่ต้องการอย่างเจาะจง',
          output: `🔍 Root Cause Identified:
1. Grid items lacked min-width: 0; causing long <pre> lines to expand track.
2. .terminal-body needed overflow-x: auto; and word-break: break-word;

🛠️ Applied Fix:
.hero-grid > * { min-width: 0; }
.lab-output pre { white-space: pre-wrap; word-break: break-word; }`
        },
        {
          id: 'api',
          label: 'เชื่อม API & Error Handling',
          weakPrompt: '"ดึงข้อมูลจาก API มาแสดงเป็นการ์ดให้หน่อย"',
          weakNote: 'ปัญหา: ขาดการจัดการสถานะระหว่างโหลด (Loading), กรณีเน็ตหลุด (Error) และกรณีข้อมูลว่าง',
          strongPrompt: '"เขียนฟังก์ชัน fetchCourseProjects(url) ด้วย async/await แสดงสถานะ Loading ระหว่างรอ, จัดการ HTTP error และ network timeout พร้อมปุ่ม Retry และ escape ข้อความก่อนแสดงผลใน DOM"',
          strongNote: 'ข้อดี: ครอบคลุม Happy path, Error path และความปลอดภัยพื้นฐานตั้งแต่รอบแรก',
          output: `async function fetchCourseProjects(url) {
  renderState('loading');
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const items = await res.json();
    renderCards(items); // uses textContent to prevent XSS
  } catch (err) {
    renderError(err.message, () => fetchCourseProjects(url));
  }
}`
        }
      ]
    },
    tools: {
      eyebrow: 'เครื่องมือและเทคโนโลยี',
      title: 'Tech Stack ที่ใช้ในรายวิชา',
      desc: 'เลือกใช้เครื่องมือที่เข้าถึงได้ง่าย มีแพ็กเกจฟรีสำหรับผู้เรียน และใช้งานได้จริงในสายงานพัฒนาซอฟต์แวร์ยุคปัจจุบัน',
      items: [
        {
          name: 'AI Code Editors',
          desc: 'สภาพแวดล้อมเขียนโค้ดที่มี AI Agent ช่วยวางแผน แก้ไขหลายไฟล์พร้อมกัน และรันคำสั่งตรวจสอบได้',
          badge: 'Cursor / Windsurf / Antigravity'
        },
        {
          name: 'Frontier LLMs',
          desc: 'โมเดลภาษาขนาดใหญ่สำหรับช่วยคิดสถาปัตยกรรม เขียนโค้ด วิเคราะห์บั๊ก และสรุปเอกสารเทคนิค',
          badge: 'Gemini / Claude / GPT'
        },
        {
          name: 'Web Core & UI',
          desc: 'พื้นฐานมาตรฐานเว็บ HTML5, Modern CSS (Variables, Grid, Flex) และ Vanilla JavaScript ที่ไม่ต้องพึ่ง Build tool ซับซ้อน',
          badge: 'HTML5 • CSS3 • ES6+'
        },
        {
          name: 'Version Control & Hosting',
          desc: 'จัดเก็บประวัติโค้ดด้วย Git และเผยแพร่เว็บไซต์ออนไลน์ฟรีภายในไม่กี่นาที',
          badge: 'Git / GitHub Pages / Vercel'
        }
      ]
    },
    projects: {
      eyebrow: 'ผลงานและเกณฑ์การประเมิน',
      title: 'ตัวอย่างโปรเจกต์จบ & สัดส่วนคะแนน',
      desc: 'ตลอดรายวิชาผู้เรียนจะได้ลงมือสร้างชิ้นงานจริงที่นำไปต่อยอดเป็นพอร์ตโฟลิโอหรือใช้งานได้ทันที',
      items: [
        {
          title: 'Smart Study Planner',
          desc: 'เว็บแอปจัดการตารางอ่านหนังสือและติดตามความคืบหน้า พร้อมตัวจับเวลา Pomodoro และโหมดถนอมสายตา',
          tags: ['HTML/CSS', 'LocalStorage', 'i18n']
        },
        {
          title: 'Prompt Library Hub',
          desc: 'คลังเก็บ Prompt แยกตามหมวดหมู่งาน ค้นหาแบบ Real-time และคัดลอกไปใช้งานได้ในคลิกเดียว',
          tags: ['JSON Data', 'Filter UI', 'Clipboard API']
        },
        {
          title: 'Micro-SaaS Landing Page',
          desc: 'หน้าเว็บแนะนำผลิตภัณฑ์พร้อมเครื่องคำนวณราคาแบบโต้ตอบ ตารางเปรียบเทียบ และฟอร์มรับข้อมูล',
          tags: ['Responsive', 'A11y', 'Interactive']
        }
      ],
      gradingTitle: 'สัดส่วนการวัดผลรายวิชา (100%)',
      showcaseAlt: 'ภาพประกอบตัวอย่างโปรเจกต์จบแบบ Responsive ทั้งบนแล็ปท็อปและแท็บเล็ต',
      showcaseTitle: 'จากไอเดียในห้องเรียนสู่โปรดักต์ที่ใช้งานได้จริง',
      showcaseDesc: 'ผู้เรียนทุกคนจะได้พัฒนาโปรเจกต์จบที่รองรับทั้งเดสก์ท็อปและมือถือ พร้อมเอกสารอธิบาย Prompt และสถาปัตยกรรมที่ใช้ออกแบบ',
      showcasePoint1: 'ออกแบบ Responsive รองรับหน้าจอมือถือ แท็บเล็ต และคอมพิวเตอร์',
      showcasePoint2: 'มีระบบจัดการข้อมูลหรือลูกเล่นโต้ตอบที่ผู้ใช้ทดสอบได้จริง',
      showcasePoint3: 'ผ่านการตรวจทานโค้ดและนำเสนอแนวคิด Human-in-the-Loop',
      grading: [
        { label: 'ปฏิบัติการรายสัปดาห์ (Weekly Labs 1–5)', percent: 40 },
        { label: 'ภารกิจ Debug Clinic & Code Review', percent: 20 },
        { label: 'โปรเจกต์จบ (Capstone Project & Demo)', percent: 40 }
      ]
    },
    faq: {
      eyebrow: 'คำถามที่พบบ่อย',
      title: 'ข้อสงสัยก่อนเริ่มเรียน',
      desc: 'คำตอบสำหรับคำถามยอดนิยมเกี่ยวกับพื้นฐานที่ต้องมี เครื่องมือ และรูปแบบการเรียน',
      items: [
        {
          q: 'ไม่เคยเขียนโปรแกรมมาก่อน เรียนวิชานี้ได้ไหม?',
          a: 'เรียนได้ครับ รายวิชาเริ่มปูพื้นฐานความเข้าใจโครงสร้างเว็บและการสื่อสารกับ AI ตั้งแต่ Module แรก โดยเน้นให้เข้าใจหลักการทำงานและอ่านโค้ดออก ไม่จำเป็นต้องจำไวยากรณ์ทุกคำสั่งล่วงหน้า'
        },
        {
          q: 'จำเป็นต้องเสียเงินสมัคร AI แบบรายเดือนหรือไม่?',
          a: 'ไม่จำเป็นครับ เครื่องมือหลักส่วนใหญ่มีโควตาฟรีสำหรับผู้เรียนหรือแพ็กเกจเริ่มต้นที่เพียงพอต่อการทำปฏิบัติการและโปรเจกต์จบในรายวิชา'
        },
        {
          q: 'ถ้า AI เขียนโค้ดผิดหรือทำงานไม่ได้ ต้องทำอย่างไร?',
          a: 'นี่คือหัวใจสำคัญของ Module 4 ครับ ผู้เรียนจะได้ฝึกวิธีอ่าน Error, การตรวจสอบเบื้องต้นด้วย Developer Tools และการให้บริบทที่ถูกต้องเพื่อให้ AI แก้บั๊กได้อย่างแม่นยำ'
        },
        {
          q: 'เว็บไซต์ตัวอย่างนี้สร้างด้วยแนวคิด AI Vibe Code หรือไม่?',
          a: 'ใช่ครับ หน้าเว็บนี้ถูกออกแบบและพัฒนาด้วยโครงสร้างมาตรฐานที่สอนในรายวิชา ทั้ง CSS Variables สำหรับ 2 ธีม, ระบบแปลภาษา TH/EN และระบบปรับขนาดตัวอักษรด้วยหน่วย rem'
        }
      ]
    },
    footer: {
      brandNote: 'รายวิชา AI Vibe Code — เอกสารต้นแบบเว็บไซต์เพื่อการศึกษาและฝึกปฏิบัติ',
      backToTop: 'กลับขึ้นด้านบน ↑',
      jumpSyllabus: 'แผนการเรียน',
      jumpLab: 'Prompt Lab'
    },
    collect: {
      eyebrow: 'ระบบเก็บข้อมูลอัตโนมัติ',
      title: 'ลงทะเบียนเรียน & บันทึกสู่ Google Sheet',
      desc: 'ส่งข้อมูลผู้สนใจเรียน คำถามจาก Chatbot และสถิติการใช้งานเข้า Google Sheet อัตโนมัติ (รองรับคิว Offline และซิงค์ทันทีเมื่อออนไลน์)',
      formTitle: 'แบบฟอร์มลงทะเบียน / สอบถามรายวิชา',
      nameLabel: 'ชื่อ - นามสกุล',
      namePlaceholder: 'เช่น สมชาย ใจดี',
      emailLabel: 'อีเมลติดต่อ',
      emailPlaceholder: 'name@example.com',
      levelLabel: 'ระดับพื้นฐานการเขียนโค้ด',
      levelBeginner: 'เริ่มต้น (ไม่เคยเขียนโค้ดมาก่อน)',
      levelIntermediate: 'ปานกลาง (เคยเขียนเว็บหรือโค้ดพื้นฐาน)',
      levelAdvanced: 'มีประสบการณ์ (ใช้ AI ช่วยเร่งงาน)',
      topicLabel: 'หัวข้อที่สนใจเป็นพิเศษ',
      topicPrompt: 'Prompt-to-Architecture',
      topicUi: 'Rapid UI & Accessibility',
      topicDebug: 'Debugging & Code Review',
      topicFullstack: 'APIs & Full-Stack Workflow',
      goalLabel: 'เป้าหมายหรือคำถามเพิ่มเติม',
      goalPlaceholder: 'อยากสร้างโปรเจกต์อะไรในรายวิชานี้...',
      autoSyncLabel: 'เปิดใช้งานการเก็บข้อมูลอัตโนมัติ (บันทึกคำถาม Chatbot และกิจกรรมสำคัญลง Google Sheet เมื่อออนไลน์)',
      submitBtn: 'บันทึกข้อมูลอัตโนมัติ',
      syncNowBtn: 'ซิงค์คิวตอนนี้',
      exportCsvBtn: 'ดาวน์โหลด CSV สำรอง',
      configSummary: 'ตั้งค่าการเชื่อมต่อ Google Apps Script (Sheet ID: 1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k)',
      sheetIdLabel: 'Google Sheet ID ปลายทาง:',
      webAppLabel: 'Google Apps Script Web App URL (วางลิงก์หลัง Deploy Code.gs):',
      webAppPlaceholder: 'https://script.google.com/macros/s/.../exec',
      saveUrlBtn: 'บันทึก URL',
      testUrlBtn: 'ทดสอบการเชื่อมต่อ',
      statusConnected: 'เชื่อมต่อ Google Sheet พร้อมซิงค์อัตโนมัติ',
      statusLocalQueue: 'รอเชื่อมต่อ Web App URL (เก็บลงคิว Offline ไว้ก่อน)',
      queueCountPrefix: 'คิวรอซิงค์:',
      sentCountPrefix: 'ส่งสำเร็จแล้ว:',
      unitItems: 'รายการ',
      savedRemoteMsg: 'บันทึกข้อมูลและส่งเข้า Google Sheet เรียบร้อยแล้ว!',
      savedQueuedMsg: 'บันทึกข้อมูลลงคิวอัตโนมัติแล้ว (จะส่งเข้า Google Sheet ทันทีเมื่อออนไลน์และตั้งค่า Web App URL)',
      urlSavedMsg: 'บันทึก Web App URL เรียบร้อยแล้ว และกำลังซิงค์คิวที่ค้างอยู่...',
      testSuccessMsg: 'เชื่อมต่อ Google Sheet สำเร็จ:',
      testFailMsg: 'ยังไม่สามารถเชื่อมต่อ Web App URL ได้ โปรดตรวจสอบสิทธิ์ Anyone และ URL',
      qrTitle: 'QR Code เปิดเว็บไซต์รายวิชา',
      qrDesc: 'สแกนเพื่อเปิดหน้าเว็บไซต์ AI Vibe Code บนมือถือหรือแชร์ให้ผู้เรียน',
      qrAlt: 'QR Code สำหรับเปิดเว็บไซต์ https://warnjang2518-ship-it.github.io/aivibecoding/',
      qrDownloadPng: 'ดาวน์โหลด PNG',
      qrDownloadSvg: 'ดาวน์โหลด SVG'
    },
    quiz: {
      eyebrow: 'แบบทดสอบวัดความเข้าใจ (10 ข้อ)',
      title: 'แบบทดสอบรายวิชา AI Vibe Code & รายงานผลคะแนน',
      desc: 'กรอกข้อมูลผู้เรียนและทำแบบทดสอบครบทั้ง 10 ข้อ เพื่อดูรายงานผลคะแนนในภาพรวม รายข้อ พร้อมคำอธิบายเฉลย และบันทึกผลเข้า Google Sheet อัตโนมัติ',
      learnerTitle: '1. ข้อมูลผู้เรียนก่อนทำแบบทดสอบ',
      nameLabel: 'ชื่อ - นามสกุล *',
      namePlaceholder: 'เช่น สมหญิง ใจดี',
      studentIdLabel: 'รหัสผู้เรียน / กลุ่มเรียน',
      studentIdPlaceholder: 'เช่น VIBE-001 หรือ กลุ่ม A',
      emailLabel: 'อีเมลผู้เรียน *',
      emailPlaceholder: 'student@example.com',
      levelLabel: 'ระดับพื้นฐาน',
      levelBeginner: 'เริ่มต้น',
      levelIntermediate: 'ปานกลาง',
      levelAdvanced: 'มีประสบการณ์',
      questionsTitle: '2. แบบทดสอบความรู้ (จำนวน 10 ข้อ)',
      answeredLabel: 'ทำไปแล้ว:',
      ofTenSuffix: 'ข้อ',
      questionPrefix: 'ข้อที่',
      submitBtn: 'ส่งคำตอบและดูรายงานคะแนน',
      resetBtn: 'ล้างคำตอบทั้งหมด',
      missingInfoMsg: 'กรุณากรอกชื่อ-นามสกุล และอีเมลผู้เรียนให้ครบถ้วนก่อนส่งคำตอบ',
      incompletePrefix: 'กรุณาตอบให้ครบทั้ง 10 ข้อ (ยังขาดข้อ:',
      reportTitle: '3. รายงานผลคะแนนภาพรวมและรายข้อ',
      learnerLabel: 'ผู้เรียน:',
      idLabel: 'รหัส/กลุ่ม:',
      submittedAtLabel: 'เวลาส่ง:',
      overallScoreLabel: 'คะแนนรวม',
      percentLabel: 'ร้อยละ',
      statusLabel: 'ผลการประเมิน',
      statusExcellent: 'ดีเยี่ยม (ผ่านเกณฑ์)',
      statusPass: 'ผ่านเกณฑ์',
      statusReview: 'ควรทบทวนเพิ่มเติม',
      correctCountLabel: 'ตอบถูก / ผิด',
      recommendationPrefix: 'คำแนะนำ:',
      recExcellent: 'เข้าใจแนวคิด AI Vibe Engineering ครบถ้วน พร้อมต่อยอดสู่ Capstone Project แล้ว',
      recPass: 'ผ่านเกณฑ์พื้นฐาน แนะนำทบทวนข้อที่ตอบผิดเพื่อเสริมความแม่นยำในการกำกับโค้ด',
      recReview: 'แนะนำทบทวน Module ที่ยังตอบผิดในแผนการเรียน แล้วลองทำแบบทดสอบอีกครั้ง',
      printBtn: 'พิมพ์ / บันทึก PDF รายงาน',
      retakeBtn: 'ทำแบบทดสอบใหม่อีกครั้ง',
      syncSavedNote: 'บันทึกผลคะแนนภาพรวมและรายข้อเข้าคิว Google Sheet (แท็บ QuizResults) แล้ว',
      itemReportTitle: 'รายงานผลคะแนนรายข้อ (10 ข้อ)',
      badgeCorrect: '✓ ถูกต้อง (1/1)',
      badgeWrong: '✕ ไม่ถูกต้อง (0/1)',
      yourAnswerLabel: 'คำตอบของคุณ:',
      correctAnswerLabel: 'เฉลยที่ถูกต้อง:',
      explanationLabel: 'คำอธิบาย:',
      questions: [
        {
          topic: 'Module 01 • Mindset',
          q: 'หลักคิด "Human-in-the-Loop" ในแนวทาง AI Vibe Code หมายถึงข้อใด?',
          options: [
            'ให้ AI เขียนโค้ดทั้งหมดแล้วนำไปใช้งานจริงทันทีโดยไม่ต้องอ่าน',
            'ผู้เรียนทำหน้าที่ออกแบบโครงสร้าง กำกับทิศทาง และตรวจสอบคุณภาพโค้ดร่วมกับ AI',
            'ห้ามใช้ AI ช่วยเขียนโค้ด ต้องพิมพ์ทุกบรรทัดด้วยตนเองเท่านั้น',
            'ก๊อปปี้โค้ดจากอินเทอร์เน็ตมาวางรวมกันจนกว่าจะรันผ่าน'
          ],
          correct: 1,
          explain: 'AI Vibe Code เน้นให้มนุษย์เป็น "ผู้กำกับซอฟต์แวร์" ที่วางสถาปัตยกรรมและตรวจทานผลลัพธ์ของ AI อย่างมีระบบ'
        },
        {
          topic: 'Module 01 • Prompting',
          q: 'องค์ประกอบใดช่วยให้ Prompt สำหรับงานพัฒนาซอฟต์แวร์ได้ผลแม่นยำตั้งแต่รอบแรก?',
          options: [
            'พิมพ์คำสั่งสั้นที่สุดเท่าที่จะทำได้ เช่น "สร้างเว็บสวยๆ"',
            'ไม่ระบุเทคโนโลยีเพื่อให้ AI เดาเอาเองทั้งหมด',
            'ระบุ Role, Context, Constraints และเกณฑ์ตรวจรับ (Acceptance Criteria) ให้ชัดเจน',
            'พิมพ์คำสั่งซ้ำประโยคเดิมหลายๆ ครั้งในข้อความเดียว'
          ],
          correct: 2,
          explain: 'การกำหนดบริบท โครงสร้างไฟล์ ข้อจำกัด และเกณฑ์ที่ต้องการ ช่วยลดการเดาของ AI และลดการแก้ไขซ้ำ'
        },
        {
          topic: 'Module 02 • AI Tools',
          q: 'จุดเด่นของ Agentic Workflow ใน AI Code Editor สมัยใหม่คือข้อใด?',
          options: [
            'แก้ไขได้เฉพาะข้อความในช่องค้นหาของเบราว์เซอร์เท่านั้น',
            'สามารถวางแผน แก้ไขหลายไฟล์ประสานกัน และรันคำสั่งตรวจสอบได้',
            'ทำงานได้เฉพาะเมื่อไม่มีไฟล์โค้ดในโปรเจกต์เลย',
            'แทนที่เบราว์เซอร์และระบบฐานข้อมูลทั้งหมดได้โดยไม่ต้อง Deploy'
          ],
          correct: 1,
          explain: 'โหมด Agent ช่วยวางแผน แก้ไขหลายไฟล์พร้อมกัน และทดสอบผลลัพธ์ในเวิร์กสเปซได้อย่างต่อเนื่อง'
        },
        {
          topic: 'Module 02 • Rules & Context',
          q: 'ไฟล์ Rules / Instructions ในเวิร์กสเปซมีประโยชน์หลักอย่างไร?',
          options: [
            'ใช้เก็บภาพพื้นหลังของหน้าจอคอมพิวเตอร์',
            'ช่วยบังคับมาตรฐานการเขียนโค้ดและข้อกำหนดของโปรเจกต์ให้ AI ทำตามสม่ำเสมอ',
            'ใช้ลบประวัติการสนทนาทั้งหมดอัตโนมัติ',
            'ใช้แปลงไฟล์ HTML ให้กลายเป็นไฟล์ PDF'
          ],
          correct: 1,
          explain: 'Rules / Instructions ช่วยคุมสไตล์ โครงสร้าง และกฎความปลอดภัยให้สอดคล้องกันตลอดทั้งโปรเจกต์'
        },
        {
          topic: 'Module 03 • UI & Accessibility',
          q: 'หากต้องการทำฟังก์ชัน "ปรับขนาดตัวอักษรทั้งเว็บไซต์" โดยไม่ให้เลย์เอาต์พัง ควรกำหนดขนาดด้วยหน่วยใดเป็นหลัก?',
          options: [
            'ใช้หน่วย px ตายตัวกับทุกองค์ประกอบ',
            'ใช้หน่วย rem ที่อ้างอิงกับ font-size ของแท็ก <html>',
            'ใช้รูปภาพแทนข้อความทั้งหมดในหน้าเว็บ',
            'ใช้หน่วย pt สำหรับงานสิ่งพิมพ์เท่านั้น'
          ],
          correct: 1,
          explain: 'หน่วย rem จะย่อ-ขยายตามฐานขนาดตัวอักษรของ root (<html>) ทำให้ทุกส่วนปรับสัดส่วนสอดคล้องกัน'
        },
        {
          topic: 'Module 03 • Theme System',
          q: 'เทคนิคใดช่วยป้องกันหน้าจอกระพริบเป็นโหมดสว่างก่อนเปลี่ยนเป็นโหมดมืด (FOUC) เมื่อเปิดเว็บ?',
          options: [
            'โหลดสคริปต์อ่านค่า localStorage ใน <head> เพื่อตั้ง data-theme ก่อนเบราว์เซอร์วาดหน้าจอ',
            'รอให้ผู้ใช้กดปุ่มเปลี่ยนธีมใหม่ทุกครั้งที่เปิดเว็บ',
            'ใส่ CSS ไว้ท้ายไฟล์ <body> หลังสคริปต์ทั้งหมด',
            'ปิดการใช้งาน JavaScript ในเบราว์เซอร์'
          ],
          correct: 0,
          explain: 'การอ่านค่าจาก localStorage ใน <head> ก่อนโหลดเนื้อหาช่วยให้เบราว์เซอร์ใช้ธีมที่บันทึกไว้ตั้งแต่เฟรมแรก'
        },
        {
          topic: 'Module 04 • Debugging',
          q: 'เมื่อโค้ดที่ AI สร้างเกิดข้อผิดพลาด (Bug) วิธีแก้ไขที่ได้ผลดีที่สุดคือข้อใด?',
          options: [
            'ลบโปรเจกต์ทิ้งแล้วเริ่มสร้างใหม่ทั้งหมดทันที',
            'ส่งข้อความสั้นๆ ว่า "มันพัง แก้ให้หน่อย" โดยไม่ให้รายละเอียด',
            'ตรวจสอบ Console Error, ขนาดหน้าจอ หรือ Selector ที่เกิดปัญหา แล้วส่งบริบทเฉพาะจุดให้ AI แก้',
            'ปิดการแจ้งเตือน Error ในเบราว์เซอร์เพื่อไม่ให้มองเห็น'
          ],
          correct: 2,
          explain: 'การระบุอาการ เงื่อนไขที่เกิด และข้อความ Error ที่ชัดเจนช่วยให้ AI วิเคราะห์สาเหตุ (Root Cause) ได้ตรงจุด'
        },
        {
          topic: 'Module 05 • Security',
          q: 'เหตุใดเมื่อนำข้อมูลจาก API มาแสดงบนหน้าเว็บจึงควรใช้ .textContent แทน .innerHTML กับข้อความทั่วไป?',
          options: [
            'เพื่อให้ตัวอักษรเปลี่ยนเป็นสีรุ้งอัตโนมัติ',
            'เพื่อป้องกันช่องโหว่ XSS (Cross-Site Scripting) จากสคริปต์ที่อาจแฝงมากับข้อมูล',
            'เพราะเบราว์เซอร์ไม่รองรับ .innerHTML อีกต่อไป',
            'เพื่อให้ข้อมูลถูกบันทึกลง Google Sheet ได้เร็วขึ้น'
          ],
          correct: 1,
          explain: '.textContent จะแสดงผลเป็นข้อความล้วน ไม่ตีความแท็ก <script> จึงช่วยป้องกัน XSS ได้อย่างปลอดภัย'
        },
        {
          topic: 'Module 05 • Data Storage',
          q: 'หากเว็บไซต์ Static บน GitHub Pages ต้องการบันทึกข้อมูลลง Google Sheet อย่างปลอดภัย ควรใช้สถาปัตยกรรมใด?',
          options: [
            'ฝังรหัสผ่านบัญชี Google และ Private Key ลงในไฟล์ index.html โดยตรง',
            'ส่งข้อมูลผ่าน Google Apps Script Web App ที่ผูกกับ Sheet ID เป็นตัวกลางฝั่ง Server',
            'เปิดเผยรหัสผ่านผู้ใช้ใน localStorage ของหน้าเว็บ',
            'ให้ผู้เข้าชมแก้โค้ด HTML ของตัวเองก่อนส่งข้อมูล'
          ],
          correct: 1,
          explain: 'Apps Script Web App ทำงานฝั่งเซิร์ฟเวอร์ของ Google ทำให้ไม่ต้องเปิดเผย Credential ในโค้ดหน้าเว็บ'
        },
        {
          topic: 'Module 06 • Deployment',
          q: 'ข้อใดคือแนวปฏิบัติที่สำคัญก่อน Deploy เว็บไซต์ขึ้นใช้งานจริงบน GitHub Pages?',
          options: [
            'อัปโหลดเฉพาะไฟล์ CSS โดยไม่ต้องมีไฟล์ index.html',
            'ทดสอบฟังก์ชันหลัก ตรวจสอบ Responsive บนมือถือ/เดสก์ท็อป และเช็กเส้นทางไฟล์ (Paths) ให้ถูกต้อง',
            'ตั้งชื่อไฟล์หน้าแรกเป็น home_final_v2.docx',
            'ลบไฟล์ภาพประกอบทั้งหมดออกก่อน push โค้ด'
          ],
          correct: 1,
          explain: 'GitHub Pages ใช้ index.html เป็นหน้าแรก และต้องทดสอบ Responsive กับ Relative Paths ของ CSS/JS/ภาพให้ครบ'
        }
      ]
    },
    chatbot: {
      fabLabel: 'ถาม-ตอบรายวิชา',
      fabAria: 'เปิดหน้าต่างถาม-ตอบข้อมูลรายวิชา AI Vibe Code',
      title: 'ผู้ช่วยรายวิชา AI Vibe Code',
      status: 'Offline • อ้างอิงข้อมูลในหน้าเว็บเท่านั้น',
      clearLabel: 'ล้างแชท',
      closeLabel: 'ปิดหน้าต่างแชท',
      placeholder: 'ถามเกี่ยวกับบทเรียน คะแนน เครื่องมือ...',
      sendLabel: 'ส่ง',
      welcome: 'สวัสดีครับ! ผมเป็นผู้ช่วยแบบ Offline ที่ตอบคำถามจากข้อมูลในเว็บไซต์รายวิชา AI Vibe Code เท่านั้น\nลองถามเกี่ยวกับเนื้อหา 6 Modules, ระยะเวลาเรียน, เครื่องมือ, สัดส่วนคะแนน หรือกดเลือกคำถามด้านล่างได้เลยครับ',
      outOfScope: 'ขออภัยครับ ผมทำงานแบบ Offline และตอบได้เฉพาะข้อมูลที่ปรากฏอยู่ในเว็บไซต์รายวิชา AI Vibe Code เท่านั้น\n\nหัวข้อที่สอบถามได้:\n• ภาพรวมวิชา และขั้นตอน Prompt → Verify → Ship\n• แผนการเรียน 6 Modules และปฏิบัติการ\n• เครื่องมือที่ใช้ (Tech Stack) และ Prompt Lab\n• ตัวอย่างโปรเจกต์จบ และสัดส่วนคะแนน (40/20/40)\n• พื้นฐานที่ต้องมี ค่าใช้จ่าย และการใช้งานเว็บ (ธีม/ภาษา/ขนาดตัวอักษร/Template)',
      jumpLabel: 'ดูส่วนนี้ในหน้าเว็บ →',
      quickQuestions: [
        'วิชานี้เรียนอะไรบ้าง?',
        'ต้องเขียนโค้ดเป็นมาก่อนไหม?',
        'สัดส่วนคะแนนคิดยังไง?',
        'ใช้เครื่องมืออะไรบ้าง เสียเงินไหม?',
        'ปรับธีม ภาษา และขนาดตัวอักษรยังไง?'
      ]
    }
  },

  en: {
    pageTitle: 'AI Vibe Code — Modern AI-Assisted Software Creation',
    nav: {
      overview: 'Overview',
      syllabus: 'Curriculum',
      lab: 'Prompt Lab',
      tools: 'Tools',
      projects: 'Projects',
      faq: 'FAQ',
      quiz: 'Quiz',
      register: 'Register',
      menuToggle: 'Toggle navigation menu'
    },
    controls: {
      langLabel: 'Select language',
      fontDecrease: 'Decrease font size',
      fontReset: 'Reset font size',
      fontIncrease: 'Increase font size',
      themeToDark: 'Switch to dark mode',
      themeToLight: 'Switch to light mode',
      themeLightText: 'Light',
      themeDarkText: 'Dark',
      templateLabel: 'Template Style:',
      templateAcademic: 'Clean Academic',
      templateTech: 'Modern Tech',
      templateBento: 'Cyber Bento'
    },
    hero: {
      badge: 'VIBE-101 • Project-Based Learning',
      titlePre: 'AI Vibe Code:',
      titleHighlight: 'Turn Ideas into Real Software',
      titlePost: 'by Directing AI',
      subtitle: 'Master modern Human-in-the-Loop software development—from system architecture and structured prompting to debugging AI output and shipping real products.',
      ctaPrimary: 'Explore Syllabus (6 Modules)',
      ctaSecondary: 'Try Vibe Prompt Lab',
      metaDurationLabel: 'Duration',
      metaDurationValue: '6 Weeks (30 Hrs)',
      metaLevelLabel: 'Level',
      metaLevelValue: 'Beginner – Interm.',
      metaFormatLabel: 'Format',
      metaFormatValue: '100% Hands-On',
      terminalTitle: 'vibe-workflow.sh',
      tab1Label: '1. Prompt',
      tab2Label: '2. Plan',
      tab3Label: '3. Ship',
      viewIllustration: 'Illustration',
      viewTerminal: 'Live Terminal',
      illustrationAlt: 'Editorial illustration of a student collaborating with an AI assistant on software architecture and UI design',
      illustrationTitle: 'Human + AI Co-Creation',
      illustrationSub: 'You lead the architecture and review while AI accelerates execution'
    },
    terminal: {
      tab1: [
        { type: 'comment', text: '# Direct AI with clear context & acceptance criteria' },
        { type: 'prompt', text: '> Build the AI Vibe Code course site in HTML/CSS/JS' },
        { type: 'line', text: '  - Light/Dark mode persisted in localStorage' },
        { type: 'line', text: '  - Real-time Thai / English language switcher' },
        { type: 'line', text: '  - 4-step accessible font size scaling without overflow' }
      ],
      tab2: [
        { type: 'comment', text: '# AI drafts architecture & verifies constraints first' },
        { type: 'success', text: '✓ Define CSS custom properties for Light/Dark palettes' },
        { type: 'success', text: '✓ Use rem units everywhere for proportional font scaling' },
        { type: 'success', text: '✓ Structure i18n dictionary with data-i18n hooks' }
      ],
      tab3: [
        { type: 'comment', text: '# Review code, verify responsiveness & ship' },
        { type: 'success', text: '[PASS] WCAG AA contrast verified in both themes' },
        { type: 'success', text: '[PASS] Tested TH <-> EN switch & 14px-20px font scale' },
        { type: 'prompt', text: '🚀 Ready to deploy: index.html' }
      ]
    },
    overview: {
      eyebrow: 'Course Overview',
      title: 'Vibe Coding Is Not Blind Prompting',
      desc: 'This course trains you to act as a software director—partnering with AI to build quickly and cleanly while maintaining architectural clarity, security, and code quality.',
      card1Title: 'Prompt-to-Architecture',
      card1Text: 'Translate product ideas into clear specifications, file structures, and prompts that align AI on the very first pass.',
      card2Title: 'Context & Rules Mastery',
      card2Text: 'Provide relevant context, reference patterns, and workspace rules so AI stays consistent across growing projects.',
      card3Title: 'Review & Debug with AI',
      card3Text: 'Spot flaws in generated code, inspect stack traces, and guide systematic fixes instead of endless trial-and-error.',
      card4Title: 'Rapid UI/UX Prototyping',
      card4Text: 'Craft responsive layouts, theme systems, and interactive interfaces with HTML, CSS, and JavaScript rapidly.',
      card5Title: 'API & Full-Stack Flow',
      card5Text: 'Integrate real data, REST APIs, and client state to elevate static pages into working web applications.',
      card6Title: 'Security & Quality Gate',
      card6Text: 'Audit common vulnerabilities, protect API secrets, and verify core flows before deploying to production.',
      compareOldLabel: 'Ad-hoc Trial & Error',
      compareOldTitle: 'Blind Copy-Paste Coding',
      compareOldText: 'Sending vague one-liners, pasting broken code, and repeatedly prompting until the whole file falls apart.',
      compareNewLabel: 'AI Vibe Code Method',
      compareNewTitle: 'Structured Vibe Engineering',
      compareNewText: 'Breaking tasks into modules, setting clear acceptance criteria, and co-reviewing every change with AI.',
      workflowAlt: 'Three-stage Vibe Engineering workflow illustration: Blueprint, Code Review, and Launch',
      workflowTitle: 'The 3-Stage Flow: Prompt → Verify → Ship',
      workflowDesc: 'Instead of guessing, every task follows a disciplined loop: specify the blueprint first, inspect generated modules carefully, then test and deploy.',
      workflowPoint1: '1. Blueprint & Prompt — Define file structure, goals, and constraints upfront',
      workflowPoint2: '2. Inspect & Refine — Read generated logic, catch edge cases, and iterate with AI',
      workflowPoint3: '3. Test & Deploy — Verify responsive layouts and ship to production'
    },
    syllabus: {
      eyebrow: '6-Week Roadmap',
      title: 'Course Curriculum',
      desc: 'Designed to take you step-by-step from foundational thinking to shipping a live project. Click any module to view topics and hands-on labs.',
      expandAll: 'Expand All',
      collapseAll: 'Collapse All',
      labPrefix: 'Lab:'
    },
    modules: [
      {
        tag: 'Module 01',
        title: 'Mindset & Foundations of Vibe Coding',
        summary: 'Understand the role of LLMs in modern engineering, Human-in-the-Loop workflows, and structured communication.',
        topics: [
          'Evolution of programming toward AI-Native Development',
          'Anatomy of a strong prompt: Role, Context, Constraints, Acceptance Criteria',
          'Task decomposition: breaking big ideas into verifiable steps'
        ],
        lab: 'Draft a blueprint & system prompt for a personal portfolio site'
      },
      {
        tag: 'Module 02',
        title: 'AI Coding Environments & Agentic Tools',
        summary: 'Configure and master modern AI editors using chat, inline edits, and multi-file agent workflows.',
        topics: [
          'Navigating Cursor, Windsurf, Antigravity, and GitHub Copilot',
          'Autocomplete vs. inline edit vs. autonomous agent workflows',
          'Writing workspace Rules / Instructions to enforce consistent style'
        ],
        lab: 'Set up your workspace and build your first app with an AI agent in 30 mins'
      },
      {
        tag: 'Module 03',
        title: 'Rapid Frontend & Accessible UI Generation',
        summary: 'Build polished, responsive interfaces with theme switching, bilingual support, and accessibility built in.',
        topics: [
          'Specifying design tokens, CSS variables, and responsive grids via prompts',
          'Implementing Light/Dark themes and proportional rem-based font scaling',
          'Semantic HTML5 and cross-device layout verification'
        ],
        lab: 'Build a responsive course landing page with full UI accessibility controls'
      },
      {
        tag: 'Module 04',
        title: 'Context Management, Debugging & Code Review',
        summary: 'Keep AI accurate as codebases grow, read generated logic critically, and debug systematically.',
        topics: [
          'Curating the right files into context without overwhelming the model',
          'Reading browser console errors and feeding reproduction steps to AI',
          'Code review checklist: logic, edge cases, and maintainability'
        ],
        lab: 'Debug Clinic: diagnose and fix 5 hidden bugs in a broken web app'
      },
      {
        tag: 'Module 05',
        title: 'APIs, Data Persistence & Interactive Apps',
        summary: 'Move beyond static pages using JSON, LocalStorage, and live public REST APIs.',
        topics: [
          'Designing clean data schemas and lightweight state management',
          'Handling loading states, network errors, and empty states gracefully',
          'Web security essentials: API keys, XSS prevention, and validation'
        ],
        lab: 'Build an interactive search & bookmark web app powered by a live API'
      },
      {
        tag: 'Module 06',
        title: 'Capstone Project, Testing & Deployment',
        summary: 'Combine everything into a real project—from spec and testing to live deployment on the web.',
        topics: [
          'Spec-first planning and smoke-testing core user journeys',
          'Git basics for safe checkpoints while iterating with AI',
          'Deploying static/web apps to GitHub Pages, Vercel, or Cloudflare Pages'
        ],
        lab: 'Present your live Capstone Project with a short architectural walkthrough'
      }
    ],
    lab: {
      eyebrow: 'Interactive Comparison',
      title: 'Interactive Vibe Prompt Lab',
      desc: 'Select a scenario below to compare a vague prompt against a structured Vibe Engineering prompt and see the resulting output.',
      weakTitle: 'Vague Prompt (Unpredictable Output)',
      strongTitle: 'Structured Vibe Prompt (Recommended)',
      outputLabel: 'Simulated AI Plan & Code Output:',
      scenarios: [
        {
          id: 'ui',
          label: 'Web Page & Theme',
          weakPrompt: '"Make me a cool AI course website with a color switch button."',
          weakNote: 'Issue: No file structure, no palette rules, no persistence, and no guidance on typography or bilingual layout.',
          strongPrompt: '"Build index.html for the AI Vibe Code course with css/styles.css and js/app.js. Use CSS Variables for Light/Dark mode saved in localStorage, a live TH/EN switcher, and rem-based font size controls."',
          strongNote: 'Benefit: Defines architecture, behavior, and technical constraints upfront so AI gets it right in one pass.',
          output: `📁 Project Blueprint Generated:
├── index.html      (Semantic sections + data-i18n attributes)
├── css/styles.css  (:root & [data-theme="dark"] + html[data-font-size])
└── js/app.js       (Theme / Lang / FontSize state + localStorage sync)

✓ Accessibility: aria-pressed & aria-expanded wired
✓ Responsive: Grid auto-fit + mobile drawer controls`
        },
        {
          id: 'debug',
          label: 'Fix Mobile Overflow',
          weakPrompt: '"My site scrolls sideways on mobile, please fix it."',
          weakNote: 'Issue: AI does not know which element overflows and might slap overflow-x: hidden everywhere, clipping real content.',
          strongPrompt: '"At XL font size (20px) on a 375px viewport, .terminal-body pushes the grid wider than the screen. Inspect Grid/Flex shrinking and wrap or scroll code blocks internally without clipping text."',
          strongNote: 'Benefit: Gives exact reproduction conditions, target selector, and desired layout behavior.',
          output: `🔍 Root Cause Identified:
1. Grid items lacked min-width: 0; causing long <pre> lines to expand track.
2. .terminal-body needed overflow-x: auto; and word-break: break-word;

🛠️ Applied Fix:
.hero-grid > * { min-width: 0; }
.lab-output pre { white-space: pre-wrap; word-break: break-word; }`
        },
        {
          id: 'api',
          label: 'API & Error Handling',
          weakPrompt: '"Fetch data from an API and show cards."',
          weakNote: 'Issue: Missing loading indicators, HTTP error checks, retry flow, and safe DOM rendering.',
          strongPrompt: '"Write fetchCourseProjects(url) using async/await. Show a loading state, handle non-2xx responses and network errors with a Retry button, and safely render text with textContent to avoid XSS."',
          strongNote: 'Benefit: Covers happy path, failure states, and basic security on the first iteration.',
          output: `async function fetchCourseProjects(url) {
  renderState('loading');
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const items = await res.json();
    renderCards(items); // uses textContent to prevent XSS
  } catch (err) {
    renderError(err.message, () => fetchCourseProjects(url));
  }
}`
        }
      ]
    },
    tools: {
      eyebrow: 'Tools & Ecosystem',
      title: 'Course Tech Stack',
      desc: 'Accessible, industry-relevant tools with generous free tiers so every learner can build right away.',
      items: [
        {
          name: 'AI Code Editors',
          desc: 'Modern coding environments with AI agents capable of planning, multi-file editing, and running checks.',
          badge: 'Cursor / Windsurf / Antigravity'
        },
        {
          name: 'Frontier LLMs',
          desc: 'Large language models for system design, code generation, debugging, and technical documentation.',
          badge: 'Gemini / Claude / GPT'
        },
        {
          name: 'Web Core & UI',
          desc: 'Standard HTML5, Modern CSS (Variables, Grid, Flex), and Vanilla JavaScript without heavy build tooling.',
          badge: 'HTML5 • CSS3 • ES6+'
        },
        {
          name: 'Version Control & Hosting',
          desc: 'Track safe checkpoints with Git and publish your live web app in minutes for free.',
          badge: 'Git / GitHub Pages / Vercel'
        }
      ]
    },
    projects: {
      eyebrow: 'Outcomes & Grading',
      title: 'Sample Projects & Assessment',
      desc: 'Build practical portfolio-ready projects throughout the course instead of memorizing syntax.',
      items: [
        {
          title: 'Smart Study Planner',
          desc: 'A study schedule and progress tracker featuring a built-in Pomodoro timer and comfortable dark mode.',
          tags: ['HTML/CSS', 'LocalStorage', 'i18n']
        },
        {
          title: 'Prompt Library Hub',
          desc: 'A searchable prompt catalog organized by engineering task with one-click copy functionality.',
          tags: ['JSON Data', 'Filter UI', 'Clipboard API']
        },
        {
          title: 'Micro-SaaS Landing Page',
          desc: 'A responsive product showcase featuring an interactive pricing calculator, comparison cards, and lead form.',
          tags: ['Responsive', 'A11y', 'Interactive']
        }
      ],
      gradingTitle: 'Course Assessment Breakdown (100%)',
      showcaseAlt: 'Illustration of responsive student capstone projects displayed across laptop and tablet devices',
      showcaseTitle: 'From Classroom Concept to Working Web Product',
      showcaseDesc: 'Every learner ships a responsive capstone application accompanied by a clean prompt log and architectural walkthrough.',
      showcasePoint1: 'Responsive across mobile, tablet, and desktop viewports',
      showcasePoint2: 'Interactive features backed by clean state or API data',
      showcasePoint3: 'Verified via code review and Human-in-the-Loop reflection',
      grading: [
        { label: 'Weekly Hands-on Labs (Modules 1–5)', percent: 40 },
        { label: 'Debug Clinic & Code Review Tasks', percent: 20 },
        { label: 'Capstone Project & Live Demo', percent: 40 }
      ]
    },
    faq: {
      eyebrow: 'FAQ',
      title: 'Frequently Asked Questions',
      desc: 'Common questions about prerequisites, tool costs, and how the course works.',
      items: [
        {
          q: 'Do I need prior coding experience to take this course?',
          a: 'No prior experience is required. We introduce web structure and AI communication from Module 1, focusing on understanding logic and reviewing code rather than memorizing syntax.'
        },
        {
          q: 'Do I need to pay for an AI subscription?',
          a: 'No. Most recommended editors and models offer free tiers that are more than enough to complete all weekly labs and your capstone project.'
        },
        {
          q: 'What if the AI writes buggy or broken code?',
          a: 'That is the core focus of Module 4. You will learn how to inspect browser DevTools, isolate root causes, and supply crisp context so AI fixes issues reliably.'
        },
        {
          q: 'Was this example website built using AI Vibe Code principles?',
          a: 'Yes! This page demonstrates the clean standards taught in the course: CSS variable theming, instant TH/EN localization, and rem-based accessible font scaling.'
        }
      ]
    },
    footer: {
      brandNote: 'AI Vibe Code Course — Interactive course blueprint website.',
      backToTop: 'Back to top ↑',
      jumpSyllabus: 'Curriculum',
      jumpLab: 'Prompt Lab'
    },
    collect: {
      eyebrow: 'Automatic Data Storage',
      title: 'Course Registration & Google Sheet Sync',
      desc: 'Automatically collects registrations, Chatbot questions, and key interactions into Google Sheets (queues offline and syncs automatically when online).',
      formTitle: 'Course Registration / Inquiry Form',
      nameLabel: 'Full Name',
      namePlaceholder: 'e.g. Alex Rivera',
      emailLabel: 'Contact Email',
      emailPlaceholder: 'name@example.com',
      levelLabel: 'Coding Experience Level',
      levelBeginner: 'Beginner (No prior coding)',
      levelIntermediate: 'Intermediate (Basic web/coding)',
      levelAdvanced: 'Experienced (Scaling with AI)',
      topicLabel: 'Primary Topic of Interest',
      topicPrompt: 'Prompt-to-Architecture',
      topicUi: 'Rapid UI & Accessibility',
      topicDebug: 'Debugging & Code Review',
      topicFullstack: 'APIs & Full-Stack Workflow',
      goalLabel: 'Goals or Questions',
      goalPlaceholder: 'What would you like to build in this course...',
      autoSyncLabel: 'Enable automatic logging (auto-sync Chatbot queries and key page milestones to Google Sheet when online)',
      submitBtn: 'Submit & Auto-Save',
      syncNowBtn: 'Sync Queue Now',
      exportCsvBtn: 'Export CSV Backup',
      configSummary: 'Google Apps Script Connection (Sheet ID: 1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k)',
      sheetIdLabel: 'Target Google Sheet ID:',
      webAppLabel: 'Google Apps Script Web App URL (paste after deploying Code.gs):',
      webAppPlaceholder: 'https://script.google.com/macros/s/.../exec',
      saveUrlBtn: 'Save URL',
      testUrlBtn: 'Test Connection',
      statusConnected: 'Connected to Google Sheet (Auto-Sync Ready)',
      statusLocalQueue: 'Waiting for Web App URL (Stored safely in offline queue)',
      queueCountPrefix: 'Queued:',
      sentCountPrefix: 'Synced:',
      unitItems: 'items',
      savedRemoteMsg: 'Data saved and synced to Google Sheet successfully!',
      savedQueuedMsg: 'Saved to local auto-queue (will sync automatically once online with a Web App URL).',
      urlSavedMsg: 'Web App URL saved. Syncing pending queue...',
      testSuccessMsg: 'Connected to Google Sheet:',
      testFailMsg: 'Could not reach Web App URL. Check URL and "Anyone" deployment access.',
      qrTitle: 'Course Website QR Code',
      qrDesc: 'Scan to open AI Vibe Code on mobile or share with students.',
      qrAlt: 'QR Code linking to https://warnjang2518-ship-it.github.io/aivibecoding/',
      qrDownloadPng: 'Download PNG',
      qrDownloadSvg: 'Download SVG'
    },
    quiz: {
      eyebrow: '10-Question Knowledge Check',
      title: 'AI Vibe Code Quiz & Score Report',
      desc: 'Enter your learner details and answer all 10 questions to receive an overall score summary, per-item explanations, and automatic Google Sheet logging.',
      learnerTitle: '1. Learner Information',
      nameLabel: 'Full Name *',
      namePlaceholder: 'e.g. Alex Rivera',
      studentIdLabel: 'Student ID / Group',
      studentIdPlaceholder: 'e.g. VIBE-001 or Group A',
      emailLabel: 'Learner Email *',
      emailPlaceholder: 'student@example.com',
      levelLabel: 'Experience Level',
      levelBeginner: 'Beginner',
      levelIntermediate: 'Intermediate',
      levelAdvanced: 'Experienced',
      questionsTitle: '2. Assessment Questions (10 Items)',
      answeredLabel: 'Answered:',
      ofTenSuffix: 'questions',
      questionPrefix: 'Question',
      submitBtn: 'Submit & View Score Report',
      resetBtn: 'Clear All Answers',
      missingInfoMsg: 'Please enter both your Full Name and Email before submitting.',
      incompletePrefix: 'Please answer all 10 questions (missing:',
      reportTitle: '3. Overall & Per-Item Score Report',
      learnerLabel: 'Learner:',
      idLabel: 'ID / Group:',
      submittedAtLabel: 'Submitted:',
      overallScoreLabel: 'Total Score',
      percentLabel: 'Percentage',
      statusLabel: 'Result',
      statusExcellent: 'Excellent (Passed)',
      statusPass: 'Passed',
      statusReview: 'Needs Review',
      correctCountLabel: 'Correct / Incorrect',
      recommendationPrefix: 'Recommendation:',
      recExcellent: 'Strong grasp of AI Vibe Engineering principles—you are ready for the Capstone Project.',
      recPass: 'Solid foundation. Review the missed explanations below to sharpen your verification habits.',
      recReview: 'Revisit the modules linked to your missed questions and try the quiz again.',
      printBtn: 'Print / Save PDF Report',
      retakeBtn: 'Retake Quiz',
      syncSavedNote: 'Overall score and per-item breakdown queued to Google Sheet (QuizResults tab).',
      itemReportTitle: 'Per-Item Detailed Report (10 Questions)',
      badgeCorrect: '✓ Correct (1/1)',
      badgeWrong: '✕ Incorrect (0/1)',
      yourAnswerLabel: 'Your answer:',
      correctAnswerLabel: 'Correct answer:',
      explanationLabel: 'Explanation:',
      questions: [
        {
          topic: 'Module 01 • Mindset',
          q: 'What does the "Human-in-the-Loop" principle mean in AI Vibe Code?',
          options: [
            'Letting AI write everything and shipping immediately without reading it',
            'Acting as the software director who designs architecture, guides AI, and reviews output',
            'Banning AI tools and typing every line manually',
            'Copy-pasting random snippets until errors disappear'
          ],
          correct: 1,
          explain: 'AI Vibe Code trains learners to lead architecture and systematically verify AI-generated code.'
        },
        {
          topic: 'Module 01 • Prompting',
          q: 'Which approach helps AI produce accurate code on the very first pass?',
          options: [
            'Writing the shortest possible one-word prompt',
            'Leaving out file structure and requirements so AI guesses freely',
            'Specifying Role, Context, Constraints, and Acceptance Criteria clearly',
            'Repeating the exact same vague sentence three times'
          ],
          correct: 2,
          explain: 'Clear context, constraints, and acceptance criteria prevent guesswork and reduce rework.'
        },
        {
          topic: 'Module 02 • AI Tools',
          q: 'What is a key strength of Agentic Workflows in modern AI code editors?',
          options: [
            'They can only edit text inside browser search bars',
            'They can plan, edit multiple coordinated files, and run verification checks',
            'They only work on empty folders with zero code',
            'They replace web browsers and hosting servers automatically'
          ],
          correct: 1,
          explain: 'Agentic workflows plan changes across multiple files and verify results within the workspace.'
        },
        {
          topic: 'Module 02 • Rules & Context',
          q: 'What is the main benefit of workspace Rules / Instructions?',
          options: [
            'Storing desktop wallpaper images',
            'Enforcing consistent coding style and project constraints across AI outputs',
            'Automatically deleting all chat history',
            'Converting HTML files into PDF documents'
          ],
          correct: 1,
          explain: 'Rules and instructions keep style, architecture, and safety guardrails consistent.'
        },
        {
          topic: 'Module 03 • UI & Accessibility',
          q: 'Which CSS unit scales typography proportionally across the whole site without breaking layout?',
          options: [
            'Fixed px values on every single element',
            'rem units tied to the root <html> font-size',
            'Replacing all text with static images',
            'Print-only pt units everywhere'
          ],
          correct: 1,
          explain: 'rem units scale relative to the root <html> font-size so headings, text, and spacing stay balanced.'
        },
        {
          topic: 'Module 03 • Theme System',
          q: 'How can you prevent a flash of the wrong theme (FOUC) before the page paints?',
          options: [
            'Run a tiny inline script in <head> to read localStorage and set data-theme before paint',
            'Require users to re-select Dark Mode on every page refresh',
            'Move all CSS links to the bottom of <body>',
            'Disable JavaScript in the browser'
          ],
          correct: 0,
          explain: 'Applying the saved data-theme attribute inside <head> ensures the first paint uses the right palette.'
        },
        {
          topic: 'Module 04 • Debugging',
          q: 'What is the most reliable way to fix a bug in AI-generated code?',
          options: [
            'Delete the whole project and start over immediately',
            'Send "it is broken, fix it" with zero details',
            'Inspect console errors, viewport size, or target selectors and share exact context with AI',
            'Hide console errors in browser settings'
          ],
          correct: 2,
          explain: 'Sharing reproduction steps, selectors, and console output lets AI pinpoint the root cause.'
        },
        {
          topic: 'Module 05 • Security',
          q: 'Why should .textContent be preferred over .innerHTML when rendering untrusted API strings?',
          options: [
            'To turn text into rainbow gradients automatically',
            'To prevent Cross-Site Scripting (XSS) from injected HTML/script tags',
            'Because modern browsers removed .innerHTML',
            'To speed up Google Sheet synchronization'
          ],
          correct: 1,
          explain: '.textContent treats strings as plain text rather than executable markup, preventing XSS.'
        },
        {
          topic: 'Module 05 • Data Storage',
          q: 'How should a static GitHub Pages site safely write records to Google Sheets?',
          options: [
            'Embed Google account passwords and private keys directly in index.html',
            'Send requests through a Google Apps Script Web App bound to the Sheet ID',
            'Store admin credentials in browser localStorage',
            'Ask visitors to edit index.html before submitting'
          ],
          correct: 1,
          explain: 'Apps Script executes server-side under Google so no private keys are exposed in client JS.'
        },
        {
          topic: 'Module 06 • Deployment',
          q: 'Which checklist item is essential before deploying a static site to GitHub Pages?',
          options: [
            'Upload only CSS files without an index.html entry file',
            'Test core features, responsive layouts, and relative file paths (CSS, JS, images)',
            'Rename the main page to home_final_v2.docx',
            'Delete all image assets before pushing'
          ],
          correct: 1,
          explain: 'GitHub Pages serves index.html as the root and relies on accurate relative asset paths.'
        }
      ]
    },
    chatbot: {
      fabLabel: 'Course Q&A',
      fabAria: 'Open offline AI Vibe Code course Q&A chatbot',
      title: 'AI Vibe Code Assistant',
      status: 'Offline • Website Info Only',
      clearLabel: 'Clear chat',
      closeLabel: 'Close chat',
      placeholder: 'Ask about modules, grading, tools...',
      sendLabel: 'Send',
      welcome: 'Hello! I am an offline assistant that answers strictly from the information on this AI Vibe Code course website.\nAsk me about the 6 modules, duration, tools, grading breakdown, or pick a quick question below.',
      outOfScope: 'Sorry, I run completely offline and can only answer questions based on the content of this AI Vibe Code course website.\n\nTopics you can ask about:\n• Course overview & Prompt → Verify → Ship workflow\n• 6-week syllabus & hands-on labs\n• Tech stack, Prompt Lab & sample projects\n• Assessment breakdown (40% / 20% / 40%)\n• Prerequisites, tool costs & website controls (Theme, TH/EN, Font size, Templates)',
      jumpLabel: 'View section on page →',
      quickQuestions: [
        'What does this course cover?',
        'Do I need prior coding experience?',
        'How is the course graded?',
        'What tools are used and are they free?',
        'How do themes, languages, and font size work?'
      ]
    }
  }
};
