// =========================================================================
// ชุดข้อความสำเร็จรูปสำหรับเกียรติบัตร (TEXT_TEMPLATES)
// สามารถเพิ่มชุดข้อความใหม่ต่อท้ายในอาร์เรย์นี้ได้เลย ระบบจะสร้างตัวเลือกให้อัตโนมัติ
// =========================================================================
const TEXT_TEMPLATES = [
  {
    id: 'moral_training',
    name: 'อบรมคุณธรรม จริยธรรม (ผู้ลงนาม 2 ท่าน)',
    nameYPercent: 48, // ตำแหน่งแนวตั้ง (%) สำหรับคอลัมน์ชื่อที่ดึงจาก Excel
    items: [
      {
        key: 'หัวเรื่องโครงการ',
        customText: 'โครงการเสริมสร้างความรู้ด้านคุณธรรม จริยธรรม',
        xPercent: 50, yPercent: 29, fontFamily: 'Charmonman',
        fontSizeRatio: 0.042, color: '#0f172a', bold: true, align: 'center',
        maxWidthPercent: 86, lineHeight: 1.3
      },
      {
        key: 'คำนำเกียรติบัตร',
        customText: 'ขอมอบเกียรติบัตรฉบับนี้ให้ไว้เพื่อแสดงว่า',
        xPercent: 50, yPercent: 38, fontFamily: 'Sarabun',
        fontSizeRatio: 0.024, color: '#0f172a', bold: true, align: 'center',
        maxWidthPercent: 80, lineHeight: 1.3
      },
      {
        key: 'รายละเอียดโครงการ',
        customText: 'ได้ผ่านการอบรมโครงการเสริมสร้างความรู้ด้านคุณธรรม จริยธรรมของนักเรียน\nณ วัดบางโฉลงใน ตำบลบางโฉลง อำเภอบางพลี จังหวัดสมุทรปราการ\nขอให้เป็นพุทธศาสนิกชนที่ดี มีความสุขความเจริญ เทอญฯ\nให้ไว้ ณ วันที่     กรกฎาคม พุทธศักราช ๒๕๖๙',
        xPercent: 50, yPercent: 64, fontFamily: 'Sarabun',
        fontSizeRatio: 0.021, color: '#0f172a', bold: false, align: 'center',
        maxWidthPercent: 86, lineHeight: 1.55
      },
      {
        key: 'ผู้ลงนามซ้าย',
        customText: '(พระครูกิตติวิสุทธิวัฒน์, ดร.)\nเจ้าอาวาสวัดบางโฉลงใน',
        xPercent: 35, yPercent: 89, fontFamily: 'Sarabun',
        fontSizeRatio: 0.018, color: '#0f172a', bold: false, align: 'center',
        maxWidthPercent: 40, lineHeight: 1.35
      },
      {
        key: 'ผู้ลงนามขวา',
        customText: '(นายชะอุ่ม แตงโสภา)\nนายกองค์การบริหารส่วนตำบลบางโฉลง',
        xPercent: 65, yPercent: 89, fontFamily: 'Sarabun',
        fontSizeRatio: 0.018, color: '#0f172a', bold: false, align: 'center',
        maxWidthPercent: 40, lineHeight: 1.35
      }
    ]
  },
  {
    id: 'general_training',
    name: 'อบรม / สัมมนาทั่วไป (ผู้ลงนาม 1 ท่าน)',
    nameYPercent: 45,
    items: [
      {
        key: 'หัวเรื่องโครงการ',
        customText: 'เกียรติบัตรฉบับนี้ให้ไว้เพื่อแสดงว่า',
        xPercent: 50, yPercent: 30, fontFamily: 'Sarabun',
        fontSizeRatio: 0.032, color: '#1e3a8a', bold: true, align: 'center',
        maxWidthPercent: 85, lineHeight: 1.3
      },
      {
        key: 'รายละเอียดโครงการ',
        customText: 'ได้ผ่านการอบรมโครงการ....................................................\nระหว่างวันที่ ........ เดือน ................ พุทธศักราช ๒๕๖๙\nขออำนวยพรให้ประสบความสุข ความเจริญก้าวหน้าสืบไป',
        xPercent: 50, yPercent: 63, fontFamily: 'Sarabun',
        fontSizeRatio: 0.022, color: '#334155', bold: false, align: 'center',
        maxWidthPercent: 84, lineHeight: 1.55
      },
      {
        key: 'ผู้ลงนาม',
        customText: '( .................................................... )\nผู้อำนวยการโรงเรียน',
        xPercent: 50, yPercent: 86, fontFamily: 'Sarabun',
        fontSizeRatio: 0.02, color: '#0f172a', bold: false, align: 'center',
        maxWidthPercent: 50, lineHeight: 1.35
      }
    ]
  },
  {
    id: 'award_competition',
    name: 'การแข่งขัน / มอบรางวัล (ผู้ลงนาม 1 ท่าน)',
    nameYPercent: 46,
    items: [
      {
        key: 'ชื่อหน่วยงาน',
        customText: 'โรงเรียน....................................................',
        xPercent: 50, yPercent: 22, fontFamily: 'Sarabun',
        fontSizeRatio: 0.026, color: '#b45309', bold: true, align: 'center',
        maxWidthPercent: 80, lineHeight: 1.3
      },
      {
        key: 'คำนำเกียรติบัตร',
        customText: 'ขอมอบเกียรติบัตรฉบับนี้ให้ไว้เพื่อแสดงว่า',
        xPercent: 50, yPercent: 33, fontFamily: 'Sarabun',
        fontSizeRatio: 0.028, color: '#1e3a8a', bold: true, align: 'center',
        maxWidthPercent: 82, lineHeight: 1.3
      },
      {
        key: 'รายละเอียดรางวัล',
        customText: 'ได้รับรางวัล....................................................\nการแข่งขัน.................................................... ประจำปีการศึกษา ๒๕๖๙\nให้ไว้ ณ วันที่ ........ เดือน ................ พุทธศักราช ๒๕๖๙',
        xPercent: 50, yPercent: 64, fontFamily: 'Sarabun',
        fontSizeRatio: 0.021, color: '#1e293b', bold: false, align: 'center',
        maxWidthPercent: 84, lineHeight: 1.55
      },
      {
        key: 'ผู้ลงนาม',
        customText: '( .................................................... )\nผู้อำนวยการโรงเรียน',
        xPercent: 50, yPercent: 87, fontFamily: 'Sarabun',
        fontSizeRatio: 0.02, color: '#0f172a', bold: false, align: 'center',
        maxWidthPercent: 50, lineHeight: 1.35
      }
    ]
  }

  // =========================================================================
  // ตัวอย่างการเพิ่มชุดข้อความใหม่ (เอาเครื่องหมาย // ออกแล้วแก้ข้อความได้เลย)
  // =========================================================================
  /*
  ,
  {
    id: 'custom_template_1',
    name: 'ชื่อชุดข้อความที่จะแสดงใน Dropdown',
    nameYPercent: 46,
    items: [
      {
        key: 'หัวเรื่องโครงการ',
        customText: 'ชื่อโครงการหรือกิจกรรม',
        xPercent: 50, yPercent: 28, fontFamily: 'Charmonman',
        fontSizeRatio: 0.04, color: '#0f172a', bold: true, align: 'center',
        maxWidthPercent: 85, lineHeight: 1.3
      },
      {
        key: 'รายละเอียด',
        customText: 'บรรทัดที่ 1\nบรรทัดที่ 2',
        xPercent: 50, yPercent: 64, fontFamily: 'Sarabun',
        fontSizeRatio: 0.022, color: '#334155', bold: false, align: 'center',
        maxWidthPercent: 84, lineHeight: 1.55
      },
      {
        key: 'ผู้ลงนาม',
        customText: '( ชื่อ-นามสกุล )\nตำแหน่ง',
        xPercent: 50, yPercent: 87, fontFamily: 'Sarabun',
        fontSizeRatio: 0.02, color: '#0f172a', bold: false, align: 'center',
        maxWidthPercent: 45, lineHeight: 1.35
      }
    ]
  }
  */
];
