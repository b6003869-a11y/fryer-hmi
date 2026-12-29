Fryer HMI Simulation (PWA)

วิธีวางบนเว็บ (ต้องเป็น HTTPS):
1) GitHub Pages: สร้าง repository อัปโหลดทุกไฟล์ในโฟลเดอร์นี้ -> Settings > Pages > Deploy from branch (main, /root)
   หรือ Netlify / Cloudflare Pages: ลากโฟลเดอร์นี้ไปวาง
2) เปิดลิงก์ที่ได้ในมือถือ
   - Android (Chrome): เมนู ⋮ > "ติดตั้งแอป" / "เพิ่มไปยังหน้าจอหลัก"
   - iPhone (Safari): ปุ่มแชร์ > "เพิ่มไปยังหน้าจอโฮม"
3) เปิดจากไอคอน จะเต็มจอแนวนอน และใช้งานออฟไลน์ได้หลังเปิดครั้งแรก

แก้ไฟล์แล้วอยากให้เครื่องอัปเดต: เปลี่ยน CACHE='fryer-hmi-v1' ใน sw.js เป็น v2, v3 ...
ทดสอบในเครื่อง: python -m http.server แล้วเปิด http://localhost:8000
