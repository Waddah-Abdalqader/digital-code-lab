import type { ValidationErrorCode } from '../utils/converters';

export type Lang = 'ar' | 'tr' | 'en';

export interface Translations {
  dir: 'rtl' | 'ltr';
  brand: string;
  heroTitle: string;
  heroSubtitle: string;
  cheatSheetBtn: string;
  clearAll: string;
  copy: string;
  copied: string;
  copiedMsg: (label: string) => string;
  clearedToast: string;
  loadedToast: (val: string) => string;
  quickPresets: string;
  randomBtn: string;
  activeSource: string;
  editable: string;
  autoCalc: string;
  emptyPlaceholder: string;

  // Navigation / Tabs
  navBases: string;
  navDecimalCodes: string;
  navLogic: string;
  navText: string;
  navAll: string;

  // Section titles & subtitles
  sections: {
    bases: { title: string; subtitle: string };
    decimalCodes: { title: string; subtitle: string };
    logic: { title: string; subtitle: string };
    text: { title: string; subtitle: string };
  };

  // Converter field metadata
  fields: {
    decimal: { label: string; hint: string; placeholder: string };
    binary: { label: string; hint: string; placeholder: string; groupNibbles: string };
    octal: { label: string; hint: string; placeholder: string };
    hex: { label: string; hint: string; placeholder: string };
    bcd8421: { label: string; hint: string; placeholder: string };
    excess3: { label: string; hint: string; placeholder: string };
    aiken2421: { label: string; hint: string; placeholder: string };
    code8421neg: { label: string; hint: string; placeholder: string };
    twoOfFive: { label: string; hint: string; placeholder: string };
    biquinary: { label: string; hint: string; placeholder: string };
    gray: { label: string; hint: string; placeholder: string };
    onesComp: { label: string; hint: string; placeholder: string; signedLabel: string };
    twosComp: { label: string; hint: string; placeholder: string; signedLabel: string };
  };

  // Parity labels
  parity: {
    title: string;
    subtitle: string;
    onesCount: string;
    evenCount: string;
    oddCount: string;
    evenLabel: string;
    oddLabel: string;
    evenDesc: string;
    oddDesc: string;
    transmittedFrame: string;
    bitWidthLabel: string;
    overflowTitle: (width: number) => string;
    overflowAction: string;
  };

  // LED Visualizer
  led: {
    title: string;
    subtitle: string;
    totalSum: string;
    clickHint: string;
    shiftLeft: string;
    shiftRight: string;
    invert: string;
    zero: string;
    overflowWarn: (width: number, max: string) => string;
    expandTo16: string;
    msb: string;
    lsb: string;
    bitOn: string;
    bitOff: string;
    asciiPreview: string;
    nonPrintable: string;
    outOfAscii: string;
  };

  // Text Encoder Panel
  textEncoder: {
    asciiBoxTitle: string;
    asciiBoxEmpty: string;
    asciiPrintable: string;
    asciiControl: string;
    asciiOutOfRange: string;
    inputLabel: string;
    inputPlaceholder: string;
    sampleText: string;
    binaryOut: string;
    hexOut: string;
    decimalOut: string;
    base64Out: string;
    base64InputLabel: string;
    base64Placeholder: string;
    decodeBtn: string;
    base64Error: string;
    sendByteBtn: string;
    byteCount: (n: number) => string;
    charPreview: string;
  };

  // Step-by-Step Visualizer
  steps: {
    title: string;
    subtitle: string;
    expand: string;
    collapse: string;
    emptyState: string;
    tabDivision: string;
    tabWeights: string;
    tabDecimalCodes: string;
    tabGray: string;
    tabComplements: string;
    divBaseBinary: string;
    divBaseOctal: string;
    divBaseHex: string;
    colDividend: string;
    colDivisor: string;
    colQuotient: string;
    colRemainder: string;
    readUpNote: string;
    resultLabel: string;
    colBit: string;
    colPower: string;
    colWeight: string;
    colContribution: string;
    sumTotal: string;
    colDigit: string;
    colCode8421: string;
    colExcess3: string;
    colAiken: string;
    col8421Neg: string;
    col2of5: string;
    colBiquinary: string;
    digitFormulaNote: string;
    grayFormulaTitle: string;
    grayRule1: string;
    grayRule2: string;
    compOriginal: string;
    compStep1: string;
    compStep2: string;
    compStep2Note: string;
    parityStepTitle: string;
    parityStepDesc: (ones: number, evenStatus: boolean) => string;
  };

  // Cheat Sheet Modal
  cheatSheet: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    range0to9: string;
    range0to15: string;
    loadHint: string;
    noResults: string;
    close: string;
    cols: {
      dec: string;
      bin: string;
      oct: string;
      hex: string;
      gray: string;
      bcd8421: string;
      excess3: string;
      aiken2421: string;
      code8421neg: string;
      twoOfFive: string;
      biquinary: string;
      ascii: string;
    };
  };

  // Validation error messages
  errors: Record<ValidationErrorCode, (detail?: string) => string>;

  // Footer
  footerNote: string;
}

