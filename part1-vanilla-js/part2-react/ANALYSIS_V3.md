# ANALYSIS_V3.md - Midterm Exam Analysis [Sec2]
**ชื่อ-สกุล:** [นาย ณัฏธพงษ์ เรือนเทศ]
**รหัสนักศึกษา:** [66543210011-3]

---

## Part 1: Vanilla JS Analysis

### 1. การจัดการ View
ในแอปพลิเคชันนี้มี 3 หน้าจอหลัก (ผลการค้นหา, รายละเอียด, รายการโปรด) แต่ทั้งหมดอยู่ในไฟล์ HTML เดียวกัน อธิบายแนวคิดหรือวิธีการที่คุณจะใช้ในฟังก์ชัน `showView()` เพื่อจัดการให้แสดงผลได้ทีละหน้าจอเดียว

> ฟังก์ชัน showView() สามารถทำงานโดยใช้แนวคิด Single Page Application (SPA) แบบง่าย:

แต่ละหน้าจอจะถูก wrap ใน <div> ของตัวเอง และมี id หรือ class แยกชัดเจน เช่น search-view, details-view, favorites-view
เมื่อเรียก showView('details') ฟังก์ชันจะ ซ่อนทุกหน้าจอ element.style.display = none ก่อน
จากนั้นจะ แสดงเฉพาะหน้าจอที่ต้องการ element.style.display = block หรือ flex
สามารถรวม transition หรือ animation เล็กๆ เพื่อ UX สเถียนขึ้น

### 2. การจัดการ Event
เมื่อผู้ใช้คลิกบน Grid ที่แสดงผลลัพธ์ (`results-grid`) โค้ดของคุณจะรู้ได้อย่างไรว่าผู้ใช้คลิกที่ "ปุ่มรูปดาว (Favorite)" หรือคลิกที่ "การ์ดของเครื่องดื่ม" เพื่อดูรายละเอียด?

> สามารถใช้ Event Delegation เพื่อตรวจสอบ target ของการคลิก ฟังเหตุการณ์ click ที่ results-grid ตรวจสอบ event.target ว่าเป็น ปุ่ม Favorite หรือไม่

### 3. การใช้ LocalStorage
เหตุใดเราจึงต้องใช้ `JSON.stringify()` ก่อนบันทึกข้อมูลลงใน LocalStorage และต้องใช้ `JSON.parse()` เมื่ออ่านข้อมูลออกมา?

> LocalStorage สามารถเก็บ ข้อมูลเป็นสตริงเท่านั้น ข้อมูลเป็น Object/Array ต้องใช้ JSON.stringify() เพื่อแปลงเป็น JSON string ก่อนบันทึก อ่านข้อมูลกลับมา ต้องใช้ JSON.parse() เพื่อแปลง JSON string กลับเป็น Object/Array จะเก็บข้อมูลเป็น [object Object] หรือสตริงไม่สามารถเข้าถึง properties ได้

---

## Part 2: React Analysis

### 1. การสื่อสารระหว่าง Component (Props)
ในหน้า `HomePage` Component ลูก (`SearchBar`) จะรับคำค้นหาจากผู้ใช้ แต่ Component แม่ (`HomePage`) คือผู้ที่ต้องนำคำค้นหานั้นไปใช้เพื่อดึงข้อมูล API อธิบายกลไกที่ React ใช้เพื่อให้ Component ลูกสามารถส่งข้อมูลกลับขึ้นไปให้ Component แม่ได้

> React ใช้ props และ callback functions เพื่อให้ลูกส่งข้อมูลขึ้นไปแม่ได้ Component แม่ (HomePage) สร้าง ฟังก์ชัน เช่น handleSearch(query)ส่งฟังก์ชันนี้ไปเป็น prop ให้ลูก (<SearchBar onSearch={handleSearch} />)

Component ลูกเรียก props.onSearch(value) เมื่อผู้ใช้กรอกคำค้นหา

### 2. การจัดการ State ข้าม Components (Custom Hooks)
ฟังก์ชัน "รายการโปรด" ต้องทำงานสอดคล้องกันในหลายๆ ที่ (เช่น ปุ่มบน `DrinkCard` และหน้าที่แสดงรายการโปรด `FavoritesPage`) Custom Hook อย่าง `useFavorites` เข้ามาช่วยแก้ปัญหานี้ได้อย่างไร?

> Custom Hook เช่น useFavorites ช่วยจัดการ state และ logic ซ้ำซ้อน ระหว่างหลาย Components
Hook จะเก็บ state รายการโปรด และฟังก์ชัน add/remove
Components ทุกตัวที่เรียก useFavorites() จะใช้ state เดียวกันและ method เดียวกัน

### 3. การจัดการ Routing และ State
`React Router` สามารถส่งข้อมูลระหว่างหน้าได้ 2 วิธีหลัก คือผ่าน URL Parameters (เช่น `/drink/:drinkId`) และผ่าน `state` ใน Component `<Link>` อธิบายความแตกต่างและยกตัวอย่างว่าควรใช้วิธีใดในสถานการณ์ไหน

> ใช้ URL params ถ้าต้องการเข้าถึงหน้าโดยตรงหรือแชร์ URL ข้อมูลอยู่ใน URL (/drink/:drinkId)  /drink/123

ใช้ state ถ้าเป็นข้อมูลชั่วคราว ไม่จำเป็นต้องอยู่ใน URL ส่งข้อมูลเป็น object ไม่อยู่ใน URL  <Link to="/drink" state={{ drink }}>