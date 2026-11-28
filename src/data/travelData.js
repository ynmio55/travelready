export const GERMANY_DATA_I18N = {
  th: {
    id: 'de',
    countryCode: 'de',
    name: 'เยอรมนี',
    nameEn: 'Germany',
    scopeBadge: 'พาสปอร์ตไทย ✈ เยอรมนี',
    region: 'สหภาพยุโรป (เขตเชงเก้น • Schengen Area)',
    airportCode: 'FRA (Frankfurt) / MUC (Munich)',
    flightTime: '~11 ชม. 30 นาที (บินตรงจาก BKK)',
    tagline:
      'คู่มือเตรียมความพร้อมด้านเอกสารและกฎการเดินทางเข้าประเทศเยอรมนี สำหรับผู้ถือหนังสือเดินทางไทย',

    hero: {
      windowLeftTitle1: 'Germany',
      windowLeftTitle2: 'Readiness',
      windowLeftSubTitle: 'Interactive Guide for Thai Passport Holders',
      windowLeftDesc:
        'เข้าใจกฎพาสปอร์ต วีซ่าเชงเก้น การตรวจคนเข้าเมือง และการต่อเครื่องไปเยอรมนีแบบเข้าใจง่าย',
      windowRightTitle1: 'Destination',
      windowRightTitle2: 'เยอรมนี',
      scrollBtn: 'เลื่อนลงเพื่อสำรวจ 4 หมวดหลัก',
      skyLeftLabel: 'THAI PASSPORT → GERMANY',
      skyLeftTitle: 'เตรียมพร้อมก่อนบิน\nสู่สหพันธ์สาธารณรัฐเยอรมนี',
      skyLeftDesc:
        'เรียนรู้เงื่อนไขสำคัญด้วยตนเอง ทั้งการคำนวณอายุพาสปอร์ตหลังวันกลับ วิธีอ่านสติกเกอร์วีซ่าเชงเก้น เอกสารหน้าด่าน ตม. และกฎการต่อเครื่อง',
      skyRightLabel: 'KEY REQUIREMENT',
      skyRightTitle: 'ต้องขอวีซ่าเชงเก้น (Type C)',
      skyRightDesc:
        'พาสปอร์ตไทยบุคคลทั่วไปต้องขอวีซ่าเชงเก้นล่วงหน้า พาสปอร์ตต้องมีอายุเหลืออย่างน้อย 3 เดือนหลังวันเดินทางออกจากเชงเก้น พร้อมประกันเดินทางวงเงิน ≥ 30,000 ยูโร'
    },

    flyover: {
      topHeader: 'FEDERAL REPUBLIC OF GERMANY • SCHENGEN AREA',
      leftBig: 'Fly with',
      leftTitle: 'เข้าใจกฎเชงเก้นก่อนออกเดินทาง',
      leftDesc:
        'ลดข้อผิดพลาดเรื่องวันหมดอายุวีซ่า จำนวนวันพำนัก เอกสารหน้าด่าน ตม. และการแวะต่อเครื่องในยุโรป',
      rightBig: 'Clarity',
      rightLabel: '4 INTERACTIVE MODULES',
      rightTitle: 'Passport • Visa • Entry • Transit',
      rightDesc: 'ออกแบบให้ทดลองกดสำรวจและตรวจสอบเบื้องต้นได้ด้วยตนเอง',
      strip1Label: '01 / PASSPORT RULE ↗',
      strip1Val: 'เหลือ ≥ 3 เดือนหลังวันกลับ',
      strip2Label: '02 / SCHENGEN VISA ↗',
      strip2Val: 'กฎ 90/180 วัน & อ่านสติกเกอร์วีซ่า',
      strip3Label: '03 / BORDER CONTROL ↗',
      strip3Val: 'หลักฐานเข้าเมือง & ประกัน 30,000 €',
      strip4Label: '04 / TRANSIT SIMULATOR ↗',
      strip4Val: 'ต่อเครื่อง 1 จุด vs 2 จุดในเชงเก้น'
    },

    // ========================================================================
    // 01 / PASSPORT REQUIREMENTS (TH)
    // ========================================================================
    passport: {
      sectionTitle: 'ข้อกำหนดหนังสือเดินทาง\nเข้าประเทศเยอรมนี',
      sectionIntro:
        'เยอรมนีใช้กฎหมายพรมแดนเชงเก้น (Schengen Borders Code) โดยกำหนดว่าหนังสือเดินทางต้องมีอายุคงเหลืออย่างน้อย 3 เดือนหลังวันเดินทางออกจากเขตเชงเก้น และออกเล่มมาไม่เกิน 10 ปี',
      toolBadge: 'PASSPORT VALIDITY CHECKER',
      toolTitle: 'ตรวจสอบวันหมดอายุพาสปอร์ต',
      toolSubtitle:
        'ระบุวันเดินทางไป-กลับ และวันหมดอายุพาสปอร์ต เพื่อเทียบเกณฑ์ 3 เดือนหลังวันกลับ',
      input1Label: '1. วันเดินทางถึงเยอรมนี',
      input2Label: '2. วันเดินทางออกจากเชงเก้น',
      input3Label: '3. วันหมดอายุพาสปอร์ต',
      invalidDatesMsg: 'กรุณาระบุวันที่ให้ครบทั้ง 3 ช่อง',
      returnBeforeDepMsg: 'วันเดินทางกลับต้องอยู่หลังหรือตรงกับวันเดินทางไป',
      fail3MoTitle: 'ไม่ผ่านเกณฑ์เชงเก้น — พาสปอร์ตเหลืออายุน้อยกว่า 3 เดือนหลังวันกลับ',
      warn6MoTitle: 'ผ่านเกณฑ์ 3 เดือนหลังวันกลับ แต่เหลือน้อยกว่า 6 เดือนในวันบินไป (แนะนำทำเล่มใหม่)',
      passTitle: 'ผ่านเกณฑ์มาตรฐาน ทั้งกฎหมายเชงเก้นและสายการบิน',
      stat1Label: 'ระยะเวลาทริป',
      stat1Unit: 'วัน',
      stat1Over90: 'เกินโควตาวีซ่าระยะสั้น 90 วัน',
      stat1Under90: 'อยู่ในเกณฑ์วีซ่าระยะสั้น (≤ 90 วัน)',
      stat2Label: 'กฎเชงเก้น (≥ 3 เดือนหลังกลับ)',
      stat2Pass: 'ผ่านเกณฑ์ ✓',
      stat2Fail: 'ไม่ผ่าน ✕',
      stat2NotePrefix: 'ต้องหมดอายุหลัง',
      stat3Label: 'เกณฑ์สายการบิน (≥ 6 เดือน)',
      stat3Pass: 'ผ่านเกณฑ์ ✓',
      stat3Warn: 'ควรทำเล่มใหม่',
      stat3Note: 'นับจากวันออกเดินทางขาไป',
      specs: [
        {
          code: '01.1',
          metric: '≥ 3 เดือนหลังกลับ',
          title: 'อายุพาสปอร์ตคงเหลือหลังวันเดินทางกลับ',
          desc: 'พาสปอร์ตต้องมีอายุเหลืออย่างน้อย 3 เดือนนับจากวันที่ออกจากเยอรมนี/เชงเก้น (สายการบินแนะนำให้เหลือ ≥ 6 เดือนนับจากวันบินไป)'
        },
        {
          code: '01.2',
          metric: 'อายุเล่ม ≤ 10 ปี',
          title: 'วันออกหนังสือเดินทางไม่เกิน 10 ปี',
          desc: 'หนังสือเดินทางต้องออกให้ไม่เกิน 10 ปีนับถึงวันเดินทาง เล่มที่เคยต่ออายุเกิน 10 ปีไม่สามารถใช้เข้าเขตเชงเก้นได้'
        },
        {
          code: '01.3',
          metric: '≥ 2 หน้าว่าง',
          title: 'หน้าว่างสำหรับติดวีซ่าและตราประทับ',
          desc: 'ต้องมีหน้าว่างอย่างน้อย 2 หน้า สำหรับติดสติกเกอร์วีซ่าเชงเก้นและประทับตราเข้า-ออกเมืองของ ตม. เยอรมนี'
        }
      ]
    },

    // ========================================================================
    // 02 / VISA REQUIREMENTS (TH)
    // ========================================================================
    visa: {
      sectionTitle: 'วิธีอ่านสติกเกอร์วีซ่าเชงเก้น\nและสิทธิ์การเดินทางเข้า-ออก',
      sectionIntro:
        'ผู้เดินทางมักสับสนระหว่าง "ช่วงเวลาที่วีซ่าใช้ได้ (FROM...UNTIL)" กับ "จำนวนวันที่อนุญาตให้อยู่จริง (DURATION OF STAY)" คลิกแต่ละช่องบนวีซ่าจำลองด้านล่างเพื่อดูคำอธิบาย',
      stickerClickHint: 'คลิกช่องข้อมูลบนวีซ่าเพื่อดูคำอธิบาย',
      fieldValidFor: 'VALID FOR / พื้นที่ใช้ได้',
      fieldType: 'TYPE / ประเภท',
      fieldFrom: 'FROM / วันเริ่มใช้',
      fieldUntil: 'UNTIL / วันหมดอายุ',
      fieldEntries: 'NUMBER OF ENTRIES',
      fieldDuration: 'DURATION OF STAY',
      criticalRuleLabel: 'ตัวอย่างและข้อควรระวัง',
      scenarioBadge: 'ENTRY SIMULATOR • SINGLE VS MULTIPLE ENTRY',
      scenarioHeading: 'จำลองเส้นทาง: วีซ่าเข้าได้ครั้งเดียว (01) vs หลายครั้ง (MULT)',
      casePrefix: 'เส้นทางที่',
      routePrefix: 'รูทบิน:',
      hotspots: [
        {
          id: 'validity',
          problemSolved: 'กรอบเวลาใช้วีซ่า (FROM – UNTIL)',
          title: 'ช่วงวันที่อนุญาตให้เดินทางเข้า-ออก',
          explanation:
            'ระบุวันแรกที่เดินทางเข้าได้ (FROM) และวันสุดท้ายที่ต้องเดินทางออกจากเขตเชงเก้น (UNTIL) เป็นเพียง "กรอบเวลาของบัตรวีซ่า" ไม่ใช่จำนวนวันที่อนุญาตให้อยู่ได้ทั้งหมด',
          warning:
            'ห้ามเดินทางเข้าก่อนวัน FROM และต้องบินออกจากเขตเชงเก้นก่อนเวลา 23:59 น. ของวัน UNTIL'
        },
        {
          id: 'duration',
          problemSolved: 'จำนวนวันพำนักสูงสุด (DURATION OF STAY)',
          title: 'จำนวนวันที่อนุญาตให้อยู่ในเชงเก้นจริง',
          explanation:
            'ตัวเลขในช่องนี้ (เช่น 15 DAYS) คือจำนวนวันรวมสูงสุดที่คุณพำนักในเขตเชงเก้นได้จริงภายในกรอบ FROM–UNTIL โดยนับวันที่เครื่องลงเป็นวันที่ 1 และวันบินออกเป็นวันสุดท้าย',
          warning:
            'ตัวอย่าง: วีซ่าใช้ได้ 01–31 ธ.ค. แต่ระบุ DURATION OF STAY 15 DAYS หากอยู่ตั้งแต่ 1–20 ธ.ค. (20 วัน) จะถือว่าอยู่เกินกำหนด (Overstay) ทันที แม้ยังไม่ถึงวันที่ 31 ธ.ค.'
        },
        {
          id: 'entries',
          problemSolved: 'จำนวนครั้งที่เข้าเชงเก้น (NUMBER OF ENTRIES)',
          title: 'สิทธิ์การเดินทางเข้า-ออก (01 / 02 / MULT)',
          explanation:
            '"01" (Single) เข้าเขตเชงเก้นได้ 1 ครั้ง, "02" (Double) เข้าได้ 2 ครั้ง และ "MULT" (Multiple) เข้า-ออกเขตเชงเก้นได้ไม่จำกัดครั้งภายในจำนวนวันที่ได้รับอนุญาต',
          warning:
            'ข้อควรระวัง: หากถือวีซ่า "01" คุณเดินทางข้ามไปฝรั่งเศสหรือสวิตเซอร์แลนด์ได้เพราะอยู่ในเชงเก้นเหมือนกัน แต่ถ้าบินแวะไปลอนดอน (อังกฤษอยู่นอกเชงเก้น) สิทธิ์วีซ่าจะหมดทันทีและบินกลับเข้าเยอรมนีไม่ได้'
        },
        {
          id: 'type',
          problemSolved: 'เขตพื้นที่และกฎ 90/180 วัน (TYPE C)',
          title: 'วีซ่าระยะสั้นสำหรับกลุ่มประเทศเชงเก้น',
          explanation:
            '"SCHENGEN STATEN" ใช้เดินทางได้ทั่วกลุ่มเชงเก้น 29 ประเทศ โดยการยื่นขอที่สถานทูตเยอรมนี เยอรมนีจะต้องเป็นจุดหมายหลักที่พำนักนานที่สุดในทริป',
          warning:
            'วีซ่า Type C อนุญาตให้พำนักรวมกันสูงสุดไม่เกิน 90 วัน ภายในช่วงเวลา 180 วันย้อนหลัง'
        }
      ],
      entryScenarios: [
        {
          id: 'single_schengen',
          badge: 'เดินทางได้ปกติ',
          isAllowed: true,
          title: 'วีซ่า Single Entry (01) • บินลงแฟรงก์เฟิร์ต นั่งรถไฟไปปารีส แล้วบินกลับไทยจากมิวนิก',
          route: 'BKK ✈ Frankfurt (เยอรมนี) 🚆 Paris (ฝรั่งเศส) 🚆 Munich (เยอรมนี) ✈ BKK',
          reason:
            'เยอรมนีและฝรั่งเศสอยู่ในเขตเชงเก้นเดียวกัน การเดินทางข้ามแดนระหว่างสองประเทศจึงไม่ถือเป็นการออกนอกเขตเชงเก้น ใช้วีซ่า Single Entry (01) ได้ตลอดทริป'
        },
        {
          id: 'single_uk_trap',
          badge: 'กลับเข้าเยอรมนีไม่ได้',
          isAllowed: false,
          title: 'วีซ่า Single Entry (01) • บินลงเยอรมนี แวะบินไปลอนดอน (UK) แล้วจะกลับมาขึ้นเครื่องที่เยอรมนี',
          route: 'BKK ✈ Frankfurt (เข้าครั้งที่ 1) ✈ London (ออกนอกเชงเก้น) ⛔ กลับเข้า Frankfurt ไม่ได้',
          reason:
            'อังกฤษ (UK) ไม่ได้อยู่ในเขตเชงเก้น ทันทีที่บินออกจากเยอรมนีไปลอนดอน สิทธิ์การเข้า 1 ครั้ง (01) จะถูกใช้หมดทันที หากจะเดินทางรูทนี้ต้องขอวีซ่าเชงเก้นแบบ 02 หรือ MULT เท่านั้น'
        },
        {
          id: 'mult_entry',
          badge: 'เดินทางได้ปกติ',
          isAllowed: true,
          title: 'วีซ่า Multiple Entry (MULT) • แวะออกนอกเชงเก้นไปลอนดอน แล้วบินกลับเข้าเยอรมนีได้',
          route: 'BKK ✈ Frankfurt ✈ London (นอกเชงเก้น) ✈ Munich (เข้าเชงเก้นรอบ 2) ✈ BKK',
          reason:
            'วีซ่า "MULT" อนุญาตให้ออกนอกเขตเชงเก้นและกลับเข้ามาใหม่ได้หลายครั้ง ตราบใดที่ยังอยู่ในกรอบวัน FROM–UNTIL และจำนวนวันรวมในเชงเก้นไม่เกิน DURATION OF STAY'
        }
      ]
    },

    // ========================================================================
    // 03 / ENTRY REQUIREMENTS (TH)
    // ========================================================================
    entry: {
      sectionTitle: 'เอกสารสำคัญหน้าด่าน\nตม. เยอรมนี (Bundespolizei)',
      summary:
        'การมีวีซ่าเชงเก้นในเล่มไม่ได้การันตีการเข้าเมืองอัตโนมัติ ตำรวจสหพันธ์เยอรมนี (Bundespolizei) ที่สนามบิน Frankfurt และ Munich มักขอดูเอกสารยืนยันแผนการเดินทางจริงหน้าด่าน',
      authorityLabel: 'หน่วยงานตรวจคนเข้าเมือง',
      authority: 'ตำรวจสหพันธ์สาธารณรัฐเยอรมนี (Bundespolizei)',
      insuranceLabel: 'ประกันภัยการเดินทางภาคบังคับ',
      mandatoryInsurance: 'วงเงินคุ้มครองขั้นต่ำ 30,000 ยูโร (ประมาณ 1.5 ล้านบาท)',
      toolBadge: 'BORDER CONTROL DOCUMENTS',
      toolTitle: 'คลิกเลือกเอกสารเพื่อดูเกณฑ์มาตรฐานและข้อผิดพลาดที่พบบ่อย',
      stdReqLabel: 'สิ่งที่ต้องเตรียมแสดงหน้าด่าน',
      mistakeLabel: 'ข้อผิดพลาดที่ทำให้ถูกปฏิเสธเข้าเมือง',
      documents: [
        {
          id: 'accommodation',
          code: '03.1',
          title: 'หลักฐานการจองที่พักตลอดทริป',
          requirement: 'ใบจองโรงแรมครบทุกคืน หรือหนังสือเชิญที่พักอย่างเป็นทางการ',
          commonMistake:
            'จองโรงแรมเพื่อใช้ยื่นวีซ่าแล้วกดยกเลิกหลังได้วีซ่าโดยไม่มีใบจองใหม่ ตำรวจ ตม. เยอรมนีตรวจสอบสถานะใบจองจริงหน้าด่านและมีสิทธิ์เพิกถอนวีซ่าทันทีหากใบจองถูกยกเลิก',
          advice:
            'พิมพ์ใบจองที่พักทุกคืนที่ระบุชื่อผู้เดินทางตรงกับวันเดินทางจริง หากเปลี่ยนโรงแรมต้องนำใบจองใหม่ที่ยืนยันแล้วมาแสดง'
        },
        {
          id: 'return_ticket',
          code: '03.2',
          title: 'ตั๋วเครื่องบินขากลับ (Return Ticket)',
          requirement: 'ตั๋วเครื่องบินขากลับที่ออกตั๋วแล้ว (Confirmed E-Ticket)',
          commonMistake:
            'แสดงเฉพาะใบจองตั๋วชั่วคราวที่ยังไม่ได้ชำระเงิน หรือวันเดินทางกลับเกินจำนวนวัน DURATION OF STAY ที่ระบุบนวีซ่า',
          advice:
            'พิมพ์ใบ E-Ticket ที่มีหมายเลขตั๋ว 13 หลัก และตรวจสอบให้แน่ใจว่าวันบินออกจากเชงเก้นไม่เกินจำนวนวันที่ได้รับอนุญาต'
        },
        {
          id: 'insurance',
          code: '03.3',
          title: 'ประกันการเดินทางเชงเก้น (≥ 30,000 €)',
          requirement: 'กรมธรรม์คุ้มครองค่ารักษาพยาบาลและส่งตัวกลับ ≥ 30,000 ยูโร',
          commonMistake:
            'เลื่อนวันเดินทางแต่ลืมแจ้งบริษัทประกันให้ปรับวันคุ้มครองในกรมธรรม์ หรือไม่ได้พกสำเนากรมธรรม์ภาษาอังกฤษติดตัวขึ้นเครื่อง',
          advice:
            'ตรวจสอบวันเริ่มและสิ้นสุดความคุ้มครองในตารางกรมธรรม์ภาษาอังกฤษให้ครอบคลุมตลอดทริปในเขตเชงเก้น'
        },
        {
          id: 'financial',
          code: '03.4',
          title: 'หลักฐานการเงินและแผนการเดินทาง',
          requirement: 'แผนการเดินทางภาษาอังกฤษ บัตรเครดิต/Travel Card และเงินสดยูโร',
          commonMistake:
            'ตอบคำถามเจ้าหน้าที่ ตม. ไม่ได้ว่าเดินทางไปเมืองไหนบ้าง หรือไม่มีหลักฐานค่าใช้จ่ายสำหรับการพำนัก',
          advice:
            'เตรียมตารางทริปภาษาอังกฤษแบบกระชับ พร้อมบัตรเครดิต/Travel Card และเงินสดตามความเหมาะสม (เงินสดตั้งแต่ 10,000 ยูโรขึ้นไปต้องสำแดงศุลกากร)'
        }
      ]
    },

    // ========================================================================
    // 04 / TRANSIT REQUIREMENTS (TH)
    // ========================================================================
    transit: {
      sectionTitle: 'กฎการแวะต่อเครื่อง\nผ่านสนามบินเยอรมนี',
      summary:
        'การแวะเปลี่ยนเครื่อง (Transit) ที่สนามบินในเยอรมนีต้องใช้วีซ่าเชงเก้นหรือไม่ ขึ้นอยู่กับว่าคุณแวะสนามบินในเขตเชงเก้นกี่จุด และต้องออกนอกเขต Airside หรือไม่',
      keyDistinctionLabel: 'สรุปกฎเหล็กการต่อเครื่องในเยอรมนี',
      keyDistinction1:
        '1. แวะเยอรมนี 1 จุดไปนอกเชงเก้น: อยู่เฉพาะใน Airside และกระเป๋าเช็กทรู — ไม่ต้องใช้วีซ่าเชงเก้น',
      keyDistinction2:
        '2. แวะในเชงเก้น 2 จุดขึ้นไป (เช่น FRA → MUC): ถือเป็นไฟลต์ภายในเชงเก้น — บังคับต้องมีวีซ่าเชงเก้น!',
      toolBadge: 'TRANSIT ROUTE SIMULATOR',
      toolTitle: 'เลือกรูปแบบเส้นทางต่อเครื่องเพื่อตรวจสอบเงื่อนไขวีซ่า',
      conditionsHeading: 'เงื่อนไขสำคัญของเส้นทางนี้',
      routes: [
        {
          id: 'route_single_non_schengen',
          label: 'กรณีที่ 1: แวะเยอรมนี 1 จุด ไปนอกเชงเก้น',
          routeCode: 'BKK ✈ Frankfurt (FRA) ✈ London (LHR) / New York (JFK)',
          visaRequired: false,
          statusText: 'ไม่ต้องใช้วีซ่าเชงเก้น (Airside Transit)',
          explanation:
            'พาสปอร์ตไทยที่แวะเปลี่ยนเครื่องในเยอรมนีเพียง 1 สนามบิน เพื่อบินต่อไปยังประเทศนอกเขตเชงเก้น ไม่ต้องขอวีซ่าเชงเก้น และได้รับการยกเว้น Airport Transit Visa (Type A)',
          conditions: [
            'ต้องเป็นตั๋วบุ๊กกิ้งเดียวกัน (Through-ticket) ที่เช็กทรูกระเป๋าไปถึงปลายทางสุดท้าย',
            'ต้องรอต่อเครื่องภายในเขต International Transit Area (Airside) เท่านั้น',
            'ห้ามเดินออกผ่านด่านตรวจคนเข้าเมืองไปยังพื้นที่สาธารณะ'
          ]
        },
        {
          id: 'route_double_schengen',
          label: 'กรณีที่ 2: แวะสนามบินในเชงเก้น 2 จุดขึ้นไป',
          routeCode: 'BKK ✈ Frankfurt (FRA) ✈ Munich (MUC) ✈ London (LHR)',
          visaRequired: true,
          statusText: 'บังคับต้องมีวีซ่าเชงเก้น (Type C)!',
          explanation:
            'แม้ปลายทางสุดท้ายจะอยู่นอกเชงเก้น แต่การแวะสนามบินในเชงเก้นตั้งแต่ 2 จุดขึ้นไป (เช่น แวะ Frankfurt แล้วต่อเครื่องที่ Munich) เที่ยวบินช่วง FRA → MUC จะถือเป็นเที่ยวบินภายในเขตเชงเก้นทันที',
          conditions: [
            'ต้องผ่านด่าน ตม. เข้าเขตเชงเก้นตั้งแต่สนามบินแรก (Frankfurt)',
            'หากไม่มีวีซ่าเชงเก้น สายการบินที่สุวรรณภูมิจะปฏิเสธการเช็กอินทันที',
            'เมื่อถึงสนามบินที่สอง (Munich) จึงจะผ่านด่าน ตม. ขาออกเพื่อบินไปนอกเชงเก้น'
          ]
        },
        {
          id: 'route_self_transfer',
          label: 'กรณีที่ 3: ตั๋วแยกบุ๊กกิ้ง / ต้องรับกระเป๋าเช็กอินใหม่',
          routeCode: 'BKK ✈ Frankfurt (รับกระเป๋า/เช็กอินใหม่) ✈ ปลายทางอื่น',
          visaRequired: true,
          statusText: 'บังคับต้องมีวีซ่าเชงเก้น (Type C)!',
          explanation:
            'หากจองตั๋วแยก 2 บุ๊กกิ้ง (Self-transfer) ที่สายการบินไม่ส่งกระเป๋าต่อเนื่องให้ หรือต้องออกไปยังพื้นที่ Landside เพื่อเช็กอินใหม่',
          conditions: [
            'สายการบินขาแรกจะถือว่าปลายทางตามตั๋วของคุณคือประเทศเยอรมนี',
            'ต้องผ่านด่าน ตม. เยอรมนีเพื่อออกมารับกระเป๋าที่สายพานและเช็กอินใหม่',
            'จำเป็นต้องมีวีซ่าเชงเก้น (Type C) แม้จะแวะเปลี่ยนเครื่องเพียงไม่กี่ชั่วโมง'
          ]
        }
      ]
    },

    finale: {
      badge: 'คู่มือเตรียมความพร้อมก่อนเดินทางไปเยอรมนี',
      title: 'ตรวจสอบครบทั้ง 4 หมวด\nก่อนออกเดินทาง',
      desc: 'ต้นแบบเว็บไซต์เพื่อการสื่อสารข้อกำหนดด้านหนังสือเดินทาง วีซ่าเชงเก้น การตรวจคนเข้าเมือง และการต่อเครื่องสู่ประเทศเยอรมนีอย่างถูกต้อง',
      disclaimer:
        'เว็บไซต์นี้เป็นต้นแบบเพื่อการสื่อสารและอธิบายข้อกำหนดการเดินทางเข้าสหพันธ์สาธารณรัฐเยอรมนีเบื้องต้นสำหรับผู้ถือหนังสือเดินทางไทยเท่านั้น เงื่อนไขของผู้โดยสารแต่ละท่านอาจแตกต่างกันตามกรณี โปรดตรวจสอบข้อมูลล่าสุดกับสถานเอกอัครราชทูตเยอรมนีประจำประเทศไทยก่อนเดินทาง'
    }
  },

  // ==========================================================================
  // ENGLISH (EN) LOCALIZATION — Crisp, natural aviation editorial copy
  // ==========================================================================
  en: {
    id: 'de',
    countryCode: 'de',
    name: 'Germany',
    nameEn: 'Germany',
    scopeBadge: 'TH Passport ✈ Germany',
    region: 'European Union (Schengen Area)',
    airportCode: 'FRA (Frankfurt) / MUC (Munich)',
    flightTime: '~11h 30m (Direct from BKK)',
    tagline:
      'Interactive travel and document readiness guide to Germany for Thai passport holders.',

    hero: {
      windowLeftTitle1: 'Germany',
      windowLeftTitle2: 'Readiness',
      windowLeftSubTitle: 'Interactive Guide for Thai Passport Holders',
      windowLeftDesc:
        'Master passport validity rules, Schengen visa stickers, border inspection proofs, and transit rules for Germany.',
      windowRightTitle1: 'Destination',
      windowRightTitle2: 'Germany',
      scrollBtn: 'Explore the 4 core modules',
      skyLeftLabel: 'THAI PASSPORT → GERMANY',
      skyLeftTitle: 'Travel & Document Rules\nfor Entering Germany',
      skyLeftDesc:
        'Verify your passport against the 3-month post-departure rule, decode Schengen visa stickers, prepare border documents, and check transit connections.',
      skyRightLabel: 'KEY REQUIREMENT',
      skyRightTitle: 'Schengen Visa (Type C)',
      skyRightDesc:
        'Thai ordinary passport holders require a Schengen Visa prior to departure. Passports must remain valid for at least 3 months after leaving the Schengen zone.'
    },

    flyover: {
      topHeader: 'FEDERAL REPUBLIC OF GERMANY • SCHENGEN AREA',
      leftBig: 'Fly with',
      leftTitle: 'Understand Schengen Rules Before Takeoff',
      leftDesc:
        'Avoid common mistakes with visa expiry dates, authorized days of stay, border control proofs, and European transit routes.',
      rightBig: 'Clarity',
      rightLabel: '4 INTERACTIVE MODULES',
      rightTitle: 'Passport • Visa • Entry • Transit',
      rightDesc: 'Built for clear visual learning and instant preliminary date checks.',
      strip1Label: '01 / PASSPORT RULE ↗',
      strip1Val: '≥ 3 Months Valid After Return',
      strip2Label: '02 / SCHENGEN VISA ↗',
      strip2Val: '90/180-Day Rule & Visa Decoder',
      strip3Label: '03 / BORDER CONTROL ↗',
      strip3Val: 'Entry Proofs & €30,000 Insurance',
      strip4Label: '04 / TRANSIT SIMULATOR ↗',
      strip4Val: '1-Stop vs 2-Stop Schengen Transit'
    },

    // ========================================================================
    // 01 / PASSPORT REQUIREMENTS (EN)
    // ========================================================================
    passport: {
      sectionTitle: 'Passport Requirements\nfor Entering Germany',
      sectionIntro:
        'Under the Schengen Borders Code (Article 6), your passport must remain valid for at least 3 months after your planned departure from the Schengen area and must have been issued within the past 10 years.',
      toolBadge: 'PASSPORT VALIDITY CHECKER',
      toolTitle: 'Check Your Passport Expiry Date',
      toolSubtitle:
        'Enter your arrival date, Schengen departure date, and passport expiry date to verify compliance.',
      input1Label: '1. Arrival in Germany',
      input2Label: '2. Departure from Schengen',
      input3Label: '3. Passport Expiry Date',
      invalidDatesMsg: 'Please select all three dates.',
      returnBeforeDepMsg: 'Departure date must be on or after your arrival date.',
      fail3MoTitle:
        'Not Compliant — Less than 3 months validity remaining after departing Schengen',
      warn6MoTitle:
        'Meets the 3-month Schengen rule, but has under 6 months validity at departure (Renewal advised)',
      passTitle: 'Compliant — Meets both Schengen law and airline check-in standards',
      stat1Label: 'Trip Duration',
      stat1Unit: 'Days',
      stat1Over90: 'Exceeds 90-day short-stay limit',
      stat1Under90: 'Within short-stay limit (≤ 90 days)',
      stat2Label: 'Schengen Rule (≥ 3 Mo. After Return)',
      stat2Pass: 'Compliant ✓',
      stat2Fail: 'Not Compliant ✕',
      stat2NotePrefix: 'Must expire after',
      stat3Label: 'Airline Standard (≥ 6 Mo. Outbound)',
      stat3Pass: 'Compliant ✓',
      stat3Warn: 'Renew Soon',
      stat3Note: 'From outbound departure date',
      specs: [
        {
          code: '01.1',
          metric: '≥ 3 Mo. After Return',
          title: '3-Month Post-Departure Validity',
          desc: 'Your passport must remain valid for at least 3 months beyond the date you exit Germany/Schengen (Airlines also recommend ≥ 6 months validity on your outbound flight).'
        },
        {
          code: '01.2',
          metric: 'Issued ≤ 10 Years',
          title: '10-Year Issuance Limit',
          desc: 'Passports must have been issued within the last 10 years. Passports extended beyond 10 years from their original issue date are not valid for Schengen entry.'
        },
        {
          code: '01.3',
          metric: '≥ 2 Blank Pages',
          title: 'Blank Visa Pages',
          desc: 'At least 2 blank pages are required for the Schengen Visa sticker and entry/exit stamps from German Federal Police (Bundespolizei).'
        }
      ]
    },

    // ========================================================================
    // 02 / VISA REQUIREMENTS (EN) — Clean, crisp copy for the card in screenshot
    // ========================================================================
    visa: {
      sectionTitle: 'Reading Your Schengen Visa\n& Entry Conditions',
      sectionIntro:
        'Travelers often confuse the Visa Validity Window (FROM...UNTIL) with the authorized Duration of Stay (DAYS). Click any field on the simulated visa sticker below to see what it means.',
      stickerClickHint: 'Click any field on the sticker to inspect',
      fieldValidFor: 'VALID FOR / TERRITORY',
      fieldType: 'TYPE OF VISA',
      fieldFrom: 'FROM / VALID FROM',
      fieldUntil: 'UNTIL / EXPIRY DATE',
      fieldEntries: 'NUMBER OF ENTRIES',
      fieldDuration: 'DURATION OF STAY',
      criticalRuleLabel: 'EXAMPLE & KEY RULE',
      scenarioBadge: 'ENTRY SIMULATOR • SINGLE VS MULTIPLE ENTRY',
      scenarioHeading: 'Route Simulator: Single Entry (01) vs. Multiple Entry (MULT)',
      casePrefix: 'SCENARIO',
      routePrefix: 'Itinerary:',
      hotspots: [
        {
          id: 'validity',
          problemSolved: 'VALIDITY WINDOW • FROM – UNTIL',
          title: 'Calendar Window for Entry & Exit',
          explanation:
            'Defines the first day you may enter (FROM) and the final day you must leave (UNTIL) the Schengen zone. This is only your travel window—not the total number of days you can stay.',
          warning:
            'Never enter before the FROM date, and ensure your outbound flight leaves Schengen before 23:59 on the UNTIL date.'
        },
        {
          id: 'duration',
          problemSolved: 'AUTHORIZED STAY • DURATION OF STAY',
          title: 'Maximum Days Allowed Inside Schengen',
          explanation:
            'The number in this box (e.g., 15 DAYS) is the maximum total days you may stay inside the Schengen area within your FROM–UNTIL window. Both arrival and departure days count as full days.',
          warning:
            'If your visa is valid 01 Dec – 31 Dec with a 15-day limit, staying from 01 Dec to 20 Dec (20 days) is a 5-day overstay—even though the visa expires on 31 Dec.'
        },
        {
          id: 'entries',
          problemSolved: 'BORDER CROSSINGS • NUMBER OF ENTRIES',
          title: 'Single (01), Double (02), or Multiple (MULT)',
          explanation:
            '"01" allows a single entry into the Schengen zone, "02" allows two entries, and "MULT" permits unlimited entries within your validity window and authorized days of stay.',
          warning:
            'With a "01" (Single Entry) visa, you can travel freely between Germany, France, or Switzerland. However, flying out to London (non-Schengen) uses up your single entry—you cannot re-enter Germany.'
        },
        {
          id: 'type',
          problemSolved: 'TERRITORY & QUOTA • TYPE C VISA',
          title: 'Schengen Short-Stay & 90/180-Day Rule',
          explanation:
            '"SCHENGEN STATEN" is valid across all 29 Schengen countries. When applying at the German Embassy, Germany must be your primary destination (most nights spent).',
          warning:
            'A Type C visa permits stays of up to 90 days in any rolling 180-day period.'
        }
      ],
      entryScenarios: [
        {
          id: 'single_schengen',
          badge: 'PERMITTED',
          isAllowed: true,
          title: 'Single Entry (01) • Fly into Frankfurt, take a train to Paris, and fly home from Munich',
          route: 'BKK ✈ Frankfurt (Germany) 🚆 Paris (France) 🚆 Munich (Germany) ✈ BKK',
          reason:
            'Germany and France are both inside the Schengen zone. Traveling between them does not exit the Schengen area, so a Single Entry (01) visa covers the entire trip.'
        },
        {
          id: 'single_uk_trap',
          badge: 'RE-ENTRY DENIED',
          isAllowed: false,
          title: 'Single Entry (01) • Fly to Germany, visit London (UK), then return to Frankfurt to fly home',
          route: 'BKK ✈ Frankfurt (Entry #1) ✈ London (Exits Schengen) ⛔ Cannot Re-enter Frankfurt',
          reason:
            'The UK is outside the Schengen area. Flying from Germany to London exits the Schengen zone and exhausts your Single Entry (01) visa. You need a Double (02) or Multiple (MULT) Schengen visa for this route.'
        },
        {
          id: 'mult_entry',
          badge: 'PERMITTED',
          isAllowed: true,
          title: 'Multiple Entry (MULT) • Exit Schengen to visit London and re-enter Germany to fly home',
          route: 'BKK ✈ Frankfurt ✈ London (Non-Schengen) ✈ Munich (Schengen Entry #2) ✈ BKK',
          reason:
            'A "MULT" visa lets you exit and re-enter the Schengen area multiple times, provided your trip falls within FROM–UNTIL and total days in Schengen do not exceed DURATION OF STAY.'
        }
      ]
    },

    // ========================================================================
    // 03 / ENTRY REQUIREMENTS (EN)
    // ========================================================================
    entry: {
      sectionTitle: 'Border Control Documents\nat German Airports',
      summary:
        'A valid Schengen visa does not guarantee automatic entry. German Federal Police (Bundespolizei) at Frankfurt (FRA) and Munich (MUC) routinely inspect supporting documents at the immigration booth.',
      authorityLabel: 'BORDER AUTHORITY',
      authority: 'German Federal Police (Bundespolizei)',
      insuranceLabel: 'MANDATORY INSURANCE',
      mandatoryInsurance: 'Minimum €30,000 medical & repatriation coverage across Schengen',
      toolBadge: 'BORDER INSPECTION BRIEFING',
      toolTitle: 'Select a document category to view requirements and common pitfalls',
      stdReqLabel: 'WHAT TO PRESENT AT BORDER CONTROL',
      mistakeLabel: 'COMMON MISTAKE LEADING TO REFUSAL OF ENTRY',
      documents: [
        {
          id: 'accommodation',
          code: '03.1',
          title: 'Proof of Accommodation',
          requirement: 'Confirmed Hotel Bookings for Every Night / Official Invitation',
          commonMistake:
            'Canceling refundable hotels after receiving the visa without booking a valid replacement. German border police verify reservations and can revoke your visa at the border.',
          advice:
            'Carry printed hotel confirmations covering every night of your stay. If you changed hotels, bring the updated confirmed reservations.'
        },
        {
          id: 'return_ticket',
          code: '03.2',
          title: 'Return or Onward Flight Ticket',
          requirement: 'Confirmed E-Ticket Showing Exit from the Schengen Area',
          commonMistake:
            'Showing an unpaid flight reservation hold, or a return ticket dated beyond the authorized DURATION OF STAY on your visa sticker.',
          advice:
            'Print your E-Ticket receipt showing the 13-digit ticket number and confirm your return date stays within your allowed days of stay.'
        },
        {
          id: 'insurance',
          code: '03.3',
          title: 'Schengen Travel Insurance (≥ €30,000)',
          requirement: 'Medical & Repatriation Policy Covered for ≥ €30,000',
          commonMistake:
            'Changing travel dates without updating the policy dates, or failing to carry an English insurance certificate in your carry-on bag.',
          advice:
            'Verify that your English insurance certificate covers the entire duration of your stay across all Schengen member states.'
        },
        {
          id: 'financial',
          code: '03.4',
          title: 'Financial Means & Travel Itinerary',
          requirement: 'Day-by-Day Itinerary, Credit/Travel Cards & Euro Cash',
          commonMistake:
            'Being unable to explain your travel route to the officer or lacking accessible funds to cover your stay.',
          advice:
            'Keep a clear English travel itinerary, credit/travel cards, and Euro cash handy (Cash of €10,000 or more must be declared to German Customs).'
        }
      ]
    },

    // ========================================================================
    // 04 / TRANSIT REQUIREMENTS (EN)
    // ========================================================================
    transit: {
      sectionTitle: 'Airport Transit Rules\nThrough Germany',
      summary:
        'Whether you need a Schengen visa to transit through Germany depends on how many stops you make inside the Schengen zone and whether you stay in the International Transit Area (Airside).',
      keyDistinctionLabel: 'SCHENGEN TRANSIT GOLDEN RULES',
      keyDistinction1:
        '1. Single stop in Germany to a non-Schengen country: Stay Airside — No Schengen visa required.',
      keyDistinction2:
        '2. Two or more stops inside Schengen (e.g., FRA → MUC): Intra-Schengen flight — Schengen Visa (Type C) is MANDATORY.',
      toolBadge: 'TRANSIT ROUTE SIMULATOR',
      toolTitle: 'Select your connecting flight pattern to check visa rules',
      conditionsHeading: 'KEY CONDITIONS FOR THIS ROUTE',
      routes: [
        {
          id: 'route_single_non_schengen',
          label: 'Case 1: 1 Stop in Germany to a Non-Schengen Country',
          routeCode: 'BKK ✈ Frankfurt (FRA) ✈ London (LHR) / New York (JFK)',
          visaRequired: false,
          statusText: 'No Schengen Visa Required (Airside Transit)',
          explanation:
            'Thai passport holders transiting through only ONE German airport onward to a non-Schengen destination do not need a Schengen visa and are exempt from Germany’s Airport Transit Visa (Type A).',
          conditions: [
            'Booked on a single through-ticket with bags checked to the final destination.',
            'Remain inside the International Transit Area (Airside) without passing border control.',
            'Transit zone remains open during your layover (FRA and MUC operate 24/7 transit zones).'
          ]
        },
        {
          id: 'route_double_schengen',
          label: 'Case 2: 2 or More Stops Inside the Schengen Area',
          routeCode: 'BKK ✈ Frankfurt (FRA) ✈ Munich (MUC) ✈ London (LHR)',
          visaRequired: true,
          statusText: 'Schengen Visa (Type C) is MANDATORY',
          explanation:
            'Even when your final destination is outside Schengen, stopping at TWO or more Schengen airports (e.g., Frankfurt then Munich) makes the FRA → MUC leg a domestic Intra-Schengen flight.',
          conditions: [
            'You must clear Schengen Border Control at the first airport (Frankfurt).',
            'Without a valid Schengen Visa (Type C), you will be denied boarding at Bangkok (BKK).',
            'At the second airport (Munich), you pass exit immigration before flying to your non-Schengen destination.'
          ]
        },
        {
          id: 'route_self_transfer',
          label: 'Case 3: Separate Tickets (Self-Transfer) / Re-Checking Bags',
          routeCode: 'BKK ✈ Frankfurt (Collect Bags / Re-Check In) ✈ Onward Flight',
          visaRequired: true,
          statusText: 'Schengen Visa (Type C) is MANDATORY',
          explanation:
            'If you booked separate tickets where luggage is not checked through, or if you must exit to the public terminal (Landside) to re-check in.',
          conditions: [
            'Your first airline treats Germany as your final destination.',
            'You must pass German Border Control to collect bags and access check-in counters.',
            'A valid Schengen Visa (Type C) is required even for a short layover.'
          ]
        }
      ]
    },

    finale: {
      badge: 'Germany Pre-Flight Readiness Summary',
      title: 'Review All 4 Core Modules\nBefore Airport Check-In',
      desc: 'An interactive self-learning guide designed to clarify passport validity, Schengen visa stickers, border control proofs, and transit rules for Thai travelers to Germany.',
      disclaimer:
        'This website is an educational prototype communicating preliminary travel and document requirements to Germany for Thai passport holders. Individual requirements may vary by case. Always verify the latest official rules with the German Embassy in Bangkok or your airline before departure.'
    }
  }
};

export const STEP_SECTIONS_I18N = {
  th: [
    { number: '01', id: 'section-passport', label: 'Passport' },
    { number: '02', id: 'section-visa', label: 'Visa & Stay' },
    { number: '03', id: 'section-entry', label: 'Entry Rules' },
    { number: '04', id: 'section-transit', label: 'Transit Guide' }
  ],
  en: [
    { number: '01', id: 'section-passport', label: 'Passport' },
    { number: '02', id: 'section-visa', label: 'Visa & Stay' },
    { number: '03', id: 'section-entry', label: 'Entry Rules' },
    { number: '04', id: 'section-transit', label: 'Transit Guide' }
  ]
};