export const TRANSLATIONS: Record<Lang, Translations> = {
  ar: {
    dir: 'rtl',
    brand: 'مختبر التشفير الرقمي',
    heroTitle: 'مختبر التحويل الرقمي وأنظمة التشفير الشامل',
    heroSubtitle:
      'تحويل فوري ودقيق بين أنظمة العد الأساسية، الأكواد العشرية الموزونة وغير الموزونة، كود جراي، المتممات، بتات التكافؤ، وتشفير النصوص ASCII و Base64 مع تمثيل بصري حي للبتات وشرح تفصيلي للخطوات.',
    cheatSheetBtn: 'الجدول المرجعي',
    clearAll: 'مسح الكل',
    copy: 'نسخ',
    copied: 'تم النسخ',
    copiedMsg: (label) => `تم نسخ قيمة ${label}`,
    clearedToast: 'تم مسح جميع الحقول',
    loadedToast: (val) => `تم تحميل القيمة ${val}`,
    quickPresets: 'أمثلة سريعة',
    randomBtn: 'رقم عشوائي',
    activeSource: 'مصدر الإدخال',
    editable: 'قابل للتعديل',
    autoCalc: 'حساب تلقائي',
    emptyPlaceholder: 'أدخل قيمة...',

    navBases: 'أنظمة العد',
    navDecimalCodes: 'أكواد BCD والأوزان',
    navLogic: 'جراي والمتممات',
    navText: 'ASCII والنصوص',
    navAll: 'عرض الكل',

    sections: {
      bases: {
        title: 'أنظمة العد الأساسية',
        subtitle: 'تحويل ثنائي الاتجاه بين الأنظمة العشري والثنائي والثماني والست عشري',
      },
      decimalCodes: {
        title: 'الأرقام العشرية المشفّرة ثنائياً (BCD والأوزان)',
        subtitle: 'تُشفّر كل خانة عشرية مستقلة (0–9) مع إمكانية الإدخال والتحقق من صحة كل مجموعة',
      },
      logic: {
        title: 'التمثيل المنطقي وكشف الأخطاء',
        subtitle: 'كود جراي المنعكس، المتمم الأول والثاني، وبت التكافؤ الزوجي والفردي',
      },
      text: {
        title: 'تشفير النصوص والبايتات (ASCII / UTF-8)',
        subtitle: 'معاينة رمز ASCII للقيمة الحالية وتحويل أي نص إلى Binary و Hex و Decimal و Base64',
      },
    },

    fields: {
      decimal: {
        label: 'النظام العشري',
        hint: 'الأساس 10 · أرقام 0–9',
        placeholder: 'مثال: 42',
      },
      binary: {
        label: 'النظام الثنائي',
        hint: 'الأساس 2 · بتات 0 و 1',
        placeholder: 'مثال: 101010',
        groupNibbles: 'تقسيم 4 بت (Nibbles)',
      },
      octal: {
        label: 'النظام الثماني',
        hint: 'الأساس 8 · أرقام 0–7',
        placeholder: 'مثال: 52',
      },
      hex: {
        label: 'النظام الست عشري',
        hint: 'الأساس 16 · 0–9 و A–F',
        placeholder: 'مثال: 2A',
      },
      bcd8421: {
        label: 'كود BCD القياسي (8421)',
        hint: '4 بت لكل خانة · النطاق 0000–1001',
        placeholder: 'مثال: 0100 0010',
      },
      excess3: {
        label: 'كود الزيادة بـ 3 (Excess-3)',
        hint: 'غير موزون · (الخانة + 3) بـ 4 بت',
        placeholder: 'مثال: 0111 0101',
      },
      aiken2421: {
        label: 'كود أيكن (Aiken 2421)',
        hint: 'موزون ذاتي التكملة · 2, 4, 2, 1',
        placeholder: 'مثال: 0100 0010',
      },
      code8421neg: {
        label: 'كود 84-2-1',
        hint: 'موزون بأوزان 8, 4, -2, -1',
        placeholder: 'مثال: 0100 0110',
      },
      twoOfFive: {
        label: 'كود 2 من 5 (7-4-2-1-0)',
        hint: '5 بت لكل خانة · وحدان وثلاثة أصفار',
        placeholder: 'مثال: 01001 00101',
      },
      biquinary: {
        label: 'كود بيكيناري (50-43210)',
        hint: '7 بت لكل خانة · جزء ثنائي + جزء خماسي',
        placeholder: 'مثال: 0110000 0100100',
      },
      gray: {
        label: 'كود جراي (Gray Code)',
        hint: 'بت واحد فقط يتغير بين القيم المتتالية',
        placeholder: 'مثال: 111111',
      },
      onesComp: {
        label: 'المتمم الأول (1\'s Complement)',
        hint: 'عكس جميع البتات ضمن العرض المحدد',
        placeholder: 'أدخل سلسلة ثنائية',
        signedLabel: 'القيمة المؤشّرة (1\'s)',
      },
      twosComp: {
        label: 'المتمم الثاني (2\'s Complement)',
        hint: 'المتمم الأول + 1 (معيار الأعداد السالبة)',
        placeholder: 'أدخل سلسلة ثنائية',
        signedLabel: 'القيمة المؤشّرة (2\'s)',
      },
    },

    parity: {
      title: 'بت التكافؤ (Parity Bits)',
      subtitle: 'يُحسب تلقائياً من عدد البتات المساوية للرقم 1 لاكتشاف أخطاء الإرسال المفردة',
      onesCount: 'عدد الواحدات (1s)',
      evenCount: 'زوجي',
      oddCount: 'فردي',
      evenLabel: 'التكافؤ الزوجي (Even)',
      oddLabel: 'التكافؤ الفردي (Odd)',
      evenDesc: 'يضمن أن يكون مجموع الواحدات في الإطار زوجياً',
      oddDesc: 'يضمن أن يكون مجموع الواحدات في الإطار فردياً',
      transmittedFrame: 'الإطار المرسل (البيانات + بت التكافؤ)',
      bitWidthLabel: 'عرض البتات',
      overflowTitle: (w) => `القيمة تتجاوز سعة ${w}-bit`,
      overflowAction: 'التبديل إلى 16-bit',
    },

    led: {
      title: 'مصابيح LED التفاعلية للبتات',
      subtitle: 'انقر على أي مصباح لتبديل حالته بين 0 و 1 وتحديث جميع الأنظمة فوراً',
      totalSum: 'المجموع العشري',
      clickHint: 'تبديل فوري',
      shiftLeft: 'إزاحة لليسار',
      shiftRight: 'إزاحة لليمين',
      invert: 'عكس البتات',
      zero: 'تصفير',
      overflowWarn: (w, max) => `الرقم الحالي أكبر من الحد الأقصى لـ ${w}-bit (${max}). تُعرض هنا البتات الأقل دلالة أو بدّل إلى 16-bit.`,
      expandTo16: 'عرض 16-bit',
      msb: 'MSB',
      lsb: 'LSB',
      bitOn: 'مضيء (1)',
      bitOff: 'مطفأ (0)',
      asciiPreview: 'رمز ASCII',
      nonPrintable: 'حرف تحكم',
      outOfAscii: 'خارج نطاق ASCII (0–127)',
    },

    textEncoder: {
      asciiBoxTitle: 'مقابل ASCII للرقم الحالي',
      asciiBoxEmpty: 'أدخل رقماً بين 0 و 127 لمعاينة رمز ASCII المقابل له.',
      asciiPrintable: 'قابل للطباعة',
      asciiControl: 'رمز تحكم قياسي',
      asciiOutOfRange: 'القيمة الحالية خارج النطاق القياسي لـ ASCII (0–127).',
      inputLabel: 'أدخل حرفاً أو نصاً للتحويل',
      inputPlaceholder: 'مثال: Hello أو مرحباً أو A',
      sampleText: 'نص تجريبي',
      binaryOut: 'الناتج الثنائي (بايتات 8-bit)',
      hexOut: 'الناتج الست عشري (Hex)',
      decimalOut: 'القيم العشرية للبايتات',
      base64Out: 'ترميز Base64',
      base64InputLabel: 'أو فك ترميز Base64 إلى نص',
      base64Placeholder: 'مثال: SGVsbG8=',
      decodeBtn: 'فك الترميز',
      base64Error: 'نص Base64 غير صالح.',
      sendByteBtn: 'إرسال للمختبر',
      byteCount: (n) => `${n} بايت (UTF-8)`,
      charPreview: 'تحليل البايتات',
    },

    steps: {
      title: 'اشرح لي كيف تم التحويل',
      subtitle: 'خطوات رياضية وجداول تفاعلية للرقم المُدخل حالياً',
      expand: 'إظهار الشرح',
      collapse: 'إخفاء الشرح',
      emptyState: 'أدخل أي رقم أو اختر مثالاً سريعاً لعرض خطوات التحويل التفصيلية.',
      tabDivision: 'القسمة المتكررة',
      tabWeights: 'الأوزان الموضعية',
      tabDecimalCodes: 'تفكيك الأكواد العشرية',
      tabGray: 'معادلة XOR لكود جراي',
      tabComplements: 'المتممات والتكافؤ',
      divBaseBinary: 'إلى الثنائي (÷2)',
      divBaseOctal: 'إلى الثماني (÷8)',
      divBaseHex: 'إلى الست عشري (÷16)',
      colDividend: 'المقسوم',
      colDivisor: 'المقسوم عليه',
      colQuotient: 'الناتج',
      colRemainder: 'الباقي',
      readUpNote: 'يُقرأ الناتج من الأسفل إلى الأعلى (من آخر باقي MSB إلى أول باقي LSB).',
      resultLabel: 'النتيجة النهائية',
      colBit: 'البت',
      colPower: 'الأُس',
      colWeight: 'الوزن (2ⁿ)',
      colContribution: 'المساهمة',
      sumTotal: 'المجموع العشري',
      colDigit: 'الخانة',
      colCode8421: 'BCD 8421',
      colExcess3: 'Excess-3 (+3)',
      colAiken: 'Aiken 2421',
      col8421Neg: '84-2-1',
      col2of5: '2-of-5 (74210)',
      colBiquinary: 'Biquinary',
      digitFormulaNote: 'يتم تشفير كل خانة عشرية مستقلة ثم وضع مسافة فاصلة بين المجموعات.',
      grayFormulaTitle: 'تحويل Binary إلى Gray عبر عملية XOR (⊕)',
      grayRule1: 'البت الأكثر أهمية (MSB) يُنسخ كما هو: G₀ = B₀',
      grayRule2: 'كل بت تالٍ يساوي XOR بين البت الثنائي السابق والبت الحالي: Gᵢ = Bᵢ₋₁ ⊕ Bᵢ',
      compOriginal: 'التمثيل الثنائي الأصلي',
      compStep1: 'الخطوة 1: المتمم الأول (قلب كل بت: 0↔1)',
      compStep2: 'الخطوة 2: المتمم الثاني (إضافة 1 إلى المتمم الأول)',
      compStep2Note: 'يُحتفظ بالبتات ضمن العرض المحدد وتُهمل خانة الفائض (Carry Out).',
      parityStepTitle: 'حساب بتات التكافؤ الزوجي والفردي',
      parityStepDesc: (ones, evenStatus) =>
        `عدد الواحدات في الرقم الثنائي هو ${ones} (${evenStatus ? 'زوجي' : 'فردي'}). لذلك بت التكافؤ الزوجي = ${evenStatus ? '0' : '1'}، وبت التكافؤ الفردي = ${evenStatus ? '1' : '0'}.`,
    },

    cheatSheet: {
      title: 'الجدول المرجعي الشامل لأنظمة التشفير',
      subtitle: 'مقارنة كاملة بين الأرقام الأساسية وجميع الأكواد المطلوبة · انقر على أي صف لتحميله في المختبر',
      searchPlaceholder: 'ابحث برقم، رمز ثنائي، سداسي عشر أو ASCII...',
      range0to9: 'الأرقام 0–9',
      range0to15: 'الأرقام 0–15',
      loadHint: 'انقر لتحميل الرقم',
      noResults: 'لا توجد نتائج مطابقة للبحث.',
      close: 'إغلاق',
      cols: {
        dec: 'عشري',
        bin: 'ثنائي',
        oct: 'ثماني',
        hex: 'ست عشري',
        gray: 'Gray',
        bcd8421: 'BCD 8421',
        excess3: 'Excess-3',
        aiken2421: 'Aiken 2421',
        code8421neg: '84-2-1',
        twoOfFive: '2-of-5',
        biquinary: 'Biquinary',
        ascii: 'ASCII',
      },
    },

    errors: {
      INVALID_DECIMAL: (d) => `الرمز "${d}" غير مسموح به في النظام العشري (استخدم الأرقام 0–9 فقط).`,
      INVALID_BINARY: (d) => `الرمز "${d}" غير مسموح به في النظام الثنائي (استخدم 0 و 1 فقط).`,
      INVALID_OCTAL: (d) => `الرقم "${d}" غير صالح في النظام الثماني (المسموح من 0 إلى 7 فقط).`,
      INVALID_HEX: (d) => `الرمز "${d}" غير صالح في النظام الست عشري (المسموح 0–9 و A–F فقط).`,
      INVALID_BCD_GROUP: (d) => `المجموعة "${d}" غير صالحة في BCD 8421 (المدى المسموح 0000 إلى 1001).`,
      INVALID_EXCESS3_GROUP: (d) => `المجموعة "${d}" غير صالحة في Excess-3 (المدى المسموح 0011 إلى 1100).`,
      INVALID_AIKEN_GROUP: (d) => `المجموعة "${d}" غير موجودة في جدول كود أيكن 2421 القياسي.`,
      INVALID_8421NEG_GROUP: (d) => `المجموعة "${d}" غير صالحة في جدول كود 84-2-1.`,
      INVALID_2OF5_CHARS: (d) => `الرمز "${d}" غير مسموح به في كود 2 من 5 (استخدم 0 و 1 فقط).`,
      INVALID_2OF5_LEN: (d) => `المجموعة "${d}" يجب أن تتكون من 5 بتات بالضبط.`,
      INVALID_2OF5_WEIGHT: (d) => `كود 2 من 5 يتطلب رقمين 1 وثلاثة أصفار بالضبط. تم رصد: ${d}.`,
      INVALID_2OF5_TABLE: (d) => `المجموعة "${d}" غير معرفة في جدول 2 من 5 الموزون (7-4-2-1-0).`,
      INVALID_BIQUINARY_LEN: (d) => `المجموعة "${d}" في كود بيكيناري يجب أن تتكون من 7 بتات.`,
      INVALID_BIQUINARY_PATTERN: (d) => `المجموعة "${d}" غير صالحة في كود بيكيناري (يجب وجود واحد في الخانتين الأولى وواحد في الخمس الأخيرة).`,
      INVALID_GRAY: (d) => `الرمز "${d}" غير مسموح به في كود جراي (استخدم 0 و 1 فقط).`,
      INVALID_COMPLEMENT_CHARS: (d) => `الرمز "${d}" غير مسموح به في المتممات (استخدم 0 و 1 فقط).`,
      INVALID_COMPLEMENT_LEN: (w) => `الطول يتجاوز العرض المحدد (${w} بت). قلّص الرقم أو اختر 16-bit.`,
      NUMBER_TOO_LARGE: () => 'القيمة أكبر من الحد الأقصى المدعوم للحساب الفوري (128 بت).',
    },

    footerNote: 'مختبر التحويل الرقمي وأنظمة التشفير الشامل · جميع التحويلات تتم محلياً داخل المتصفح بدقة تامة.',
  },

  tr: {
    dir: 'ltr',
    brand: 'Dijital Kod Lab',
    heroTitle: 'Kapsamlı Sayı Sistemleri ve Kod Dönüştürücü Laboratuvarı',
    heroSubtitle:
      'Temel sayı tabanları, ağırlıklı/ağırlıksız ondalık kodlar, Gray kodu, tümleyenler, eşlik bitleri ve ASCII / Base64 metin kodlama arasında etkileşimli LED bit görselleştirici ve adım adım çözümlerle anında dönüşüm.',
    cheatSheetBtn: 'Referans Tablosu',
    clearAll: 'Tümünü Temizle',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    copiedMsg: (label) => `${label} değeri kopyalandı`,
    clearedToast: 'Tüm alanlar temizlendi',
    loadedToast: (val) => `${val} değeri yüklendi`,
    quickPresets: 'Hızlı Örnekler',
    randomBtn: 'Rastgele',
    activeSource: 'Giriş Kaynağı',
    editable: 'Düzenlenebilir',
    autoCalc: 'Otomatik',
    emptyPlaceholder: 'Değer girin...',

    navBases: 'Sayı Tabanları',
    navDecimalCodes: 'BCD & Ağırlıklı',
    navLogic: 'Gray & Tümleyen',
    navText: 'ASCII & Metin',
    navAll: 'Tümü',

    sections: {
      bases: {
        title: 'Temel Sayı Sistemleri',
        subtitle: 'Onluk, İkilik, Sekizlik ve Onaltılık sistemler arasında çift yönlü dönüşüm',
      },
      decimalCodes: {
        title: 'İkili Kodlu Ondalık (BCD) ve Ağırlıklı Kodlar',
        subtitle: 'Her ondalık basamak (0–9) ayrı ayrı kodlanır ve grup bazlı doğrulanır',
      },
      logic: {
        title: 'Mantıksal Gösterim ve Hata Algılama Kodları',
        subtitle: 'Gray kodu, 1’e ve 2’ye tümleyen, Çift ve Tek Eşlik Biti',
      },
      text: {
        title: 'Metin ve Bayt Kodlama (ASCII / UTF-8)',
        subtitle: 'ASCII karakter önizlemesi ve metinlerin İkilik, Onaltılık, Onluk ve Base64 dönüşümü',
      },
    },

    fields: {
      decimal: {
        label: 'Onluk Sistem (Decimal)',
        hint: 'Taban 10 · 0–9 rakamları',
        placeholder: 'Örn: 42',
      },
      binary: {
        label: 'İkilik Sistem (Binary)',
        hint: 'Taban 2 · 0 ve 1 bitleri',
        placeholder: 'Örn: 101010',
        groupNibbles: '4-bit grupla (Nibble)',
      },
      octal: {
        label: 'Sekizlik Sistem (Octal)',
        hint: 'Taban 8 · 0–7 rakamları',
        placeholder: 'Örn: 52',
      },
      hex: {
        label: 'Onaltılık Sistem (Hexadecimal)',
        hint: 'Taban 16 · 0–9 ve A–F',
        placeholder: 'Örn: 2A',
      },
      bcd8421: {
        label: 'Standart BCD (8421)',
        hint: 'Basamak başına 4 bit · 0000–1001',
        placeholder: 'Örn: 0100 0010',
      },
      excess3: {
        label: 'Artık-3 Kodu (Excess-3)',
        hint: 'Ağırlıksız · (Basamak + 3) 4 bit',
        placeholder: 'Örn: 0111 0101',
      },
      aiken2421: {
        label: 'Aiken Kodu (2421)',
        hint: 'Öz-tümleyenli ağırlıklı kod · 2, 4, 2, 1',
        placeholder: 'Örn: 0100 0010',
      },
      code8421neg: {
        label: '84-2-1 Kodu',
        hint: 'Ağırlıklar: 8, 4, -2, -1',
        placeholder: 'Örn: 0100 0110',
      },
      twoOfFive: {
        label: '5’ten 2 Kodu (7-4-2-1-0)',
        hint: '5 bit · Tam iki adet 1 ve üç adet 0',
        placeholder: 'Örn: 01001 00101',
      },
      biquinary: {
        label: 'Biquinary Kodu (50-43210)',
        hint: '7 bit · İkili (50) + Beşli (43210)',
        placeholder: 'Örn: 0110000 0100100',
      },
      gray: {
        label: 'Gray Kodu (Yansımalı İkilik)',
        hint: 'Ardışık sayılar arasında yalnız 1 bit değişir',
        placeholder: 'Örn: 111111',
      },
      onesComp: {
        label: '1’e Tümleyen (1\'s Complement)',
        hint: 'Seçili bit genişliğinde tüm bitlerin tersi',
        placeholder: 'İkilik dizi girin',
        signedLabel: 'İşaretli Değer (1’e)',
      },
      twosComp: {
        label: '2’ye Tümleyen (2\'s Complement)',
        hint: '1’e tümleyen + 1 (negatif sayı standardı)',
        placeholder: 'İkilik dizi girin',
        signedLabel: 'İşaretli Değer (2’ye)',
      },
    },

    parity: {
      title: 'Eşlik Biti (Parity Bit)',
      subtitle: 'Tek bitlik iletim hatalarını saptamak için 1’lerin sayısına göre otomatik hesaplanır',
      onesCount: '1 Bit Sayısı',
      evenCount: 'Çift',
      oddCount: 'Tek',
      evenLabel: 'Çift Eşlik Biti (Even Parity)',
      oddLabel: 'Tek Eşlik Biti (Odd Parity)',
      evenDesc: 'Toplam 1 sayısını çift yapar',
      oddDesc: 'Toplam 1 sayısını tek yapar',
      transmittedFrame: 'İletilen Çerçeve (Veri + Eşlik Biti)',
      bitWidthLabel: 'Bit Genişliği',
      overflowTitle: (w) => `Değer ${w}-bit sınırını aşıyor`,
      overflowAction: '16-bit’e geç',
    },

    led: {
      title: 'Etkileşimli LED Bit Görselleştirici',
      subtitle: '0 ve 1 arasında geçiş yapmak için herhangi bir LED lambasına tıklayın',
      totalSum: 'Onluk Toplam',
      clickHint: 'Anında güncelleme',
      shiftLeft: 'Sola Kaydır',
      shiftRight: 'Sağa Kaydır',
      invert: 'Tersle',
      zero: 'Sıfırla',
      overflowWarn: (w, max) => `Mevcut sayı ${w}-bit maksimumunu (${max}) aşıyor. Alt bitler gösteriliyor veya 16-bit seçin.`,
      expandTo16: '16-bit yap',
      msb: 'MSB',
      lsb: 'LSB',
      bitOn: 'Açık (1)',
      bitOff: 'Kapalı (0)',
      asciiPreview: 'ASCII',
      nonPrintable: 'Kontrol',
      outOfAscii: 'ASCII dışı (0–127)',
    },

    textEncoder: {
      asciiBoxTitle: 'Mevcut Sayının ASCII Karşılığı',
      asciiBoxEmpty: 'ASCII karşılığını görmek için 0–127 arası bir değer girin.',
      asciiPrintable: 'Yazdırılabilir karakter',
      asciiControl: 'Standart kontrol karakteri',
      asciiOutOfRange: 'Mevcut değer standart ASCII aralığının (0–127) dışında.',
      inputLabel: 'Dönüştürülecek harf veya metni girin',
      inputPlaceholder: 'Örn: Merhaba veya A',
      sampleText: 'Örnek Metin',
      binaryOut: 'İkilik Çıktı (8-bit baytlar)',
      hexOut: 'Onaltılık Çıktı (Hex)',
      decimalOut: 'Onluk Bayt Değerleri',
      base64Out: 'Base64 Kodlama',
      base64InputLabel: 'Veya Base64 metnini çöz',
      base64Placeholder: 'Örn: SGVsbG8=',
      decodeBtn: 'Çözümle',
      base64Error: 'Geçersiz Base64 dizisi.',
      sendByteBtn: 'Lab’a gönder',
      byteCount: (n) => `${n} bayt (UTF-8)`,
      charPreview: 'Bayt Dökümü',
    },

    steps: {
      title: 'Dönüşüm Adımlarını Göster',
      subtitle: 'Girilen sayı için ayrıntılı matematiksel çözümler ve tablolar',
      expand: 'Adımları Göster',
      collapse: 'Gizle',
      emptyState: 'Ayrıntılı çözüm adımlarını görmek için bir sayı girin veya hızlı örnek seçin.',
      tabDivision: 'Sürekli Bölme',
      tabWeights: 'Basamak Ağırlıkları',
      tabDecimalCodes: 'Ondalık Kod Tablosu',
      tabGray: 'Gray XOR Denklemi',
      tabComplements: 'Tümleyen ve Eşlik',
      divBaseBinary: 'İkilik (÷2)',
      divBaseOctal: 'Sekizlik (÷8)',
      divBaseHex: 'Onaltılık (÷16)',
      colDividend: 'Bölünen',
      colDivisor: 'Bölen',
      colQuotient: 'Bölüm',
      colRemainder: 'Kalan',
      readUpNote: 'Sonuç aşağıdan yukarıya (son kalandan ilk kalana) doğru okunur.',
      resultLabel: 'Sonuç',
      colBit: 'Bit',
      colPower: 'Üs',
      colWeight: 'Ağırlık (2ⁿ)',
      colContribution: 'Katkı',
      sumTotal: 'Onluk Toplam',
      colDigit: 'Basamak',
      colCode8421: 'BCD 8421',
      colExcess3: 'Artık-3',
      colAiken: 'Aiken 2421',
      col8421Neg: '84-2-1',
      col2of5: '5’ten 2',
      colBiquinary: 'Biquinary',
      digitFormulaNote: 'Her ondalık basamak bağımsız olarak kodlanır ve boşlukla ayrılır.',
      grayFormulaTitle: 'XOR (⊕) ile İkilikten Gray Koduna Dönüşüm',
      grayRule1: 'En anlamlı bit (MSB) doğrudan kopyalanır: G₀ = B₀',
      grayRule2: 'Sonraki her bit: Gᵢ = Bᵢ₋₁ ⊕ Bᵢ',
      compOriginal: 'Orijinal ikilik gösterim',
      compStep1: 'Adım 1: 1’e Tümleyen (tüm bitleri tersle: 0↔1)',
      compStep2: 'Adım 2: 2’ye Tümleyen (1’e tümleyene 1 ekle)',
      compStep2Note: 'Seçili bit genişliği dışındaki elde biti (Carry) atılır.',
      parityStepTitle: 'Çift ve Tek Eşlik Biti Hesaplaması',
      parityStepDesc: (ones, evenStatus) =>
        `İkilik sayıdaki 1’lerin sayısı ${ones} (${evenStatus ? 'çift' : 'tek'}). Bu nedenle Çift Eşlik Biti = ${evenStatus ? '0' : '1'}, Tek Eşlik Biti = ${evenStatus ? '1' : '0'}.`,
    },

    cheatSheet: {
      title: 'Kapsamlı Kod Karşılaştırma Tablosu',
      subtitle: 'Tüm sistemlerin karşılaştırmalı referans tablosu · Yüklemek için herhangi bir satıra tıklayın',
      searchPlaceholder: 'Sayı, ikilik desen, hex veya ASCII ara...',
      range0to9: '0–9 Arası',
      range0to15: '0–15 Arası',
      loadHint: 'Yüklemek için tıkla',
      noResults: 'Aramanızla eşleşen sonuç bulunamadı.',
      close: 'Kapat',
      cols: {
        dec: 'Onluk',
        bin: 'İkilik',
        oct: 'Sekizlik',
        hex: 'Onaltılık',
        gray: 'Gray',
        bcd8421: 'BCD 8421',
        excess3: 'Artık-3',
        aiken2421: 'Aiken 2421',
        code8421neg: '84-2-1',
        twoOfFive: '5’ten 2',
        biquinary: 'Biquinary',
        ascii: 'ASCII',
      },
    },

    errors: {
      INVALID_DECIMAL: (d) => `"${d}" karakteri Onluk sistemde geçersiz (sadece 0–9).`,
      INVALID_BINARY: (d) => `"${d}" karakteri İkilik sistemde geçersiz (sadece 0 ve 1).`,
      INVALID_OCTAL: (d) => `"${d}" rakamı Sekizlik sistemde geçersiz (sadece 0–7).`,
      INVALID_HEX: (d) => `"${d}" karakteri Onaltılık sistemde geçersiz (sadece 0–9 ve A–F).`,
      INVALID_BCD_GROUP: (d) => `"${d}" grubu BCD 8421 için geçersiz (0000–1001 olmalı).`,
      INVALID_EXCESS3_GROUP: (d) => `"${d}" grubu Artık-3 (Excess-3) için geçersiz (0011–1100 olmalı).`,
      INVALID_AIKEN_GROUP: (d) => `"${d}" grubu standart Aiken 2421 tablosunda yok.`,
      INVALID_8421NEG_GROUP: (d) => `"${d}" grubu 84-2-1 kod tablosunda geçersiz.`,
      INVALID_2OF5_CHARS: (d) => `"${d}" karakteri 5’ten 2 kodunda geçersiz (sadece 0 ve 1).`,
      INVALID_2OF5_LEN: (d) => `"${d}" grubu tam olarak 5 bit uzunluğunda olmalıdır.`,
      INVALID_2OF5_WEIGHT: (d) => `5’ten 2 kodu tam iki adet 1 ve üç adet 0 içermelidir. Girilen: ${d}.`,
      INVALID_2OF5_TABLE: (d) => `"${d}" grubu 7-4-2-1-0 ağırlıklı 5’ten 2 tablosunda geçersiz.`,
      INVALID_BIQUINARY_LEN: (d) => `"${d}" Biquinary grubu tam 7 bit olmalıdır.`,
      INVALID_BIQUINARY_PATTERN: (d) => `"${d}" geçersiz Biquinary deseni (ilk 2 bitte bir 1, son 5 bitte bir 1 olmalı).`,
      INVALID_GRAY: (d) => `"${d}" karakteri Gray kodunda geçersiz (sadece 0 ve 1).`,
      INVALID_COMPLEMENT_CHARS: (d) => `"${d}" karakteri tümleyen girişinde geçersiz (sadece 0 ve 1).`,
      INVALID_COMPLEMENT_LEN: (w) => `Uzunluk seçili genişliği (${w} bit) aşıyor.`,
      NUMBER_TOO_LARGE: () => 'Değer desteklenen maksimum sınırı (128 bit) aşıyor.',
    },

    footerNote: 'Kapsamlı Sayı Sistemleri ve Kod Dönüştürücü · Tüm işlemler tarayıcınızda yerel olarak yapılır.',
  },

  en: {
    dir: 'ltr',
    brand: 'Digital Code Lab',
    heroTitle: 'Comprehensive Digital Number System & Code Converter Lab',
    heroSubtitle:
      'Instant bidirectional conversion across positional bases, weighted and non-weighted decimal codes, Gray code, complements, parity bits, and ASCII / Base64 text encoding with interactive LED bits and step-by-step math explanations.',
    cheatSheetBtn: 'Cheat Sheet',
    clearAll: 'Clear All',
    copy: 'Copy',
    copied: 'Copied',
    copiedMsg: (label) => `Copied ${label}`,
    clearedToast: 'All fields cleared',
    loadedToast: (val) => `Loaded value ${val}`,
    quickPresets: 'Quick Presets',
    randomBtn: 'Random',
    activeSource: 'Input Source',
    editable: 'Editable',
    autoCalc: 'Auto',
    emptyPlaceholder: 'Enter value...',

    navBases: 'Number Bases',
    navDecimalCodes: 'BCD & Weighted',
    navLogic: 'Gray & Parity',
    navText: 'ASCII & Text',
    navAll: 'All View',

    sections: {
      bases: {
        title: 'Core Number Bases',
        subtitle: 'Bidirectional conversion between Decimal, Binary, Octal, and Hexadecimal',
      },
      decimalCodes: {
        title: 'BCD & Weighted / Non-Weighted Decimal Codes',
        subtitle: 'Each decimal digit (0–9) is encoded independently with strict group validation',
      },
      logic: {
        title: 'Binary Logic & Error-Detection Codes',
        subtitle: 'Reflected Gray code, 1’s and 2’s complement, and Even / Odd parity bits',
      },
      text: {
        title: 'Text & Byte Encoding (ASCII / UTF-8)',
        subtitle: 'Live ASCII preview for the active number plus full UTF-8 text and Base64 conversion',
      },
    },

    fields: {
      decimal: {
        label: 'Decimal',
        hint: 'Base 10 · Digits 0–9',
        placeholder: 'e.g. 42',
      },
      binary: {
        label: 'Binary',
        hint: 'Base 2 · Bits 0 & 1',
        placeholder: 'e.g. 101010',
        groupNibbles: 'Group 4-bit Nibbles',
      },
      octal: {
        label: 'Octal',
        hint: 'Base 8 · Digits 0–7',
        placeholder: 'e.g. 52',
      },
      hex: {
        label: 'Hexadecimal',
        hint: 'Base 16 · 0–9 & A–F',
        placeholder: 'e.g. 2A',
      },
      bcd8421: {
        label: 'Standard BCD (8421)',
        hint: '4 bits per digit · Range 0000–1001',
        placeholder: 'e.g. 0100 0010',
      },
      excess3: {
        label: 'Excess-3 (+3 Code)',
        hint: 'Non-weighted · (digit + 3) in 4 bits',
        placeholder: 'e.g. 0111 0101',
      },
      aiken2421: {
        label: 'Aiken Code (2421)',
        hint: 'Self-complementing · weights 2, 4, 2, 1',
        placeholder: 'e.g. 0100 0010',
      },
      code8421neg: {
        label: '84-2-1 Code',
        hint: 'Weighted code · 8, 4, -2, -1',
        placeholder: 'e.g. 0100 0110',
      },
      twoOfFive: {
        label: '2-out-of-5 (7-4-2-1-0)',
        hint: '5 bits per digit · exactly two 1s, three 0s',
        placeholder: 'e.g. 01001 00101',
      },
      biquinary: {
        label: 'Biquinary (50-43210)',
        hint: '7 bits per digit · bi (50) + quinary (43210)',
        placeholder: 'e.g. 0110000 0100100',
      },
      gray: {
        label: 'Gray Code (Reflected Binary)',
        hint: 'Only 1 bit changes between consecutive values',
        placeholder: 'e.g. 111111',
      },
      onesComp: {
        label: "1's Complement",
        hint: 'Bitwise inversion within selected width',
        placeholder: 'Enter binary bits',
        signedLabel: "Signed value (1's)",
      },
      twosComp: {
        label: "2's Complement",
        hint: "1's complement + 1 (signed integer standard)",
        placeholder: 'Enter binary bits',
        signedLabel: "Signed value (2's)",
      },
    },

    parity: {
      title: 'Parity Bits (Error Detection)',
      subtitle: 'Computed automatically from the binary Hamming weight (number of 1 bits)',
      onesCount: '1-Bit Count',
      evenCount: 'Even',
      oddCount: 'Odd',
      evenLabel: 'Even Parity Bit',
      oddLabel: 'Odd Parity Bit',
      evenDesc: 'Keeps total number of 1s in the frame even',
      oddDesc: 'Keeps total number of 1s in the frame odd',
      transmittedFrame: 'Transmitted Frame (Data + Parity Bit)',
      bitWidthLabel: 'Bit Width',
      overflowTitle: (w) => `Value exceeds ${w}-bit capacity`,
      overflowAction: 'Switch to 16-bit',
    },

    led: {
      title: 'Interactive LED Bit Register',
      subtitle: 'Click any LED lamp to toggle its bit between 0 and 1 and update every code in real time',
      totalSum: 'Decimal Sum',
      clickHint: 'Live Toggle',
      shiftLeft: 'Shift Left',
      shiftRight: 'Shift Right',
      invert: 'Invert Bits',
      zero: 'Zero',
      overflowWarn: (w, max) => `Current value exceeds ${w}-bit max (${max}). Showing low bits—switch to 16-bit to view all.`,
      expandTo16: 'Switch to 16-bit',
      msb: 'MSB',
      lsb: 'LSB',
      bitOn: 'On (1)',
      bitOff: 'Off (0)',
      asciiPreview: 'ASCII',
      nonPrintable: 'Control',
      outOfAscii: 'Out of ASCII (0–127)',
    },

    textEncoder: {
      asciiBoxTitle: 'ASCII Character for Active Number',
      asciiBoxEmpty: 'Enter a number between 0 and 127 to preview its ASCII character.',
      asciiPrintable: 'Printable character',
      asciiControl: 'Standard control code',
      asciiOutOfRange: 'The active number is outside standard 7-bit ASCII (0–127).',
      inputLabel: 'Enter a character or text to encode',
      inputPlaceholder: 'e.g. Hello or A',
      sampleText: 'Load Sample',
      binaryOut: 'Binary Output (8-bit bytes)',
      hexOut: 'Hexadecimal Output',
      decimalOut: 'Decimal Byte Codes',
      base64Out: 'Base64 Encoding',
      base64InputLabel: 'Or decode Base64 back to text',
      base64Placeholder: 'e.g. SGVsbG8=',
      decodeBtn: 'Decode',
      base64Error: 'Invalid Base64 string.',
      sendByteBtn: 'Load in Lab',
      byteCount: (n) => `${n} bytes (UTF-8)`,
      charPreview: 'Byte Breakdown',
    },

    steps: {
      title: 'Step-by-Step Visualizer',
      subtitle: 'Interactive math breakdown and conversion tables for the active value',
      expand: 'Show Steps',
      collapse: 'Hide Steps',
      emptyState: 'Enter a number or click a quick preset to inspect step-by-step calculations.',
      tabDivision: 'Repeated Division',
      tabWeights: 'Positional Weights',
      tabDecimalCodes: 'Decimal Code Table',
      tabGray: 'Gray XOR Steps',
      tabComplements: 'Complements & Parity',
      divBaseBinary: 'To Binary (÷2)',
      divBaseOctal: 'To Octal (÷8)',
      divBaseHex: 'To Hex (÷16)',
      colDividend: 'Dividend',
      colDivisor: 'Divisor',
      colQuotient: 'Quotient',
      colRemainder: 'Remainder',
      readUpNote: 'Read remainders from bottom to top (MSB last remainder down to LSB first remainder).',
      resultLabel: 'Final Result',
      colBit: 'Bit',
      colPower: 'Power',
      colWeight: 'Weight (2ⁿ)',
      colContribution: 'Value',
      sumTotal: 'Decimal Total',
      colDigit: 'Digit',
      colCode8421: 'BCD 8421',
      colExcess3: 'Excess-3',
      colAiken: 'Aiken 2421',
      col8421Neg: '84-2-1',
      col2of5: '2-of-5',
      colBiquinary: 'Biquinary',
      digitFormulaNote: 'Each decimal digit is encoded individually and separated by spaces.',
      grayFormulaTitle: 'Binary to Gray Conversion via XOR (⊕)',
      grayRule1: 'Copy the most significant bit (MSB) unchanged: G₀ = B₀',
      grayRule2: 'For every remaining bit: Gᵢ = Bᵢ₋₁ ⊕ Bᵢ',
      compOriginal: 'Original binary register',
      compStep1: "Step 1: 1's Complement (flip every bit: 0↔1)",
      compStep2: "Step 2: 2's Complement (add 1 to 1's complement)",
      compStep2Note: 'Overflow carry beyond the selected bit width is discarded.',
      parityStepTitle: 'Even & Odd Parity Calculation',
      parityStepDesc: (ones, evenStatus) =>
        `The binary value contains ${ones} one-bit(s) (${evenStatus ? 'even' : 'odd'}). Even parity bit = ${evenStatus ? '0' : '1'}, odd parity bit = ${evenStatus ? '1' : '0'}.`,
    },

    cheatSheet: {
      title: 'Comprehensive Code Reference Table',
      subtitle: 'Side-by-side comparison across all number systems · Click any row to load it into the lab',
      searchPlaceholder: 'Search by number, binary pattern, hex, or ASCII...',
      range0to9: 'Digits 0–9',
      range0to15: 'Range 0–15',
      loadHint: 'Click row to load',
      noResults: 'No rows match your search.',
      close: 'Close',
      cols: {
        dec: 'Dec',
        bin: 'Bin',
        oct: 'Oct',
        hex: 'Hex',
        gray: 'Gray',
        bcd8421: 'BCD 8421',
        excess3: 'Excess-3',
        aiken2421: 'Aiken 2421',
        code8421neg: '84-2-1',
        twoOfFive: '2-of-5',
        biquinary: 'Biquinary',
        ascii: 'ASCII',
      },
    },

    errors: {
      INVALID_DECIMAL: (d) => `Character "${d}" is invalid in Decimal (use digits 0–9 only).`,
      INVALID_BINARY: (d) => `Character "${d}" is invalid in Binary (use 0 and 1 only).`,
      INVALID_OCTAL: (d) => `Digit "${d}" is invalid in Octal (only 0–7 allowed).`,
      INVALID_HEX: (d) => `Character "${d}" is invalid in Hexadecimal (use 0–9 and A–F).`,
      INVALID_BCD_GROUP: (d) => `Group "${d}" is invalid for BCD 8421 (allowed range: 0000–1001).`,
      INVALID_EXCESS3_GROUP: (d) => `Group "${d}" is invalid for Excess-3 (allowed range: 0011–1100).`,
      INVALID_AIKEN_GROUP: (d) => `Group "${d}" is not in the standard Aiken 2421 table.`,
      INVALID_8421NEG_GROUP: (d) => `Group "${d}" is not valid in the 84-2-1 weighted code table.`,
      INVALID_2OF5_CHARS: (d) => `Character "${d}" is invalid in 2-out-of-5 (use 0 and 1 only).`,
      INVALID_2OF5_LEN: (d) => `Group "${d}" must contain exactly 5 bits.`,
      INVALID_2OF5_WEIGHT: (d) => `2-out-of-5 requires exactly two 1s and three 0s. Got: ${d}.`,
      INVALID_2OF5_TABLE: (d) => `Group "${d}" is not defined in the 7-4-2-1-0 2-out-of-5 table.`,
      INVALID_BIQUINARY_LEN: (d) => `Biquinary group "${d}" must be exactly 7 bits long.`,
      INVALID_BIQUINARY_PATTERN: (d) => `Invalid Biquinary pattern "${d}" (bi part needs one 1, quinary part needs one 1).`,
      INVALID_GRAY: (d) => `Character "${d}" is invalid in Gray Code (use 0 and 1 only).`,
      INVALID_COMPLEMENT_CHARS: (d) => `Character "${d}" is invalid for complements (use 0 and 1 only).`,
      INVALID_COMPLEMENT_LEN: (w) => `Input length exceeds the selected ${w}-bit width.`,
      NUMBER_TOO_LARGE: () => 'Value exceeds the maximum supported magnitude (128-bit unsigned).',
    },

    footerNote: 'Comprehensive Digital Number System & Code Converter Lab · All calculations run locally in your browser.',
  },
};
