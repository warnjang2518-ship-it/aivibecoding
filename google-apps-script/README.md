# เชื่อมต่อระบบเก็บข้อมูลอัตโนมัติเข้า Google Sheet

- **Google Sheet ID:** `1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k`
- **ลิงก์ชีต:** https://docs.google.com/spreadsheets/d/1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k/edit

## โครงสร้างแท็บที่ระบบสร้างให้อัตโนมัติ (3 Tabs)
1. **`Registrations`** — เก็บข้อมูลผู้ลงทะเบียน/ผู้สนใจเรียน (`Timestamp`, `RecordID`, `FullName`, `Email`, `ExperienceLevel`, `InterestTopic`, `GoalMessage`, `Language`, `Theme`, `Template`, `SourcePage`)
2. **`ChatbotLogs`** — เก็บประวัติคำถามที่ผู้เรียนถามแชทบอท (`Timestamp`, `RecordID`, `Language`, `Question`, `MatchedTopic`, `Answered`, `Template`)
3. **`ActivityLogs`** — เก็บเหตุการณ์โต้ตอบบนหน้าเว็บ เช่น การสลับ Template หรือทดลอง Prompt Lab (`Timestamp`, `RecordID`, `EventType`, `EventDetail`, `Language`, `Theme`, `Template`, `FontSize`)

## ขั้นตอน Deploy (ทำครั้งเดียว)
1. เปิด Google Sheet ID `1A3gxsFRBJW8v_v6evwhoORvFKnV2O3AJY3bP_ahHd8k`
2. ไปที่เมนู **Extensions (ส่วนขยาย) → Apps Script**
3. คัดลอกโค้ดทั้งหมดจากไฟล์ `Code.gs` ไปวางแทนที่โค้ดเดิม แล้วกด **Save**
4. (แนะนำ) เลือกฟังก์ชัน `setupSheets` ด้านบนแล้วกด **Run** เพื่อสร้างหัวตารางทั้ง 3 แท็บและอนุญาตสิทธิ์เข้าถึงชีต
5. กด **Deploy (ทำให้ใช้งานได้) → New deployment (การทำให้ใช้งานได้รายการใหม่)**
   - **Select type:** `Web app`
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
6. คัดลอก **Web app URL** (`https://script.google.com/macros/s/.../exec`) มาวางใน `DEFAULT_WEB_APP_URL` ในไฟล์ `js/sheets-sync.js` (หรือวางในช่องตั้งค่าบนหน้าเว็บเพื่อทดสอบทันที)
