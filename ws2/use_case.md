usecaseDiagram
    actor Customer as "ลูกค้า (Customer)"
    actor Receptionist as "พนักงานต้อนรับ (Receptionist)"
    actor Manager as "ผู้จัดการ (Manager)"
    actor System as "ระบบหลังบ้าน (System)"

    rect "ระบบจองห้องพักโรงแรม CSI-Link Hotel"
        %% Use Cases สำหรับลูกค้า (Customer)
        usecase UC_Search as "ค้นหาห้องพักว่าง
        -- ค้นจากวันที่เช็คอิน/เช็คเอาท์
        -- เลือกประเภทห้องพัก
        -- คัดเลือกห้องพักที่ดีที่สุด/ราคาต่ำสุดด้วยอัลกอริทึม"
        
        usecase UC_Book as "จองห้องพักออนไลน์
        -- ระบุช่วงวันที่เช็คอิน/เช็คเอาท์
        -- ระบุจำนวนผู้เข้าพัก (คิดเงินเพิ่มถ้าเกินขนาด)
        -- เลือกแพ็กเกจเสริม (อาหารเช้า/ค่ำ)"
        
        usecase UC_Pay as "ชำระเงินเพื่อยืนยันการจอง
        -- บัตรเครดิต/เดบิต
        -- โอนเงินผ่านธนาคาร
        -- พร้อมเพย์"
        
        usecase UC_SendConfirm as "ส่งข้อความและอีเมลยืนยันการจอง
        (ส่งพร้อมรายละเอียดการจอง)"
        
        usecase UC_ViewHistory as "ดูประวัติการจองและค่าใช้จ่าย
        (ดูรายละเอียดแพ็กเกจที่เลือก)"
        
        usecase UC_Cancel as "ยกเลิกการจองห้องพัก
        (สามารถทำล่วงหน้าก่อนวันเข้าพัก)"

        usecase UC_NotifyCancel as "แจ้งเตือนและบันทึกการยกเลิกเกินกำหนด
        (ส่งข้อมูลเตือนกรณีเลยเส้นตาย)"

        %% Use Cases สำหรับพนักงานต้อนรับ (Receptionist)
        usecase UC_CheckIn as "บันทึกการเช็คอินของลูกค้า"
        usecase UC_CheckOut as "บันทึกการเช็คเอาท์ของลูกค้า"
        usecase UC_CheckStatus as "ตรวจสอบความพร้อมและสถานะห้องพัก
        (ตรวจสอบก่อน/หลังใช้บริการ)"
        usecase UC_ViewAdvance as "ตรวจดูข้อมูลการจองล่วงหน้าออนไลน์"

        %% Use Cases สำหรับผู้จัดการ (Manager)
        usecase UC_ViewAllBookings as "ตรวจดูข้อมูลการจองห้องพัก
        (รายบุคคล หรือทั้งหมด)"
        usecase UC_ViewStay as "ตรวจดูข้อมูลการเข้าพักของผู้ใช้บริการ"
        usecase UC_ManageRoom as "บริหารจัดการข้อมูลห้องพัก
        (เพิ่ม / ปรับปรุง / ลบ)"
        usecase UC_VerifyCancel as "ตรวจสอบรายละเอียดการจองที่ยกเลิก
        (เพื่อดำเนินกระบวนการตามนโยบาย)"
    end

    %% ความสัมพันธ์ของฝั่ง ลูกค้า (Customer)
    Customer --> UC_Search
    Customer --> UC_Book
    Customer --> UC_ViewHistory
    Customer --> UC_Cancel

    %% Include / Extend Relationships
    UC_Book ..> UC_Pay : <<include>>
    UC_Pay ..> UC_SendConfirm : <<include>>
    UC_Cancel <.. UC_NotifyCancel : <<extend>> \n(กรณีเกินกรอบเวลาที่กำหนด)

    %% ความสัมพันธ์ของฝั่ง ระบบ (System)
    System --> UC_SendConfirm
    System --> UC_NotifyCancel

    %% ความสัมพันธ์ของฝั่ง พนักงานต้อนรับ (Receptionist)
    Receptionist --> UC_CheckIn
    Receptionist --> UC_CheckOut
    Receptionist --> UC_CheckStatus
    Receptionist --> UC_ViewAdvance

    %% ความสัมพันธ์ของฝั่ง ผู้จัดการ (Manager)
    Manager --> UC_ViewAllBookings
    Manager --> UC_ViewStay
    Manager --> UC_ManageRoom
    Manager --> UC_VerifyCancel

    %% การเชื่อมต่อข้อมูลแจ้งเตือน
    UC_NotifyCancel --> Manager : (แจ้งเตือนไปยัง)