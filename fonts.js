// =========================================================================
// ศูนย์รวมฟอนต์กลาง (แก้ไฟล์นี้ไฟล์เดียว อัปเดตทั้งเกียรติบัตรและป้ายชื่อ)
// =========================================================================
const SHARED_FONT_GROUPS = [
  {
    label: 'ฟอนต์มาตรฐาน',
    fonts: [
      { value: 'Sarabun', text: 'Sarabun (สารบรรณ)', google: 'Sarabun:wght@400;700', fallback: 'sans-serif' },
      { value: 'Prompt', text: 'Prompt (พร้อมท์)', google: 'Prompt:wght@400;700', fallback: 'sans-serif' },
      { value: 'Kanit', text: 'Kanit (คณิต)', google: 'Kanit:wght@400;700', fallback: 'sans-serif' },
      { value: 'Charm', text: 'Charm (ตัวเขียน)', google: 'Charm:wght@400;700', fallback: 'cursive' },
      { value: 'Mali', text: 'Mali (มะลิ)', google: 'Mali:wght@400;700', fallback: 'cursive' }
    ]
  },
  {
    label: 'ฟอนต์ลายไทย / ทางการสวยงาม',
    fonts: [
      { value: 'Srisakdi', text: 'ศรีศักดิ์ (Srisakdi - ลายไทยโบราณ)', google: 'Srisakdi:wght@400;700', fallback: 'cursive' },
      { value: 'Charmonman', text: 'ชามอนแมน (Charmonman - อาลักษณ์)', google: 'Charmonman:wght@400;700', fallback: 'cursive' },
      { value: 'Chonburi', text: 'ชลบุรี (Chonburi - ไทยประยุกต์หนา)', google: 'Chonburi', fallback: 'serif' },
      { value: 'Pattaya', text: 'พัทยา (Pattaya - พู่กันไทย)', google: 'Pattaya', fallback: 'sans-serif' },
      { value: 'Maitree', text: 'ไมตรี (Maitree - ทางการมีหัว)', google: 'Maitree:wght@400;700', fallback: 'serif' },
      { value: 'Niramit', text: 'นิรมิต (Niramit - อ่อนช้อย)', google: 'Niramit:wght@400;700', fallback: 'sans-serif' },
      { value: 'Thasadith', text: 'ทศดิศ (Thasadith - ร่วมสมัยมีเอกลักษณ์)', google: 'Thasadith:wght@400;700', fallback: 'sans-serif' }

      // ตัวอย่างถ้าอยากเพิ่มฟอนต์จากไฟล์ .ttf ที่อัปโหลดขึ้น Git เอง:
      // { value: 'MN RAMMAKIAN', text: 'รามเกียรติ์ (MN RAMMAKIAN)', file: './MN-RAMMAKIAN.ttf', format: 'truetype', fallback: 'sans-serif' }
    ]
  }
];

(function initSharedFonts() {
  // 1. สร้างลิงก์ Google Fonts อัตโนมัติและฉีดเข้า <head>
  const googleFamilies = [];
  const customFaceCss = [];

  SHARED_FONT_GROUPS.forEach((group) => {
    group.fonts.forEach((f) => {
      if (f.google) {
        googleFamilies.push(`family=${f.google}`);
      } else if (f.file) {
        customFaceCss.push(`
          @font-face {
            font-family: '${f.value}';
            src: url('${f.file}') format('${f.format || 'truetype'}');
            font-weight: normal;
            font-style: normal;
            font-display: swap;
          }
        `);
      }
    });
  });

  if (googleFamilies.length > 0) {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = `https://fonts.googleapis.com/css2?${googleFamilies.join('&')}&display=swap`;
    document.head.appendChild(link);
  }

  if (customFaceCss.length > 0) {
    const style = document.createElement('style');
    style.textContent = customFaceCss.join('\n');
    document.head.appendChild(style);
  }

  // 2. เติมตัวเลือกลงใน Dropdown (#inputFontFamily) ของหน้านั้นๆ อัตโนมัติ
  const selectEl = document.getElementById('inputFontFamily');
  if (!selectEl) return;

  selectEl.innerHTML = '';
  SHARED_FONT_GROUPS.forEach((group) => {
    const optgroup = document.createElement('optgroup');
    optgroup.label = group.label;

    group.fonts.forEach((f) => {
      const opt = document.createElement('option');
      opt.value = f.value;
      opt.textContent = f.text;
      opt.style.fontFamily = `'${f.value}', ${f.fallback || 'sans-serif'}`;
      optgroup.appendChild(opt);
    });

    selectEl.appendChild(optgroup);
  });
})();