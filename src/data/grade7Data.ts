export type BabNumber = 1 | 2 | 3;
export type QuestionType = 'pg' | 'pg_kompleks' | 'benar_salah' | 'isian_singkat';

export type TpId =
  | 'tp_1_1'
  | 'tp_1_2'
  | 'tp_1_3'
  | 'tp_1_4'
  | 'tp_2_1'
  | 'tp_2_2'
  | 'tp_2_3'
  | 'tp_2_4'
  | 'tp_3_1'
  | 'tp_3_2'
  | 'tp_3_3';

export type GraphSpec =
  | { kind: 'numline_tp11_p' }
  | { kind: 'numline_tp11_cities' }
  | { kind: 'numline_tp11_k' };

export interface QuestionOption {
  id: string;
  text: string;
}

export interface ShortAnswerBlank {
  label?: string;
  placeholder: string;
  acceptedAnswers: string[];
  unit?: string;
}

export interface EssayItem {
  id: string;
  number: number;
  source: 'pdf' | 'tambahan';
  topic?: string;
  prompt: string;
  blanks: ShortAnswerBlank[];
  answerKey: string;
  explanation: string[];
  graph?: GraphSpec;
}

export interface ObjectiveItem {
  uid: string;
  tpId: TpId;
  tpCode: string;
  babNumber: BabNumber;
  numberLabel: string;
  source: 'pdf' | 'tambahan' | 'bonus';
  type: QuestionType;
  selectCount: number;
  topic: string;
  prompt: string;
  options: QuestionOption[];
  correctOptionIds: string[];
  blanks?: ShortAnswerBlank[];
  answerKeyText?: string;
  explanation: string;
  graph?: GraphSpec;
}

export interface TpMaterial {
  summaryPoints: string[];
  keyFormulas: { label: string; formula: string }[];
  workedExample: {
    question: string;
    steps: string[];
    answer: string;
  };
  owlTip: string;
}

export interface TpUnit {
  id: TpId;
  code: string;
  babNumber: BabNumber;
  babTitle: string;
  title: string;
  shortTitle: string;
  material: TpMaterial;
  pdfObjective: ObjectiveItem[];
  pdfEssays: EssayItem[];
  extraObjective: ObjectiveItem[];
  extraEssays: EssayItem[];
  bonusObjective: ObjectiveItem[];
}

export const BAB_INFO: { babNumber: BabNumber; title: string; subtitle: string; tpIds: TpId[] }[] = [
  {
    babNumber: 1,
    title: 'Bab 1 · Bilangan Bulat',
    subtitle: 'Konsep bilangan bulat, operasi hitung campuran, FPB & KPK, dan soal cerita',
    tpIds: ['tp_1_1', 'tp_1_2', 'tp_1_3', 'tp_1_4'],
  },
  {
    babNumber: 2,
    title: 'Bab 2 · Bilangan Rasional',
    subtitle: 'Klasifikasi bilangan rasional, konversi pecahan-desimal-persen, operasi, dan notasi ilmiah',
    tpIds: ['tp_2_1', 'tp_2_2', 'tp_2_3', 'tp_2_4'],
  },
  {
    babNumber: 3,
    title: 'Bab 3 · Rasio',
    subtitle: 'Makna rasio, perbandingan senilai & berbalik nilai, serta strategi penyelesaian masalah',
    tpIds: ['tp_3_1', 'tp_3_2', 'tp_3_3'],
  },
];

export const TP_UNITS: TpUnit[] = [
  // ============================================================================
  // BAB 1: BILANGAN BULAT
  // ============================================================================
  {
    id: 'tp_1_1',
    code: 'TP 1.1',
    babNumber: 1,
    babTitle: 'Bab 1 · Bilangan Bulat',
    title: 'Memahami konsep bilangan bulat dan menggunakannya untuk merepresentasikan situasi dunia nyata',
    shortTitle: 'Konsep & Garis Bilangan Bulat',
    material: {
      summaryPoints: [
        'Bilangan bulat terdiri atas bilangan bulat positif (1, 2, 3, ...), bilangan nol (0), dan bilangan bulat negatif (-1, -2, -3, ...).',
        'Situasi berlawanan dinyatakan dengan tanda positif (+) atau negatif (-): di atas nol/untung/naik bernilai positif (+), sedangkan di bawah nol/rugi/kedalaman laut bernilai negatif (-).',
        'Pada garis bilangan mendatar, semakin ke kanan nilai bilangan semakin besar; semakin ke kiri nilainya semakin kecil.',
      ],
      keyFormulas: [
        { label: 'Aturan Garis Bilangan', formula: '... < -3 < -2 < -1 < 0 < 1 < 2 < 3 < ...' },
        { label: 'Geser ke Kiri / Kanan', formula: 'Ke kanan n satuan = +n  |  Ke kiri n satuan = -n' },
      ],
      workedExample: {
        question: 'Titik M berada di angka -2. Jika bergeser 7 satuan ke kanan, di angka berapakah titik M sekarang?',
        steps: [
          'Posisi awal adalah -2.',
          'Bergeser ke kanan artinya ditambah: -2 + 7.',
          'Hitung hasil penjumlahan: -2 + 7 = 5.',
        ],
        answer: 'Titik M berada di angka 5.',
      },
      owlTip: 'Untuk dua bilangan negatif, angka yang tampak lebih besar justru bernilai lebih kecil! Contoh: -12 lebih kecil daripada -6 (-12 < -6).',
    },
    pdfObjective: [
      {
        uid: 'pdf-1-1-1',
        tpId: 'tp_1_1',
        tpCode: 'TP 1.1',
        babNumber: 1,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Representasi Bilangan Bulat',
        prompt: 'Suhu di puncak sebuah gunung adalah 3 °C di bawah nol. Suhu tersebut ditulis ....',
        options: [
          { id: 'A', text: '3 °C' },
          { id: 'B', text: '-3 °C' },
          { id: 'C', text: '0 °C' },
          { id: 'D', text: '-30 °C' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Kata "di bawah nol" menunjukkan nilai negatif, sehingga 3 °C di bawah nol ditulis -3 °C.',
      },
      {
        uid: 'pdf-1-1-2',
        tpId: 'tp_1_1',
        tpCode: 'TP 1.1',
        babNumber: 1,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Mengurutkan Bilangan Bulat',
        prompt: 'Urutan bilangan 4, -7, 0, -2, 5 dari yang terkecil adalah ....',
        options: [
          { id: 'A', text: '0, -2, 4, 5, -7' },
          { id: 'B', text: '-2, -7, 0, 4, 5' },
          { id: 'C', text: '-7, -2, 0, 4, 5' },
          { id: 'D', text: '5, 4, 0, -2, -7' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Bilangan negatif yang paling jauh di kiri nol paling kecil (-7 < -2), diikuti 0, lalu positif (4 < 5).',
      },
      {
        uid: 'pdf-1-1-3',
        tpId: 'tp_1_1',
        tpCode: 'TP 1.1',
        babNumber: 1,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Garis Bilangan',
        prompt: 'Pada garis bilangan, titik P terletak 6 satuan di sebelah kiri angka 2. Titik P menunjukkan bilangan ....',
        options: [
          { id: 'A', text: '8' },
          { id: 'B', text: '4' },
          { id: 'C', text: '-6' },
          { id: 'D', text: '-4' },
        ],
        correctOptionIds: ['D'],
        graph: { kind: 'numline_tp11_p' },
        explanation: 'Sebelah kiri berarti dikurangi: 2 - 6 = -4.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-1-1-4',
        number: 4,
        source: 'pdf',
        topic: 'Representasi Bilangan Bulat',
        prompt: 'Nyatakan setiap situasi berikut dengan bilangan bulat yang tepat: (a) untung Rp25.000, (b) rugi Rp10.000, (c) 2 lantai di bawah lantai dasar, (d) 8 °C di atas nol.',
        blanks: [
          { label: '(a) Untung Rp25.000', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['+25000', '25000', '+25.000', '25.000'] },
          { label: '(b) Rugi Rp10.000', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['-10000', '-10.000'] },
          { label: '(c) 2 lantai di bawah dasar', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['-2'] },
          { label: '(d) 8 °C di atas nol', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['+8', '8'] },
        ],
        answerKey: '(a) +25.000; (b) -10.000; (c) -2; (d) +8',
        explanation: [
          '(a) Untung menyatakan penambahan nilai -> +25.000 (atau 25.000).',
          '(b) Rugi menyatakan pengurangan nilai -> -10.000.',
          '(c) 2 lantai di bawah lantai dasar (lantai 0) -> -2.',
          '(d) 8 °C di atas nol -> +8 (atau 8).',
        ],
      },
      {
        id: 'pdf-1-1-5',
        number: 5,
        source: 'pdf',
        topic: 'Urutan Suhu Kota',
        prompt: 'Suhu empat kota pada suatu hari: Tokyo 4 °C, Moskow -12 °C, London 1 °C, Oslo -6 °C. Perhatikan garis bilangan di bawah, lalu tuliskan urutan nama kota dari yang terdingin.',
        blanks: [
          {
            label: 'Urutan kota terdingin ke terhangat',
            placeholder: 'Pisahkan nama kota dengan koma...',
            acceptedAnswers: ['moskow, oslo, london, tokyo', 'moskow oslo london tokyo'],
          },
        ],
        answerKey: 'Moskow, Oslo, London, Tokyo',
        graph: { kind: 'numline_tp11_cities' },
        explanation: [
          'Letakkan pada garis bilangan dari kiri ke kanan: -12 (Moskow), -6 (Oslo), 1 (London), 4 (Tokyo).',
          'Kota terdingin memiliki suhu terkecil: Moskow, Oslo, London, Tokyo.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-1-1-1',
        tpId: 'tp_1_1',
        tpCode: 'TP 1.1',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Kedalaman Laut',
        prompt: 'Sebuah kapal selam berada pada kedalaman 125 m di bawah permukaan laut. Posisi kapal selam tersebut ditulis ....',
        options: [
          { id: 'A', text: '125 m' },
          { id: 'B', text: '-125 m' },
          { id: 'C', text: '0 m' },
          { id: 'D', text: '-12,5 m' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Permukaan laut adalah titik acuan 0 m. Posisi di bawah permukaan laut bernilai negatif, yaitu -125 m.',
      },
      {
        uid: 'ext-1-1-2',
        tpId: 'tp_1_1',
        tpCode: 'TP 1.1',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Membandingkan Bilangan Bulat',
        prompt: 'Perbandingan bilangan bulat berikut yang benar adalah ....',
        options: [
          { id: 'A', text: '-9 > -4' },
          { id: 'B', text: '-12 > 3' },
          { id: 'C', text: '-15 < -8' },
          { id: 'D', text: '0 < -1' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Pada garis bilangan, -15 berada di sebelah kiri -8 sehingga -15 < -8 bernilai benar.',
      },
      {
        uid: 'ext-1-1-3',
        tpId: 'tp_1_1',
        tpCode: 'TP 1.1',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Posisi pada Garis Bilangan',
        prompt: 'Pada garis bilangan, titik K terletak 9 satuan di sebelah kanan titik -4. Titik K menunjukkan bilangan ....',
        options: [
          { id: 'A', text: '-13' },
          { id: 'B', text: '5' },
          { id: 'C', text: '-5' },
          { id: 'D', text: '13' },
        ],
        correctOptionIds: ['B'],
        graph: { kind: 'numline_tp11_k' },
        explanation: 'Bergeser ke kanan berarti ditambah: -4 + 9 = 5.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-1-1-4',
        number: 4,
        source: 'tambahan',
        topic: 'Representasi Bilangan Bulat',
        prompt: 'Nyatakan dengan bilangan bulat: (a) menyelam 18 m di bawah permukaan laut, (b) menabung Rp50.000, (c) mundur 7 langkah, (d) suhu lemari pendingin 6 °C di bawah nol.',
        blanks: [
          { label: '(a) Menyelam 18 m', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['-18'] },
          { label: '(b) Menabung Rp50.000', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['+50000', '50000', '+50.000', '50.000'] },
          { label: '(c) Mundur 7 langkah', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['-7'] },
          { label: '(d) 6 °C di bawah nol', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['-6'] },
        ],
        answerKey: '(a) -18; (b) +50.000; (c) -7; (d) -6',
        explanation: [
          '(a) Di bawah permukaan laut bernilai negatif: -18.',
          '(b) Menabung menambah saldo: +50.000.',
          '(c) Mundur berlawanan arah maju: -7.',
          '(d) Di bawah nol bernilai negatif: -6.',
        ],
      },
      {
        id: 'ext-1-1-5',
        number: 5,
        source: 'tambahan',
        topic: 'Urutan & Selisih Suhu',
        prompt: 'Suhu lima kota tercatat: Seoul -5 °C, Reykjavik -11 °C, Jakarta 31 °C, Sapporo -2 °C, Zurich 3 °C. Isilah: (a) urutan nama kota dari paling hangat hingga paling dingin, (b) selisih suhu Jakarta dan Reykjavik.',
        blanks: [
          {
            label: '(a) Urutan kota paling hangat ke dingin',
            placeholder: 'Pisahkan nama kota dengan koma...',
            acceptedAnswers: ['jakarta, zurich, sapporo, seoul, reykjavik', 'jakarta zurich sapporo seoul reykjavik'],
          },
          {
            label: '(b) Selisih suhu Jakarta & Reykjavik',
            placeholder: 'Tulis angka...',
            acceptedAnswers: ['42', '42 c', '42 °c'],
            unit: '°C',
          },
        ],
        answerKey: '(a) Jakarta, Zurich, Sapporo, Seoul, Reykjavik; (b) 42 °C',
        explanation: [
          'Urutan dari bilangan terbesar ke terkecil: 31 > 3 > -2 > -5 > -11.',
          'Jadi urutannya: Jakarta (31 °C), Zurich (3 °C), Sapporo (-2 °C), Seoul (-5 °C), Reykjavik (-11 °C).',
          'Selisih suhu Jakarta dan Reykjavik = 31 - (-11) = 31 + 11 = 42 °C.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-1-1-1',
        tpId: 'tp_1_1',
        tpCode: 'TP 1.1',
        babNumber: 1,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Letak Bilangan Negatif',
        prompt: 'Pernyataan: Pada garis bilangan, bilangan -8 terletak di sebelah kanan bilangan -3.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Salah. Karena -8 < -3, bilangan -8 terletak 5 satuan di sebelah kiri -3.',
      },
      {
        uid: 'bon-1-1-2',
        tpId: 'tp_1_1',
        tpCode: 'TP 1.1',
        babNumber: 1,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Interval Bilangan Bulat',
        prompt: 'Pilih 2 bilangan bulat yang lebih besar dari -6 dan lebih kecil dari 2!',
        options: [
          { id: 'A', text: '-7' },
          { id: 'B', text: '-4' },
          { id: 'C', text: '0' },
          { id: 'D', text: '3' },
        ],
        correctOptionIds: ['B', 'C'],
        explanation: 'Bilangan bulat antara -6 dan 2 adalah {-5, -4, -3, -2, -1, 0, 1}. Jadi -4 dan 0 memenuhi.',
      },
    ],
  },

  {
    id: 'tp_1_2',
    code: 'TP 1.2',
    babNumber: 1,
    babTitle: 'Bab 1 · Bilangan Bulat',
    title: 'Menguasai operasi penjumlahan, pengurangan, perkalian, pembagian, serta operasi hitung campuran pada bilangan bulat',
    shortTitle: 'Operasi Hitung Bilangan Bulat',
    material: {
      summaryPoints: [
        'Pengurangan bilangan negatif sama dengan penjumlahan lawannya: a - (-b) = a + b.',
        'Perkalian/pembagian dua bilangan bertanda sama menghasilkan positif (+), sedangkan tanda berbeda menghasilkan negatif (-).',
        'Urutan operasi hitung campuran (KABATAKU): (1) Tanda kurung, (2) Perkalian & Pembagian dari kiri ke kanan, (3) Penjumlahan & Pengurangan dari kiri ke kanan.',
      ],
      keyFormulas: [
        { label: 'Aturan Tanda × dan :', formula: '(+)(+) = +   |   (-)(-) = +   |   (+)(-) = -   |   (-)(+) = -' },
        { label: 'Pengurangan Negatif', formula: 'a - (-b) = a + b' },
      ],
      workedExample: {
        question: 'Hitung nilai dari -16 + 24 : (-4) × 2.',
        steps: [
          'Kerjakan pembagian dan perkalian dari kiri lebih dulu: 24 : (-4) = -6.',
          'Kalikan hasilnya dengan 2: (-6) × 2 = -12.',
          'Terakhir jumlahkan dengan -16: -16 + (-12) = -28.',
        ],
        answer: '-28',
      },
      owlTip: 'Hati-hati! Jangan langsung menjumlahkan sebelum perkalian/pembagian selesai. Tandai dulu blok × dan : dengan tanda kurung bantu!',
    },
    pdfObjective: [
      {
        uid: 'pdf-1-2-1',
        tpId: 'tp_1_2',
        tpCode: 'TP 1.2',
        babNumber: 1,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Pengurangan Bilangan Bulat',
        prompt: 'Hasil dari 12 - (-9) adalah ....',
        options: [
          { id: 'A', text: '-21' },
          { id: 'B', text: '-3' },
          { id: 'C', text: '3' },
          { id: 'D', text: '21' },
        ],
        correctOptionIds: ['D'],
        explanation: '12 - (-9) = 12 + 9 = 21.',
      },
      {
        uid: 'pdf-1-2-2',
        tpId: 'tp_1_2',
        tpCode: 'TP 1.2',
        babNumber: 1,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Perkalian Bilangan Bulat',
        prompt: 'Hasil dari (-7) \\times (-6) adalah ....',
        options: [
          { id: 'A', text: '42' },
          { id: 'B', text: '-42' },
          { id: 'C', text: '13' },
          { id: 'D', text: '-13' },
        ],
        correctOptionIds: ['A'],
        explanation: 'Negatif dikali negatif menghasilkan positif: 7 × 6 = 42.',
      },
      {
        uid: 'pdf-1-2-3',
        tpId: 'tp_1_2',
        tpCode: 'TP 1.2',
        babNumber: 1,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Operasi Hitung Campuran',
        prompt: 'Hasil dari -20 + 6 \\times (-3) adalah ....',
        options: [
          { id: 'A', text: '42' },
          { id: 'B', text: '-2' },
          { id: 'C', text: '-29' },
          { id: 'D', text: '-38' },
        ],
        correctOptionIds: ['D'],
        explanation: 'Kerjakan perkalian dulu: 6 × (-3) = -18. Lalu -20 + (-18) = -38.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-1-2-4',
        number: 4,
        source: 'pdf',
        topic: 'Operasi Hitung Bulat',
        prompt: 'Tentukan hasil perhitungan berikut: (a) (-25) + (-17) - (-30)   (b) 14 \\times (-5) : (-7)',
        blanks: [
          { label: '(a) Hasil (-25) + (-17) - (-30)', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['-12'] },
          { label: '(b) Hasil 14 × (-5) : (-7)', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['10', '+10'] },
        ],
        answerKey: '(a) -12   (b) 10',
        explanation: [
          '(a) (-25) + (-17) - (-30) = -42 + 30 = -12.',
          '(b) 14 × (-5) : (-7) = (-70) : (-7) = 10.',
        ],
      },
      {
        id: 'pdf-1-2-5',
        number: 5,
        source: 'pdf',
        topic: 'Hitung Campuran Bulat',
        prompt: 'Hasil dari 48 : (-6) + (-4) \\times (-9) - 15 adalah ....',
        blanks: [
          { label: 'Hasil akhir', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['13', '+13'] },
        ],
        answerKey: '13',
        explanation: [
          'Kerjakan pembagian dan perkalian dulu: 48 : (-6) = -8 dan (-4) × (-9) = 36.',
          'Substitusikan: -8 + 36 - 15 = 28 - 15 = 13.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-1-2-1',
        tpId: 'tp_1_2',
        tpCode: 'TP 1.2',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Penjumlahan & Pengurangan',
        prompt: 'Hasil dari -18 + 25 - (-7) adalah ....',
        options: [
          { id: 'A', text: '0' },
          { id: 'B', text: '14' },
          { id: 'C', text: '-14' },
          { id: 'D', text: '50' },
        ],
        correctOptionIds: ['B'],
        explanation: '-18 + 25 = 7, lalu 7 - (-7) = 7 + 7 = 14.',
      },
      {
        uid: 'ext-1-2-2',
        tpId: 'tp_1_2',
        tpCode: 'TP 1.2',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Pembagian & Perkalian',
        prompt: 'Hasil dari (-96) : 8 \\times (-3) adalah ....',
        options: [
          { id: 'A', text: '-36' },
          { id: 'B', text: '4' },
          { id: 'C', text: '36' },
          { id: 'D', text: '-4' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Pembagian dan perkalian setara, kerjakan dari kiri: (-96) : 8 = -12, lalu (-12) × (-3) = 36.',
      },
      {
        uid: 'ext-1-2-3',
        tpId: 'tp_1_2',
        tpCode: 'TP 1.2',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Hitung Campuran',
        prompt: 'Hasil dari 36 - (-12) : 4 + (-5) \\times 3 adalah ....',
        options: [
          { id: 'A', text: '24' },
          { id: 'B', text: '18' },
          { id: 'C', text: '-24' },
          { id: 'D', text: '48' },
        ],
        correctOptionIds: ['A'],
        explanation: '(-12) : 4 = -3 dan (-5) × 3 = -15. Jadi 36 - (-3) + (-15) = 36 + 3 - 15 = 24.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-1-2-4',
        number: 4,
        source: 'tambahan',
        topic: 'Operasi Hitung Bulat',
        prompt: 'Tentukan hasil perhitungan berikut: (a) (-32) - (-19) + (-8)   (b) (-15) \\times 6 : (-9)',
        blanks: [
          { label: '(a) Hasil (-32) - (-19) + (-8)', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['-21'] },
          { label: '(b) Hasil (-15) × 6 : (-9)', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['10', '+10'] },
        ],
        answerKey: '(a) -21   (b) 10',
        explanation: [
          '(a) -32 + 19 - 8 = -13 - 8 = -21.',
          '(b) (-15) × 6 = -90, lalu (-90) : (-9) = 10.',
        ],
      },
      {
        id: 'ext-1-2-5',
        number: 5,
        source: 'tambahan',
        topic: 'Hitung Campuran Bulat',
        prompt: 'Hasil dari 72 : (-8) - (-6) \\times 4 + (-11) adalah ....',
        blanks: [
          { label: 'Hasil akhir', placeholder: 'Tulis bilangan bulat...', acceptedAnswers: ['4', '+4'] },
        ],
        answerKey: '4',
        explanation: [
          '72 : (-8) = -9.',
          '(-6) × 4 = -24.',
          'Substitusikan: -9 - (-24) + (-11) = -9 + 24 - 11 = 4.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-1-2-1',
        tpId: 'tp_1_2',
        tpCode: 'TP 1.2',
        babNumber: 1,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Sifat Perkalian Bulat',
        prompt: 'Pernyataan: Hasil perkalian dua bilangan bulat negatif selalu menghasilkan bilangan positif.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['A'],
        explanation: 'Benar. Sesuai aturan tanda, (-) × (-) = (+).',
      },
      {
        uid: 'bon-1-2-2',
        tpId: 'tp_1_2',
        tpCode: 'TP 1.2',
        babNumber: 1,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Evaluasi Ekspresi',
        prompt: 'Pilih 2 operasi berikut yang hasilnya sama dengan -12!',
        options: [
          { id: 'A', text: '(-4) \\times 3' },
          { id: 'B', text: '24 : (-2)' },
          { id: 'C', text: '(-3) \\times (-4)' },
          { id: 'D', text: '-18 - 6' },
        ],
        correctOptionIds: ['A', 'B'],
        explanation: '(-4) × 3 = -12 dan 24 : (-2) = -12. Sedangkan (-3) × (-4) = +12 dan -18 - 6 = -24.',
      },
    ],
  },

  {
    id: 'tp_1_3',
    code: 'TP 1.3',
    babNumber: 1,
    babTitle: 'Bab 1 · Bilangan Bulat',
    title: 'Menentukan faktorisasi prima, KPK, dan FPB dari bilangan bulat',
    shortTitle: 'Faktorisasi Prima, KPK & FPB',
    material: {
      summaryPoints: [
        'Bilangan prima adalah bilangan bulat lebih dari 1 yang hanya memiliki dua faktor, yaitu 1 dan dirinya sendiri: 2, 3, 5, 7, 11, 13, ...',
        'Faktorisasi prima menyatakan bilangan sebagai hasil kali bilangan-bilangan prima berpangkat menggunakan pohon faktor.',
        'FPB (Faktor Persekutuan Terbesar): kalikan faktor prima yang SAMA saja, pilih pangkat TERKECIL.',
        'KPK (Kelipatan Persekutuan Terkecil): kalikan SEMUA faktor prima yang ada, pilih pangkat TERBESAR.',
      ],
      keyFormulas: [
        { label: 'Aturan FPB', formula: 'Faktor prima yang SAMA dengan pangkat TERKECIL' },
        { label: 'Aturan KPK', formula: 'SEMUA faktor prima dengan pangkat TERBESAR' },
      ],
      workedExample: {
        question: 'Tentukan FPB dan KPK dari 24 dan 36.',
        steps: [
          'Faktorisasi prima: 24 = 2^3 × 3 dan 36 = 2^2 × 3^2.',
          'FPB (sama, pangkat kecil): 2^2 × 3 = 4 × 3 = 12.',
          'KPK (semua, pangkat besar): 2^3 × 3^2 = 8 × 9 = 72.',
        ],
        answer: 'FPB = 12 dan KPK = 72.',
      },
      owlTip: 'Jangan terkecoh! Pada faktorisasi prima, semua basis faktor harus bilangan prima (2, 3, 5, 7, ...), bukan 4, 6, 9, atau 10.',
    },
    pdfObjective: [
      {
        uid: 'pdf-1-3-1',
        tpId: 'tp_1_3',
        tpCode: 'TP 1.3',
        babNumber: 1,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Faktorisasi Prima',
        prompt: 'Faktorisasi prima dari 60 adalah ....',
        options: [
          { id: 'A', text: '2 \\times 3 \\times 10' },
          { id: 'B', text: '2^{2} \\times 15' },
          { id: 'C', text: '2^{2} \\times 3 \\times 5' },
          { id: 'D', text: '2 \\times 3^{2} \\times 5' },
        ],
        correctOptionIds: ['C'],
        explanation: '60 = 4 × 15 = 2² × 3 × 5. Pilihan A dan B masih memuat bilangan bukan prima (10 dan 15).',
      },
      {
        uid: 'pdf-1-3-2',
        tpId: 'tp_1_3',
        tpCode: 'TP 1.3',
        babNumber: 1,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Menentukan FPB',
        prompt: 'FPB dari 24 dan 36 adalah ....',
        options: [
          { id: 'A', text: '12' },
          { id: 'B', text: '6' },
          { id: 'C', text: '24' },
          { id: 'D', text: '72' },
        ],
        correctOptionIds: ['A'],
        explanation: '24 = 2³ × 3 dan 36 = 2² × 3². FPB = 2² × 3 = 12.',
      },
      {
        uid: 'pdf-1-3-3',
        tpId: 'tp_1_3',
        tpCode: 'TP 1.3',
        babNumber: 1,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Menentukan KPK',
        prompt: 'KPK dari 12 dan 18 adalah ....',
        options: [
          { id: 'A', text: '6' },
          { id: 'B', text: '24' },
          { id: 'C', text: '72' },
          { id: 'D', text: '36' },
        ],
        correctOptionIds: ['D'],
        explanation: '12 = 2² × 3 dan 18 = 2 × 3². KPK = 2² × 3² = 4 × 9 = 36.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-1-3-4',
        number: 4,
        source: 'pdf',
        topic: 'Faktorisasi Prima',
        prompt: 'Tuliskan faktorisasi prima dalam bentuk pangkat untuk bilangan: (a) 84 dan (b) 120.',
        blanks: [
          { label: '(a) Faktorisasi prima 84', placeholder: 'Format pangkat, mis. 2^2 x 3 x 5', acceptedAnswers: ['2^2 x 3 x 7', '2^2*3*7', '2 x 2 x 3 x 7', '2*2*3*7'] },
          { label: '(b) Faktorisasi prima 120', placeholder: 'Format pangkat, mis. 2^2 x 3 x 5', acceptedAnswers: ['2^3 x 3 x 5', '2^3*3*5', '2 x 2 x 2 x 3 x 5', '2*2*2*3*5'] },
        ],
        answerKey: '84 = 2^{2} × 3 × 7; 120 = 2^{3} × 3 × 5',
        explanation: [
          '84 : 2 = 42, 42 : 2 = 21, 21 : 3 = 7 -> 84 = 2² × 3 × 7.',
          '120 : 2 = 60, 60 : 2 = 30, 30 : 2 = 15, 15 : 3 = 5 -> 120 = 2³ × 3 × 5.',
        ],
      },
      {
        id: 'pdf-1-3-5',
        number: 5,
        source: 'pdf',
        topic: 'FPB & KPK 3 Bilangan',
        prompt: 'Tentukan FPB dan KPK dari 48, 72, dan 120.',
        blanks: [
          { label: 'FPB', placeholder: 'Tulis bilangan...', acceptedAnswers: ['24'] },
          { label: 'KPK', placeholder: 'Tulis bilangan...', acceptedAnswers: ['720'] },
        ],
        answerKey: 'FPB = 24, KPK = 720',
        explanation: [
          '48 = 2⁴ × 3, 72 = 2³ × 3², 120 = 2³ × 3 × 5.',
          'FPB (sama semua, pangkat terkecil) = 2³ × 3 = 8 × 3 = 24.',
          'KPK (semua faktor, pangkat terbesar) = 2⁴ × 3² × 5 = 16 × 9 × 5 = 720.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-1-3-1',
        tpId: 'tp_1_3',
        tpCode: 'TP 1.3',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Faktorisasi Prima',
        prompt: 'Faktorisasi prima dari 90 adalah ....',
        options: [
          { id: 'A', text: '2^{2} \\times 3 \\times 5' },
          { id: 'B', text: '2 \\times 3^{2} \\times 5' },
          { id: 'C', text: '2 \\times 5 \\times 9' },
          { id: 'D', text: '3^{2} \\times 10' },
        ],
        correctOptionIds: ['B'],
        explanation: '90 = 2 × 45 = 2 × 9 × 5 = 2 × 3² × 5.',
      },
      {
        uid: 'ext-1-3-2',
        tpId: 'tp_1_3',
        tpCode: 'TP 1.3',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Menentukan FPB',
        prompt: 'FPB dari 36 dan 54 adalah ....',
        options: [
          { id: 'A', text: '9' },
          { id: 'B', text: '12' },
          { id: 'C', text: '18' },
          { id: 'D', text: '108' },
        ],
        correctOptionIds: ['C'],
        explanation: '36 = 2² × 3² dan 54 = 2 × 3³. FPB = 2 × 3² = 18.',
      },
      {
        uid: 'ext-1-3-3',
        tpId: 'tp_1_3',
        tpCode: 'TP 1.3',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Menentukan KPK',
        prompt: 'KPK dari 15 dan 20 adalah ....',
        options: [
          { id: 'A', text: '5' },
          { id: 'B', text: '30' },
          { id: 'C', text: '60' },
          { id: 'D', text: '300' },
        ],
        correctOptionIds: ['C'],
        explanation: '15 = 3 × 5 dan 20 = 2² × 5. KPK = 2² × 3 × 5 = 60.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-1-3-4',
        number: 4,
        source: 'tambahan',
        topic: 'Faktorisasi Prima',
        prompt: 'Tuliskan faktorisasi prima dalam bentuk pangkat untuk bilangan: (a) 96 dan (b) 144.',
        blanks: [
          { label: '(a) Faktorisasi prima 96', placeholder: 'Format pangkat, mis. 2^2 x 3', acceptedAnswers: ['2^5 x 3', '2^5*3', '2 x 2 x 2 x 2 x 2 x 3'] },
          { label: '(b) Faktorisasi prima 144', placeholder: 'Format pangkat, mis. 2^2 x 3^2', acceptedAnswers: ['2^4 x 3^2', '2^4*3^2', '2 x 2 x 2 x 2 x 3 x 3'] },
        ],
        answerKey: '96 = 2^{5} × 3; 144 = 2^{4} × 3^{2}',
        explanation: [
          '96 = 32 × 3 = 2⁵ × 3.',
          '144 = 16 × 9 = 2⁴ × 3².',
        ],
      },
      {
        id: 'ext-1-3-5',
        number: 5,
        source: 'tambahan',
        topic: 'FPB & KPK 3 Bilangan',
        prompt: 'Tentukan FPB dan KPK dari 30, 45, dan 75.',
        blanks: [
          { label: 'FPB', placeholder: 'Tulis bilangan...', acceptedAnswers: ['15'] },
          { label: 'KPK', placeholder: 'Tulis bilangan...', acceptedAnswers: ['450'] },
        ],
        answerKey: 'FPB = 15, KPK = 450',
        explanation: [
          '30 = 2 × 3 × 5; 45 = 3² × 5; 75 = 3 × 5².',
          'FPB (sama di ketiganya, pangkat kecil) = 3 × 5 = 15.',
          'KPK (semua faktor, pangkat terbesar) = 2 × 3² × 5² = 2 × 9 × 25 = 450.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-1-3-1',
        tpId: 'tp_1_3',
        tpCode: 'TP 1.3',
        babNumber: 1,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Definisi Bilangan Prima',
        prompt: 'Pernyataan: Bilangan 1 termasuk bilangan prima karena hanya habis dibagi 1.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Salah. Bilangan prima harus memiliki tepat dua faktor berbeda (1 dan dirinya sendiri). Bilangan 1 hanya punya satu faktor.',
      },
      {
        uid: 'bon-1-3-2',
        tpId: 'tp_1_3',
        tpCode: 'TP 1.3',
        babNumber: 1,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Kelipatan Persekutuan',
        prompt: 'Pilih 2 bilangan yang merupakan kelipatan persekutuan dari 6 dan 8!',
        options: [
          { id: 'A', text: '16' },
          { id: 'B', text: '24' },
          { id: 'C', text: '36' },
          { id: 'D', text: '48' },
        ],
        correctOptionIds: ['B', 'D'],
        explanation: 'KPK(6, 8) = 24. Kelipatan persekutuannya adalah kelipatan 24, yaitu 24, 48, 72, ...',
      },
    ],
  },

  {
    id: 'tp_1_4',
    code: 'TP 1.4',
    babNumber: 1,
    babTitle: 'Bab 1 · Bilangan Bulat',
    title: 'Menyelesaikan soal cerita dan masalah kehidupan sehari-hari yang berkaitan dengan bilangan bulat',
    shortTitle: 'Soal Cerita Bilangan Bulat',
    material: {
      summaryPoints: [
        'Soal perubahan suhu/posisi: terjemahkan "naik / ke atas" menjadi (+), dan "turun / di bawah permukaan" menjadi (-).',
        'Soal skor ujian: Total Skor = (Benar × poin benar) + (Salah × poin salah) + (Kosong × poin kosong).',
        'Soal jadwal bertemu bersama lagi ("setiap ... hari/detik") diselesaikan dengan KPK.',
        'Soal membagi barang ke wadah sama banyak ("terbanyak / sama rata") diselesaikan dengan FPB.',
      ],
      keyFormulas: [
        { label: 'Ciri KPK', formula: 'Kata kunci: bersama lagi, serentak, jadwal berulang' },
        { label: 'Ciri FPB', formula: 'Kata kunci: paling banyak wadah/paket, isi sama rata' },
      ],
      workedExample: {
        question: 'Suhu ruang pendingin awalnya -8 °C. Setelah listrik padam, suhunya naik 2 °C setiap 5 menit. Berapa suhunya setelah 15 menit?',
        steps: [
          'Banyak kenaikan dalam 15 menit = 15 : 5 = 3 kali.',
          'Total kenaikan suhu = 3 × 2 °C = +6 °C.',
          'Suhu akhir = -8 + 6 = -2 °C.',
        ],
        answer: '-2 °C',
      },
      owlTip: 'Trik cepat membedakan KPK vs FPB: jika hasilnya lebih besar daripada angka di soal (waktu bertemu), pakai KPK; jika membagi barang ke kelompok lebih kecil, pakai FPB!',
    },
    pdfObjective: [
      {
        uid: 'pdf-1-4-1',
        tpId: 'tp_1_4',
        tpCode: 'TP 1.4',
        babNumber: 1,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Perubahan Suhu',
        prompt: 'Suhu pagi hari di sebuah kota -4 °C. Siang hari suhunya naik 11 °C. Suhu siang hari adalah ....',
        options: [
          { id: 'A', text: '-15 °C' },
          { id: 'B', text: '-7 °C' },
          { id: 'C', text: '7 °C' },
          { id: 'D', text: '15 °C' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Naik berarti ditambah: -4 + 11 = 7 °C.',
      },
      {
        uid: 'pdf-1-4-2',
        tpId: 'tp_1_4',
        tpCode: 'TP 1.4',
        babNumber: 1,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Posisi Penyelam',
        prompt: 'Seorang penyelam berada pada posisi -12 m. Ia turun lagi 7 m, kemudian naik 5 m. Posisinya sekarang ....',
        options: [
          { id: 'A', text: '-14 m' },
          { id: 'B', text: '-10 m' },
          { id: 'C', text: '-24 m' },
          { id: 'D', text: '0 m' },
        ],
        correctOptionIds: ['A'],
        explanation: '-12 - 7 + 5 = -19 + 5 = -14 m.',
      },
      {
        uid: 'pdf-1-4-3',
        tpId: 'tp_1_4',
        tpCode: 'TP 1.4',
        babNumber: 1,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Skor Ujian',
        prompt: 'Dalam ujian 25 soal, jawaban benar bernilai 4, salah -1, dan kosong 0. Rina menjawab 18 soal benar dan 4 soal salah. Skor Rina adalah ....',
        options: [
          { id: 'A', text: '72' },
          { id: 'B', text: '65' },
          { id: 'C', text: '76' },
          { id: 'D', text: '68' },
        ],
        correctOptionIds: ['D'],
        explanation: 'Skor = (18 × 4) + (4 × (-1)) + (3 × 0) = 72 - 4 + 0 = 68.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-1-4-4',
        number: 4,
        source: 'pdf',
        topic: 'Soal Cerita KPK',
        prompt: 'Lampu A menyala setiap 12 detik, lampu B setiap 15 detik, dan lampu C setiap 20 detik. Ketiganya menyala bersama pukul 19.00.00. Isilah: (a) pukul berapa mereka menyala bersama lagi, dan (b) berapa kali mereka menyala bersama dalam 5 menit setelah pukul 19.00.00.',
        blanks: [
          { label: '(a) Pukul menyala lagi', placeholder: 'Format jam, mis. 19.00.00', acceptedAnswers: ['19.01.00', '19:01:00', '19.01', '19:01'] },
          { label: '(b) Banyak menyala dalam 5 menit', placeholder: 'Tulis angka...', acceptedAnswers: ['5', '5 kali'], unit: 'kali' },
        ],
        answerKey: 'Pukul 19.01.00; 5 kali',
        explanation: [
          'KPK(12, 15, 20): 12 = 2² × 3, 15 = 3 × 5, 20 = 2² × 5 -> KPK = 2² × 3 × 5 = 60 detik = 1 menit.',
          'Menyala bersama lagi: 19.00.00 + 1 menit = pukul 19.01.00.',
          'Dalam 5 menit (300 detik) setelah pukul 19.00.00: 300 : 60 = 5 kali.',
        ],
      },
      {
        id: 'pdf-1-4-5',
        number: 5,
        source: 'pdf',
        topic: 'Soal Cerita FPB',
        prompt: 'Tersedia 72 apel, 96 jeruk, dan 120 salak. Semua buah dimasukkan ke keranjang dengan isi tiap jenis sama banyak. Isilah: (a) keranjang terbanyak yang dapat dibuat, dan isi tiap keranjang untuk (b) apel, (c) jeruk, (d) salak.',
        blanks: [
          { label: '(a) Keranjang terbanyak', placeholder: 'Tulis angka...', acceptedAnswers: ['24', '24 keranjang'], unit: 'keranjang' },
          { label: '(b) Apel per keranjang', placeholder: 'Tulis angka...', acceptedAnswers: ['3', '3 apel'], unit: 'apel' },
          { label: '(c) Jeruk per keranjang', placeholder: 'Tulis angka...', acceptedAnswers: ['4', '4 jeruk'], unit: 'jeruk' },
          { label: '(d) Salak per keranjang', placeholder: 'Tulis angka...', acceptedAnswers: ['5', '5 salak'], unit: 'salak' },
        ],
        answerKey: '24 keranjang: 3 apel, 4 jeruk, 5 salak',
        explanation: [
          '72 = 2³ × 3², 96 = 2⁵ × 3, 120 = 2³ × 3 × 5 -> FPB = 2³ × 3 = 24 keranjang.',
          'Isi per keranjang: apel = 72 : 24 = 3; jeruk = 96 : 24 = 4; salak = 120 : 24 = 5.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-1-4-1',
        tpId: 'tp_1_4',
        tpCode: 'TP 1.4',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Kenaikan Suhu Bertahap',
        prompt: 'Suhu daging di dalam freezer -18 °C. Setelah dikeluarkan, suhunya naik 3 °C setiap 4 menit. Suhu daging setelah 20 menit adalah ....',
        options: [
          { id: 'A', text: '-3 °C' },
          { id: 'B', text: '3 °C' },
          { id: 'C', text: '-15 °C' },
          { id: 'D', text: '-6 °C' },
        ],
        correctOptionIds: ['A'],
        explanation: 'Banyak kenaikan = 20 : 4 = 5 kali. Suhu akhir = -18 + (5 × 3) = -18 + 15 = -3 °C.',
      },
      {
        uid: 'ext-1-4-2',
        tpId: 'tp_1_4',
        tpCode: 'TP 1.4',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Kedalaman & Ketinggian',
        prompt: 'Seekor lumba-lumba berenang pada kedalaman -9 m, lalu melompat ke atas sejauh 14 m. Tinggi lompatan lumba-lumba di atas permukaan laut adalah ....',
        options: [
          { id: 'A', text: '23 m' },
          { id: 'B', text: '5 m' },
          { id: 'C', text: '-5 m' },
          { id: 'D', text: '6 m' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Posisi akhir = -9 + 14 = 5 m di atas permukaan laut.',
      },
      {
        uid: 'ext-1-4-3',
        tpId: 'tp_1_4',
        tpCode: 'TP 1.4',
        babNumber: 1,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Aturan Penskoran',
        prompt: 'Dalam lomba cerdas cermat 30 soal, jawaban benar bernilai 5, salah -2, dan tidak dijawab -1. Tim Biru menjawab 22 benar, 5 salah, dan sisanya tidak dijawab. Skor Tim Biru adalah ....',
        options: [
          { id: 'A', text: '100' },
          { id: 'B', text: '97' },
          { id: 'C', text: '95' },
          { id: 'D', text: '103' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Tidak dijawab = 30 - 22 - 5 = 3 soal. Skor = 22(5) + 5(-2) + 3(-1) = 110 - 10 - 3 = 97.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-1-4-4',
        number: 4,
        source: 'tambahan',
        topic: 'Soal Cerita KPK',
        prompt: 'Kapal patroli A berlayar ke pulau karang setiap 8 hari sekali, sedangkan kapal patroli B setiap 12 hari sekali. Jika keduanya berangkat bersama pada tanggal 3 Maret, mereka berangkat bersama lagi pada tanggal ....',
        blanks: [
          { label: 'Tanggal berangkat bersama lagi', placeholder: 'Contoh: 10 Maret', acceptedAnswers: ['27 maret'] },
        ],
        answerKey: '27 Maret',
        explanation: [
          '8 = 2³ dan 12 = 2² × 3 -> KPK(8, 12) = 2³ × 3 = 24 hari.',
          'Tanggal bertemu lagi = 3 Maret + 24 hari = 27 Maret.',
        ],
      },
      {
        id: 'ext-1-4-5',
        number: 5,
        source: 'tambahan',
        topic: 'Soal Cerita FPB',
        prompt: 'Panitia bakti sosial menyiapkan 60 buku tulis, 84 pensil, dan 108 penghapus untuk dibagikan ke dalam paket alat tulis dengan jumlah isi tiap jenis sama banyak. Isilah: (a) paket terbanyak yang dapat dibuat, dan isi per paket untuk (b) buku tulis, (c) pensil, (d) penghapus.',
        blanks: [
          { label: '(a) Paket terbanyak', placeholder: 'Tulis angka...', acceptedAnswers: ['12', '12 paket'], unit: 'paket' },
          { label: '(b) Buku tulis per paket', placeholder: 'Tulis angka...', acceptedAnswers: ['5'], unit: 'buku' },
          { label: '(c) Pensil per paket', placeholder: 'Tulis angka...', acceptedAnswers: ['7'], unit: 'pensil' },
          { label: '(d) Penghapus per paket', placeholder: 'Tulis angka...', acceptedAnswers: ['9'], unit: 'penghapus' },
        ],
        answerKey: '12 paket; masing-masing berisi 5 buku tulis, 7 pensil, dan 9 penghapus',
        explanation: [
          '60 = 2² × 3 × 5; 84 = 2² × 3 × 7; 108 = 2² × 3³ -> FPB = 2² × 3 = 12 paket.',
          'Isi per paket: buku = 60 : 12 = 5; pensil = 84 : 12 = 7; penghapus = 108 : 12 = 9.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-1-4-1',
        tpId: 'tp_1_4',
        tpCode: 'TP 1.4',
        babNumber: 1,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Selisih Suhu',
        prompt: 'Pernyataan: Jika suhu di kota A adalah -5 °C dan kota B adalah 14 °C, maka selisih suhu kedua kota adalah 9 °C.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Salah. Selisih = suhu lebih tinggi - suhu lebih rendah = 14 - (-5) = 19 °C.',
      },
      {
        uid: 'bon-1-4-2',
        tpId: 'tp_1_4',
        tpCode: 'TP 1.4',
        babNumber: 1,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Aplikasi FPB',
        prompt: 'Pilih 2 masalah sehari-hari yang diselesaikan menggunakan konsep FPB!',
        options: [
          { id: 'A', text: 'Menentukan jadwal dua petugas ronda bertemu kembali' },
          { id: 'B', text: 'Membagi 40 kue dan 60 permen ke dalam piring sama banyak' },
          { id: 'C', text: 'Memotong pita 36 cm dan 48 cm menjadi potongan sama panjang maksimal' },
          { id: 'D', text: 'Menentukan kapan dua lampu mercusuar berkedip bersamaan' },
        ],
        correctOptionIds: ['B', 'C'],
        explanation: 'Membagi ke kelompok sama banyak (B) dan memotong panjang maksimal sama rata (C) memakai FPB.',
      },
    ],
  },

  // ============================================================================
  // BAB 2: BILANGAN RASIONAL
  // ============================================================================
  {
    id: 'tp_2_1',
    code: 'TP 2.1',
    babNumber: 2,
    babTitle: 'Bab 2 · Bilangan Rasional',
    title: 'Memahami, mengidentifikasi, dan mengklasifikasikan bilangan rasional berdasarkan bentuknya',
    shortTitle: 'Konsep & Klasifikasi Bilangan Rasional',
    material: {
      summaryPoints: [
        'Bilangan rasional adalah bilangan yang dapat ditulis dalam bentuk \\frac{a}{b} dengan a, b bilangan bulat dan b \\ne 0.',
        'Semua bilangan bulat, pecahan biasa, pecahan campuran, persen, desimal berhenti (seperti 0,25), serta desimal berulang tak terbatas (seperti 0,666...) termasuk bilangan rasional.',
        'Bilangan irasional seperti \\sqrt{2}, \\sqrt{3}, \\pi tidak dapat dinyatakan tepat sebagai \\frac{a}{b}.',
      ],
      keyFormulas: [
        { label: 'Syarat Rasional', formula: 'a/b dengan a, b ∈ Bilangan Bulat dan b ≠ 0' },
        { label: 'Ubah Campuran', formula: 'c a/b = (c × b + a) / b' },
      ],
      workedExample: {
        question: 'Tunjukkan bahwa -3, 0,4, dan 2\\frac{1}{5} adalah bilangan rasional dalam bentuk \\frac{a}{b}.',
        steps: [
          '-3 dapat ditulis -\\frac{3}{1}.',
          '0,4 = \\frac{4}{10} = \\frac{2}{5}.',
          '2\\frac{1}{5} = \\frac{2 × 5 + 1}{5} = \\frac{11}{5}.',
        ],
        answer: '-\\frac{3}{1}, \\frac{2}{5}, dan \\frac{11}{5}',
      },
      owlTip: 'Penyebut b TIDAK BOLEH nol! Pembagian dengan nol tidak terdefinisi, jadi b ≠ 0 adalah syarat mutlak bilangan rasional.',
    },
    pdfObjective: [
      {
        uid: 'pdf-2-1-1',
        tpId: 'tp_2_1',
        tpCode: 'TP 2.1',
        babNumber: 2,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Definisi Bilangan Rasional',
        prompt: 'Bilangan rasional adalah bilangan yang dapat dinyatakan dalam bentuk ..., dengan a dan b bilangan bulat.',
        options: [
          { id: 'A', text: 'a + b' },
          { id: 'B', text: '\\frac{a}{b}, b \\ne 0' },
          { id: 'C', text: 'a \\times b' },
          { id: 'D', text: '\\frac{a}{b}, b = 0' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Definisi bilangan rasional adalah \\frac{a}{b} dengan a, b bilangan bulat dan penyebut b ≠ 0.',
      },
      {
        uid: 'pdf-2-1-2',
        tpId: 'tp_2_1',
        tpCode: 'TP 2.1',
        babNumber: 2,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Bilangan Non-Rasional',
        prompt: 'Bilangan berikut yang bukan bilangan rasional adalah ....',
        options: [
          { id: 'A', text: '0,75' },
          { id: 'B', text: '-4' },
          { id: 'C', text: '\\sqrt{2}' },
          { id: 'D', text: '\\frac{2}{3}' },
        ],
        correctOptionIds: ['C'],
        explanation: '\\sqrt{2} = 1,4142135... (desimal tak berhenti dan tidak berulang), sehingga termasuk bilangan irasional.',
      },
      {
        uid: 'pdf-2-1-3',
        tpId: 'tp_2_1',
        tpCode: 'TP 2.1',
        babNumber: 2,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Pecahan Campuran',
        prompt: 'Bilangan berikut yang berbentuk pecahan campuran adalah ....',
        options: [
          { id: 'A', text: '\\frac{3}{4}' },
          { id: 'B', text: '\\frac{7}{5}' },
          { id: 'C', text: '0,5' },
          { id: 'D', text: '2\\frac{1}{3}' },
        ],
        correctOptionIds: ['D'],
        explanation: 'Pecahan campuran terdiri atas bilangan bulat dan pecahan biasa, yaitu 2\\frac{1}{3}.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-2-1-4',
        number: 4,
        source: 'pdf',
        topic: 'Klasifikasi Bilangan Rasional',
        prompt: 'Kelompokkan bilangan berikut ke dalam jenis yang sesuai: -5; \\frac{3}{4}; 0; 1,25; 2\\frac{1}{2}; 40%; 0,666....',
        blanks: [
          { label: 'Bilangan bulat', placeholder: 'Pisahkan dengan koma...', acceptedAnswers: ['-5, 0', '-5 dan 0', '0, -5', '-5; 0'] },
          { label: 'Pecahan biasa', placeholder: 'Format a/b', acceptedAnswers: ['3/4'] },
          { label: 'Pecahan campuran', placeholder: 'Contoh: 1 1/2', acceptedAnswers: ['2 1/2'] },
          { label: 'Desimal', placeholder: 'Pisahkan dengan koma...', acceptedAnswers: ['1,25, 0,666...', '1,25 dan 0,666...', '1,25; 0,666...', '1,25, 0,666'] },
          { label: 'Persen', placeholder: 'Contoh: 10%', acceptedAnswers: ['40%'] },
        ],
        answerKey: 'Bulat: -5, 0 | Pecahan biasa: \\frac{3}{4} | Campuran: 2\\frac{1}{2} | Desimal: 1,25 dan 0,666... | Persen: 40%',
        explanation: [
          'Bilangan bulat: -5 dan 0.',
          'Pecahan biasa: \\frac{3}{4}.',
          'Pecahan campuran: 2\\frac{1}{2}.',
          'Desimal: 1,25 (berhenti) dan 0,666... (berulang).',
          'Persen: 40%.',
        ],
      },
      {
        id: 'pdf-2-1-5',
        number: 5,
        source: 'pdf',
        topic: 'Menulis Bentuk a/b',
        prompt: 'Tuliskan bilangan berikut dalam bentuk pecahan \\frac{a}{b} paling sederhana: (a) -7, (b) 0,2, dan (c) 1\\frac{1}{3}.',
        blanks: [
          { label: '(a) Bentuk a/b dari -7', placeholder: 'Format a/b', acceptedAnswers: ['-7/1'] },
          { label: '(b) Bentuk a/b dari 0,2', placeholder: 'Format a/b', acceptedAnswers: ['1/5', '2/10'] },
          { label: '(c) Bentuk a/b dari 1 1/3', placeholder: 'Format a/b', acceptedAnswers: ['4/3'] },
        ],
        answerKey: '-\\frac{7}{1}; \\frac{1}{5} (atau \\frac{2}{10}); \\frac{4}{3}',
        explanation: [
          '-7 = -\\frac{7}{1} (a = -7, b = 1).',
          '0,2 = \\frac{2}{10} = \\frac{1}{5} (a = 1, b = 5).',
          '1\\frac{1}{3} = \\frac{1 × 3 + 1}{3} = \\frac{4}{3} (a = 4, b = 3).',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-2-1-1',
        tpId: 'tp_2_1',
        tpCode: 'TP 2.1',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Mengubah ke Bentuk a/b',
        prompt: 'Bentuk \\frac{a}{b} dari pecahan campuran 3\\frac{2}{5} adalah ....',
        options: [
          { id: 'A', text: '\\frac{15}{5}' },
          { id: 'B', text: '\\frac{17}{5}' },
          { id: 'C', text: '\\frac{11}{5}' },
          { id: 'D', text: '\\frac{32}{5}' },
        ],
        correctOptionIds: ['B'],
        explanation: '3\\frac{2}{5} = \\frac{3 × 5 + 2}{5} = \\frac{17}{5}.',
      },
      {
        uid: 'ext-2-1-2',
        tpId: 'tp_2_1',
        tpCode: 'TP 2.1',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Identifikasi Bilangan Rasional',
        prompt: 'Manakah di antara bilangan berikut yang merupakan bilangan rasional?',
        options: [
          { id: 'A', text: '\\sqrt{5}' },
          { id: 'B', text: 'π' },
          { id: 'C', text: '0,333...' },
          { id: 'D', text: '\\sqrt{7}' },
        ],
        correctOptionIds: ['C'],
        explanation: '0,333... adalah desimal berulang yang bernilai \\frac{1}{3}, sehingga termasuk bilangan rasional.',
      },
      {
        uid: 'ext-2-1-3',
        tpId: 'tp_2_1',
        tpCode: 'TP 2.1',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Desimal Negatif ke Pecahan',
        prompt: 'Bentuk \\frac{a}{b} paling sederhana dari -0,6 adalah ....',
        options: [
          { id: 'A', text: '-\\frac{6}{10}' },
          { id: 'B', text: '-\\frac{3}{5}' },
          { id: 'C', text: '-\\frac{2}{3}' },
          { id: 'D', text: '-\\frac{5}{3}' },
        ],
        correctOptionIds: ['B'],
        explanation: '-0,6 = -\\frac{6}{10}. Bagi pembilang dan penyebut dengan 2 sehingga paling sederhana menjadi -\\frac{3}{5}.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-2-1-4',
        number: 4,
        source: 'tambahan',
        topic: 'Klasifikasi Bilangan Rasional',
        prompt: 'Kelompokkan bilangan berikut ke dalam jenis yang sesuai: -12; \\frac{5}{8}; 18%; 3\\frac{1}{4}; 0,875; 7; 1,333....',
        blanks: [
          { label: 'Bilangan bulat', placeholder: 'Pisahkan dengan koma...', acceptedAnswers: ['-12, 7', '-12 dan 7', '7, -12', '-12; 7'] },
          { label: 'Pecahan biasa', placeholder: 'Format a/b', acceptedAnswers: ['5/8'] },
          { label: 'Pecahan campuran', placeholder: 'Contoh: 1 1/2', acceptedAnswers: ['3 1/4'] },
          { label: 'Desimal', placeholder: 'Pisahkan dengan koma...', acceptedAnswers: ['0,875, 1,333...', '0,875 dan 1,333...', '0,875; 1,333...', '0,875, 1,333'] },
          { label: 'Persen', placeholder: 'Contoh: 10%', acceptedAnswers: ['18%'] },
        ],
        answerKey: 'Bulat: -12, 7 | Pecahan biasa: \\frac{5}{8} | Campuran: 3\\frac{1}{4} | Desimal: 0,875 dan 1,333... | Persen: 18%',
        explanation: [
          'Bilangan bulat: -12 dan 7.',
          'Pecahan biasa: \\frac{5}{8}.',
          'Pecahan campuran: 3\\frac{1}{4}.',
          'Desimal: 0,875 dan 1,333....',
          'Persen: 18%.',
        ],
      },
      {
        id: 'ext-2-1-5',
        number: 5,
        source: 'tambahan',
        topic: 'Menulis Bentuk a/b',
        prompt: 'Tuliskan bilangan berikut dalam bentuk pecahan \\frac{a}{b} paling sederhana: (a) -4, (b) 0,75, dan (c) 2\\frac{3}{8}.',
        blanks: [
          { label: '(a) Bentuk a/b dari -4', placeholder: 'Format a/b', acceptedAnswers: ['-4/1'] },
          { label: '(b) Bentuk a/b dari 0,75', placeholder: 'Format a/b', acceptedAnswers: ['3/4', '75/100'] },
          { label: '(c) Bentuk a/b dari 2 3/8', placeholder: 'Format a/b', acceptedAnswers: ['19/8'] },
        ],
        answerKey: '-\\frac{4}{1}; \\frac{3}{4} (atau \\frac{75}{100}); \\frac{19}{8}',
        explanation: [
          '-4 = -\\frac{4}{1}.',
          '0,75 = \\frac{75}{100} = \\frac{3}{4}.',
          '2\\frac{3}{8} = \\frac{2 × 8 + 3}{8} = \\frac{19}{8}.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-2-1-1',
        tpId: 'tp_2_1',
        tpCode: 'TP 2.1',
        babNumber: 2,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Desimal Berulang',
        prompt: 'Pernyataan: Semua bilangan desimal berulang seperti 0,272727... termasuk bilangan rasional.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['A'],
        explanation: 'Benar. Desimal berulang dapat ditulis sebagai pecahan, misalnya 0,2727... = \\frac{27}{99} = \\frac{3}{11}.',
      },
      {
        uid: 'bon-2-1-2',
        tpId: 'tp_2_1',
        tpCode: 'TP 2.1',
        babNumber: 2,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Pasangan Rasional',
        prompt: 'Pilih 2 pasangan bilangan yang KEDUANYA termasuk bilangan rasional!',
        options: [
          { id: 'A', text: '-9 dan \\frac{5}{2}' },
          { id: 'B', text: '\\sqrt{3} dan 0,5' },
          { id: 'C', text: '25% dan 1,4' },
          { id: 'D', text: 'π dan \\sqrt{11}' },
        ],
        correctOptionIds: ['A', 'C'],
        explanation: '(-9, 5/2) dan (25%, 1,4) semuanya rasional. \\sqrt{3}, \\sqrt{11}, dan π irasional.',
      },
    ],
  },

  {
    id: 'tp_2_2',
    code: 'TP 2.2',
    babNumber: 2,
    babTitle: 'Bab 2 · Bilangan Rasional',
    title: 'Mengubah dan menghubungkan representasi pecahan, desimal, dan persen, serta menentukan pecahan senilai',
    shortTitle: 'Pecahan, Desimal, Persen & Senilai',
    material: {
      summaryPoints: [
        'Pecahan senilai diperoleh dengan mengalikan atau membagi pembilang dan penyebut dengan bilangan yang sama (bukan nol).',
        'Mengubah pecahan ke persen: kalikan dengan 100%, atau ubah penyebutnya menjadi 100.',
        'Mengubah desimal ke pecahan: perhatikan jumlah angka di belakang koma (1 angka = /10, 2 angka = /100, 3 angka = /1000) lalu sederhanakan.',
        'Untuk mengurutkan bilangan berbeda bentuk, ubah semuanya ke satu bentuk yang sama (misalnya desimal atau persen).',
      ],
      keyFormulas: [
        { label: 'Pecahan ke Persen', formula: '(a/b) × 100%' },
        { label: 'Pecahan Senilai', formula: 'a/b = (a × k) / (b × k)' },
      ],
      workedExample: {
        question: 'Urutkan dari yang terkecil: 0,45; \\frac{2}{5}; 42%.',
        steps: [
          'Ubah semua ke desimal: 0,45 = 0,45; \\frac{2}{5} = 0,40; 42% = 0,42.',
          'Bandingkan: 0,40 < 0,42 < 0,45.',
        ],
        answer: '\\frac{2}{5}; 42%; 0,45',
      },
      owlTip: 'Hafalkan pasangan istimewa agar makin cepat: 1/2 = 0,5 = 50% | 1/4 = 0,25 = 25% | 1/5 = 0,2 = 20% | 1/8 = 0,125 = 12,5%.',
    },
    pdfObjective: [
      {
        uid: 'pdf-2-2-1',
        tpId: 'tp_2_2',
        tpCode: 'TP 2.2',
        babNumber: 2,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Pecahan ke Persen',
        prompt: 'Bentuk persen dari \\frac{3}{5} adalah ....',
        options: [
          { id: 'A', text: '35%' },
          { id: 'B', text: '53%' },
          { id: 'C', text: '60%' },
          { id: 'D', text: '65%' },
        ],
        correctOptionIds: ['C'],
        explanation: '\\frac{3}{5} × 100% = 60% (atau \\frac{3 × 20}{5 × 20} = \\frac{60}{100} = 60%).',
      },
      {
        uid: 'pdf-2-2-2',
        tpId: 'tp_2_2',
        tpCode: 'TP 2.2',
        babNumber: 2,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Desimal ke Pecahan',
        prompt: 'Bentuk pecahan paling sederhana dari 0,125 adalah ....',
        options: [
          { id: 'A', text: '\\frac{1}{8}' },
          { id: 'B', text: '\\frac{1}{4}' },
          { id: 'C', text: '\\frac{1}{5}' },
          { id: 'D', text: '\\frac{5}{8}' },
        ],
        correctOptionIds: ['A'],
        explanation: '0,125 = \\frac{125}{1000}. Bagi pembilang dan penyebut dengan 125 menjadi \\frac{1}{8}.',
      },
      {
        uid: 'pdf-2-2-3',
        tpId: 'tp_2_2',
        tpCode: 'TP 2.2',
        babNumber: 2,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Pecahan Senilai',
        prompt: 'Pecahan yang senilai dengan \\frac{4}{6} adalah ....',
        options: [
          { id: 'A', text: '\\frac{6}{8}' },
          { id: 'B', text: '\\frac{8}{10}' },
          { id: 'C', text: '\\frac{9}{12}' },
          { id: 'D', text: '\\frac{10}{15}' },
        ],
        correctOptionIds: ['D'],
        explanation: '\\frac{4}{6} disederhanakan menjadi \\frac{2}{3}. Pecahan \\frac{10}{15} dibagi 5 juga menghasilkan \\frac{2}{3}.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-2-2-4',
        number: 4,
        source: 'pdf',
        topic: 'Konversi Pecahan, Desimal & Persen',
        prompt: 'Ubahlah bentuk bilangan berikut: (a) \\frac{7}{20} ke bentuk desimal dan persen, (b) 45% ke bentuk pecahan paling sederhana dan desimal.',
        blanks: [
          { label: '(a1) Desimal dari 7/20', placeholder: 'Contoh: 0,25', acceptedAnswers: ['0,35', '0.35'] },
          { label: '(a2) Persen dari 7/20', placeholder: 'Tulis angka...', acceptedAnswers: ['35%', '35'], unit: '%' },
          { label: '(b1) Pecahan sederhana 45%', placeholder: 'Format a/b', acceptedAnswers: ['9/20'] },
          { label: '(b2) Desimal dari 45%', placeholder: 'Contoh: 0,25', acceptedAnswers: ['0,45', '0.45'] },
        ],
        answerKey: '(a) 0,35 dan 35%   (b) \\frac{9}{20} dan 0,45',
        explanation: [
          '(a) \\frac{7}{20} = \\frac{7 × 5}{20 × 5} = \\frac{35}{100} = 0,35 dan 35%.',
          '(b) 45% = \\frac{45}{100} = \\frac{9}{20} (dibagi 5) dan 0,45.',
        ],
      },
      {
        id: 'pdf-2-2-5',
        number: 5,
        source: 'pdf',
        topic: 'Mengurutkan Bilangan Rasional',
        prompt: 'Urutkan bilangan berikut dari yang terkecil ke terbesar: 0,7; \\frac{3}{4}; 65%; \\frac{2}{3}.',
        blanks: [
          { label: 'Urutan terkecil ke terbesar', placeholder: 'Pisahkan dengan tanda ; mis. 20%; 1/4; 0,5', acceptedAnswers: ['65%; 2/3; 0,7; 3/4', '65%, 2/3, 0,7, 3/4'] },
        ],
        answerKey: '65%; \\frac{2}{3}; 0,7; \\frac{3}{4}',
        explanation: [
          'Ubah ke desimal: 65% = 0,65; \\frac{2}{3} ≈ 0,667; 0,7 = 0,70; \\frac{3}{4} = 0,75.',
          'Urutan terkecil ke terbesar: 0,65 < 0,667 < 0,70 < 0,75.',
          'Jadi urutannya: 65%; \\frac{2}{3}; 0,7; \\frac{3}{4}.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-2-2-1',
        tpId: 'tp_2_2',
        tpCode: 'TP 2.2',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Pecahan ke Persen',
        prompt: 'Bentuk persen dari \\frac{7}{25} adalah ....',
        options: [
          { id: 'A', text: '14%' },
          { id: 'B', text: '28%' },
          { id: 'C', text: '35%' },
          { id: 'D', text: '70%' },
        ],
        correctOptionIds: ['B'],
        explanation: '\\frac{7 × 4}{25 × 4} = \\frac{28}{100} = 28%.',
      },
      {
        uid: 'ext-2-2-2',
        tpId: 'tp_2_2',
        tpCode: 'TP 2.2',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Desimal ke Pecahan',
        prompt: 'Bentuk pecahan paling sederhana dari 0,375 adalah ....',
        options: [
          { id: 'A', text: '\\frac{3}{8}' },
          { id: 'B', text: '\\frac{3}{4}' },
          { id: 'C', text: '\\frac{5}{8}' },
          { id: 'D', text: '\\frac{7}{20}' },
        ],
        correctOptionIds: ['A'],
        explanation: '0,375 = \\frac{375}{1000}. Bagi pembilang dan penyebut dengan 125 menjadi \\frac{3}{8}.',
      },
      {
        uid: 'ext-2-2-3',
        tpId: 'tp_2_2',
        tpCode: 'TP 2.2',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Pecahan Senilai',
        prompt: 'Pecahan yang senilai dengan \\frac{6}{9} adalah ....',
        options: [
          { id: 'A', text: '\\frac{8}{15}' },
          { id: 'B', text: '\\frac{10}{18}' },
          { id: 'C', text: '\\frac{14}{21}' },
          { id: 'D', text: '\\frac{12}{16}' },
        ],
        correctOptionIds: ['C'],
        explanation: '\\frac{6}{9} = \\frac{2}{3}. Pecahan \\frac{14}{21} dibagi 7 juga sama dengan \\frac{2}{3}.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-2-2-4',
        number: 4,
        source: 'tambahan',
        topic: 'Konversi Pecahan, Desimal & Persen',
        prompt: 'Ubahlah bentuk bilangan berikut: (a) \\frac{9}{40} ke bentuk desimal dan persen, (b) 64% ke bentuk pecahan paling sederhana dan desimal.',
        blanks: [
          { label: '(a1) Desimal dari 9/40', placeholder: 'Contoh: 0,125', acceptedAnswers: ['0,225', '0.225'] },
          { label: '(a2) Persen dari 9/40', placeholder: 'Tulis angka...', acceptedAnswers: ['22,5%', '22.5%', '22,5', '22.5'], unit: '%' },
          { label: '(b1) Pecahan sederhana 64%', placeholder: 'Format a/b', acceptedAnswers: ['16/25'] },
          { label: '(b2) Desimal dari 64%', placeholder: 'Contoh: 0,25', acceptedAnswers: ['0,64', '0.64'] },
        ],
        answerKey: '(a) 0,225 dan 22,5%   (b) \\frac{16}{25} dan 0,64',
        explanation: [
          '(a) 9 : 40 = 0,225. Dalam persen: 0,225 × 100% = 22,5%.',
          '(b) 64% = \\frac{64}{100} = \\frac{16}{25} (dibagi 4), dan bentuk desimalnya 0,64.',
        ],
      },
      {
        id: 'ext-2-2-5',
        number: 5,
        source: 'tambahan',
        topic: 'Mengurutkan Bilangan Rasional',
        prompt: 'Urutkan bilangan berikut dari yang terbesar ke terkecil: 0,58; \\frac{3}{5}; 55%; \\frac{5}{8}.',
        blanks: [
          { label: 'Urutan terbesar ke terkecil', placeholder: 'Pisahkan dengan tanda ; mis. 3/4; 0,6; 50%', acceptedAnswers: ['5/8; 3/5; 0,58; 55%', '5/8, 3/5, 0,58, 55%'] },
        ],
        answerKey: '\\frac{5}{8}; \\frac{3}{5}; 0,58; 55%',
        explanation: [
          'Ubah ke desimal: \\frac{5}{8} = 0,625; \\frac{3}{5} = 0,60; 0,58; 55% = 0,55.',
          'Urutan terbesar ke terkecil: 0,625 > 0,60 > 0,58 > 0,55.',
          'Jadi urutannya: \\frac{5}{8}; \\frac{3}{5}; 0,58; 55%.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-2-2-1',
        tpId: 'tp_2_2',
        tpCode: 'TP 2.2',
        babNumber: 2,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Kesetaraan Persen',
        prompt: 'Pernyataan: Pecahan \\frac{12}{16} senilai dengan 75%.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['A'],
        explanation: 'Benar. \\frac{12}{16} disederhanakan (dibagi 4) menjadi \\frac{3}{4} = 0,75 = 75%.',
      },
      {
        uid: 'bon-2-2-2',
        tpId: 'tp_2_2',
        tpCode: 'TP 2.2',
        babNumber: 2,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Representasi Setara',
        prompt: 'Pilih 2 bentuk yang nilainya sama dengan 0,4!',
        options: [
          { id: 'A', text: '\\frac{2}{5}' },
          { id: 'B', text: '4%' },
          { id: 'C', text: '40%' },
          { id: 'D', text: '\\frac{4}{5}' },
        ],
        correctOptionIds: ['A', 'C'],
        explanation: '0,4 = \\frac{4}{10} = \\frac{2}{5} dan 0,4 × 100% = 40%.',
      },
    ],
  },

  {
    id: 'tp_2_3',
    code: 'TP 2.3',
    babNumber: 2,
    babTitle: 'Bab 2 · Bilangan Rasional',
    title: 'Melakukan operasi hitung bilangan rasional serta menerapkannya dalam masalah kontekstual pecahan dan persen',
    shortTitle: 'Operasi Hitung Bilangan Rasional',
    material: {
      summaryPoints: [
        'Penjumlahan & pengurangan pecahan: samakan penyebut dengan KPK kedua penyebut terlebih dahulu.',
        'Perkalian pecahan: kalikan pembilang dengan pembilang dan penyebut dengan penyebut (sederhanakan silang lebih dulu agar mudah).',
        'Pembagian pecahan: ubah menjadi perkalian dengan membalik pecahan kedua: \\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} × \\frac{d}{c}.',
        'Diskon/Potongan harga: Besar diskon = % diskon × harga awal; Harga bayar = Harga awal - Diskon.',
      ],
      keyFormulas: [
        { label: 'Tambah/Kurang', formula: 'a/b ± c/d = (ad ± bc) / bd' },
        { label: 'Kali & Bagi', formula: '(a/b) × (c/d) = ac/bd  |  (a/b) : (c/d) = (a/b) × (d/c)' },
      ],
      workedExample: {
        question: 'Harga baju Rp120.000 mendapat diskon 20%. Berapa harga yang harus dibayar?',
        steps: [
          'Hitung besar diskon: 20% × Rp120.000 = 0,2 × 120.000 = Rp24.000.',
          'Kurangkan dari harga awal: Rp120.000 - Rp24.000 = Rp96.000.',
        ],
        answer: 'Rp96.000',
      },
      owlTip: 'Untuk pembagian pecahan, ingat mantra "TETAP — KALI — BALIK": pecahan depan tetap, tanda bagi jadi kali, pecahan belakang dibalik!',
    },
    pdfObjective: [
      {
        uid: 'pdf-2-3-1',
        tpId: 'tp_2_3',
        tpCode: 'TP 2.3',
        babNumber: 2,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Penjumlahan Pecahan',
        prompt: 'Hasil dari \\frac{2}{3} + \\frac{1}{4} adalah ....',
        options: [
          { id: 'A', text: '\\frac{3}{7}' },
          { id: 'B', text: '\\frac{11}{12}' },
          { id: 'C', text: '\\frac{3}{12}' },
          { id: 'D', text: '\\frac{8}{3}' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Samakan penyebut ke 12: \\frac{8}{12} + \\frac{3}{12} = \\frac{11}{12}.',
      },
      {
        uid: 'pdf-2-3-2',
        tpId: 'tp_2_3',
        tpCode: 'TP 2.3',
        babNumber: 2,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Perkalian Pecahan',
        prompt: 'Hasil dari \\frac{3}{4} \\times \\frac{2}{9} adalah ....',
        options: [
          { id: 'A', text: '\\frac{5}{13}' },
          { id: 'B', text: '\\frac{27}{8}' },
          { id: 'C', text: '\\frac{1}{6}' },
          { id: 'D', text: '\\frac{1}{2}' },
        ],
        correctOptionIds: ['C'],
        explanation: '\\frac{3 × 2}{4 × 9} = \\frac{6}{36} = \\frac{1}{6}.',
      },
      {
        uid: 'pdf-2-3-3',
        tpId: 'tp_2_3',
        tpCode: 'TP 2.3',
        babNumber: 2,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Pembagian Pecahan',
        prompt: 'Hasil dari \\frac{5}{6} : \\frac{5}{12} adalah ....',
        options: [
          { id: 'A', text: '2' },
          { id: 'B', text: '\\frac{1}{2}' },
          { id: 'C', text: '\\frac{25}{72}' },
          { id: 'D', text: '\\frac{5}{6}' },
        ],
        correctOptionIds: ['A'],
        explanation: '\\frac{5}{6} × \\frac{12}{5} = \\frac{12}{6} = 2.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-2-3-4',
        number: 4,
        source: 'pdf',
        topic: 'Soal Cerita Pecahan',
        prompt: 'Ibu memiliki 3\\frac{1}{2} kg tepung. Sebanyak 1\\frac{3}{4} kg digunakan untuk membuat kue, lalu Ibu membeli lagi 2\\frac{1}{4} kg. Banyak tepung Ibu sekarang adalah ... kg.',
        blanks: [
          { label: 'Banyak tepung Ibu sekarang', placeholder: 'Tulis angka...', acceptedAnswers: ['4', '4 kg'], unit: 'kg' },
        ],
        answerKey: '4 kg',
        explanation: [
          '3\\frac{1}{2} - 1\\frac{3}{4} + 2\\frac{1}{4} = \\frac{7}{2} - \\frac{7}{4} + \\frac{9}{4}.',
          'Samakan penyebut menjadi 4: \\frac{14}{4} - \\frac{7}{4} + \\frac{9}{4} = \\frac{16}{4} = 4 kg.',
        ],
      },
      {
        id: 'pdf-2-3-5',
        number: 5,
        source: 'pdf',
        topic: 'Diskon & Kembalian',
        prompt: 'Harga sebuah tas Rp200.000 dan mendapat diskon 25%. Dina membayar dengan dua lembar uang Rp100.000. Isilah: (a) harga tas setelah diskon, (b) uang kembalian Dina.',
        blanks: [
          { label: '(a) Harga setelah diskon', placeholder: 'Tulis nominal...', acceptedAnswers: ['150000', '150.000', 'rp150000', 'rp150.000'], unit: 'Rp' },
          { label: '(b) Uang kembalian', placeholder: 'Tulis nominal...', acceptedAnswers: ['50000', '50.000', 'rp50000', 'rp50.000'], unit: 'Rp' },
        ],
        answerKey: 'Harga bayar Rp150.000, kembalian Rp50.000',
        explanation: [
          'Diskon = 25% × Rp200.000 = Rp50.000.',
          'Harga bayar = Rp200.000 - Rp50.000 = Rp150.000.',
          'Uang yang dibayar = 2 × Rp100.000 = Rp200.000, kembalian = Rp200.000 - Rp150.000 = Rp50.000.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-2-3-1',
        tpId: 'tp_2_3',
        tpCode: 'TP 2.3',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Pengurangan Pecahan',
        prompt: 'Hasil dari \\frac{5}{6} - \\frac{3}{8} adalah ....',
        options: [
          { id: 'A', text: '\\frac{2}{2}' },
          { id: 'B', text: '\\frac{11}{24}' },
          { id: 'C', text: '\\frac{7}{24}' },
          { id: 'D', text: '\\frac{1}{12}' },
        ],
        correctOptionIds: ['B'],
        explanation: 'KPK(6, 8) = 24. \\frac{20}{24} - \\frac{9}{24} = \\frac{11}{24}.',
      },
      {
        uid: 'ext-2-3-2',
        tpId: 'tp_2_3',
        tpCode: 'TP 2.3',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Perkalian Pecahan Campuran',
        prompt: 'Hasil dari 2\\frac{1}{4} \\times \\frac{2}{3} adalah ....',
        options: [
          { id: 'A', text: '1\\frac{1}{2}' },
          { id: 'B', text: '1\\frac{1}{3}' },
          { id: 'C', text: '2\\frac{1}{6}' },
          { id: 'D', text: '\\frac{3}{4}' },
        ],
        correctOptionIds: ['A'],
        explanation: '2\\frac{1}{4} = \\frac{9}{4}. Jadi \\frac{9}{4} × \\frac{2}{3} = \\frac{18}{12} = \\frac{3}{2} = 1\\frac{1}{2}.',
      },
      {
        uid: 'ext-2-3-3',
        tpId: 'tp_2_3',
        tpCode: 'TP 2.3',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Campuran Desimal & Pecahan',
        prompt: 'Hasil dari 0,6 + \\frac{1}{5} \\times 2 adalah ....',
        options: [
          { id: 'A', text: '0,8' },
          { id: 'B', text: '1' },
          { id: 'C', text: '1,6' },
          { id: 'D', text: '1,2' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Kerjakan perkalian dulu: \\frac{1}{5} × 2 = \\frac{2}{5} = 0,4. Lalu 0,6 + 0,4 = 1.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-2-3-4',
        number: 4,
        source: 'tambahan',
        topic: 'Soal Cerita Pecahan',
        prompt: 'Sebuah tangki air terisi 4\\frac{3}{4} liter air. Sebanyak 2\\frac{1}{2} liter dipakai menyiram tanaman, lalu diisi kembali 3\\frac{1}{4} liter. Banyak air di tangki sekarang adalah ... liter.',
        blanks: [
          { label: 'Banyak air di tangki sekarang', placeholder: 'Contoh: 2 1/2 atau 2,5', acceptedAnswers: ['5 1/2', '5,5', '5.5', '11/2', '5 1/2 liter', '5,5 liter'], unit: 'liter' },
        ],
        answerKey: '5\\frac{1}{2} liter (atau 5,5 liter)',
        explanation: [
          '4\\frac{3}{4} - 2\\frac{1}{2} + 3\\frac{1}{4} = \\frac{19}{4} - \\frac{10}{4} + \\frac{13}{4}.',
          '= \\frac{22}{4} = \\frac{11}{2} = 5\\frac{1}{2} liter.',
        ],
      },
      {
        id: 'ext-2-3-5',
        number: 5,
        source: 'tambahan',
        topic: 'Diskon & Kembalian',
        prompt: 'Harga sepasang sepatu Rp320.000 dan sedang diskon 15%. Jika Andi membayar dengan uang Rp300.000, besar uang kembaliannya adalah ....',
        blanks: [
          { label: 'Uang kembalian', placeholder: 'Tulis nominal...', acceptedAnswers: ['28000', '28.000', 'rp28000', 'rp28.000'], unit: 'Rp' },
        ],
        answerKey: 'Rp28.000',
        explanation: [
          'Diskon = 15% × Rp320.000 = Rp48.000.',
          'Harga bayar = Rp320.000 - Rp48.000 = Rp272.000.',
          'Kembalian = Rp300.000 - Rp272.000 = Rp28.000.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-2-3-1',
        tpId: 'tp_2_3',
        tpCode: 'TP 2.3',
        babNumber: 2,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Pembagian Pecahan',
        prompt: 'Pernyataan: Hasil dari \\frac{3}{4} : \\frac{3}{8} adalah \\frac{1}{2}.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Salah. \\frac{3}{4} : \\frac{3}{8} = \\frac{3}{4} × \\frac{8}{3} = 2.',
      },
      {
        uid: 'bon-2-3-2',
        tpId: 'tp_2_3',
        tpCode: 'TP 2.3',
        babNumber: 2,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Operasi Senilai',
        prompt: 'Pilih 2 operasi bilangan rasional berikut yang hasilnya sama dengan 1\\frac{1}{4} (1,25)!',
        options: [
          { id: 'A', text: '\\frac{3}{4} + \\frac{1}{2}' },
          { id: 'B', text: '2 - \\frac{3}{4}' },
          { id: 'C', text: '\\frac{5}{2} \\times \\frac{1}{3}' },
          { id: 'D', text: '0,5 + 0,25' },
        ],
        correctOptionIds: ['A', 'B'],
        explanation: '\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4} = 1\\frac{1}{4} dan 2 - \\frac{3}{4} = 1\\frac{1}{4}.',
      },
    ],
  },

  {
    id: 'tp_2_4',
    code: 'TP 2.4',
    babNumber: 2,
    babTitle: 'Bab 2 · Bilangan Rasional',
    title: 'Memahami dan menyatakan bilangan dalam notasi ilmiah sederhana dengan perpangkatan 10 positif maupun negatif',
    shortTitle: 'Notasi Ilmiah (Bentuk Baku)',
    material: {
      summaryPoints: [
        'Bentuk baku notasi ilmiah: a × 10^{n}, dengan syarat ketat 1 \\le a < 10 dan n adalah bilangan bulat.',
        'Bilangan besar (≥ 10): geser koma ke KIRI sebanyak n langkah, pangkat 10 bernilai POSITIF (+n).',
        'Bilangan sangat kecil (antara 0 dan 1): geser koma ke KANAN sebanyak n langkah, pangkat 10 bernilai NEGATIF (-n).',
      ],
      keyFormulas: [
        { label: 'Bentuk Baku', formula: 'a × 10ⁿ   dengan   1 ≤ a < 10' },
        { label: 'Arah Geser Koma', formula: 'Kiri → pangkat (+)   |   Kanan → pangkat (-)' },
      ],
      workedExample: {
        question: 'Nyatakan 0,00072 ke dalam notasi ilmiah.',
        steps: [
          'Geser koma ke kanan agar menjadi angka antara 1 dan 10: 7,2.',
          'Banyak pergeseran koma ke kanan = 4 langkah.',
          'Karena digeser ke kanan (bilangan kecil), pangkatnya -4.',
        ],
        answer: '7,2 × 10^{-4}',
      },
      owlTip: 'Cek selalu angka di depan (a): harus 1 digit bukan nol di depan koma! Jadi 45 × 10^3 atau 0,45 × 10^5 BUKAN bentuk baku, yang benar adalah 4,5 × 10^4.',
    },
    pdfObjective: [
      {
        uid: 'pdf-2-4-1',
        tpId: 'tp_2_4',
        tpCode: 'TP 2.4',
        babNumber: 2,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Notasi Ilmiah Bilangan Besar',
        prompt: 'Notasi ilmiah dari 45.000 adalah ....',
        options: [
          { id: 'A', text: '45 \\times 10^{3}' },
          { id: 'B', text: '4,5 \\times 10^{3}' },
          { id: 'C', text: '0,45 \\times 10^{5}' },
          { id: 'D', text: '4,5 \\times 10^{4}' },
        ],
        correctOptionIds: ['D'],
        explanation: '45.000 = 4,5 × 10.000 = 4,5 × 10^{4}.',
      },
      {
        uid: 'pdf-2-4-2',
        tpId: 'tp_2_4',
        tpCode: 'TP 2.4',
        babNumber: 2,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Notasi Ilmiah Bilangan Kecil',
        prompt: 'Notasi ilmiah dari 0,0032 adalah ....',
        options: [
          { id: 'A', text: '3,2 \\times 10^{3}' },
          { id: 'B', text: '3,2 \\times 10^{-3}' },
          { id: 'C', text: '32 \\times 10^{-4}' },
          { id: 'D', text: '3,2 \\times 10^{-2}' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Koma digeser 3 langkah ke kanan menjadi 3,2, sehingga 3,2 × 10^{-3}.',
      },
      {
        uid: 'pdf-2-4-3',
        tpId: 'tp_2_4',
        tpCode: 'TP 2.4',
        babNumber: 2,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Konversi ke Bentuk Biasa',
        prompt: 'Bentuk biasa dari 6,7 \\times 10^{5} adalah ....',
        options: [
          { id: 'A', text: '6.700' },
          { id: 'B', text: '67.000' },
          { id: 'C', text: '670.000' },
          { id: 'D', text: '6.700.000' },
        ],
        correctOptionIds: ['C'],
        explanation: '6,7 × 100.000 = 670.000.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-2-4-4',
        number: 4,
        source: 'pdf',
        topic: 'Menulis Notasi Ilmiah',
        prompt: 'Tuliskan dalam notasi ilmiah: (a) 150.000.000   (b) 0,000025',
        blanks: [
          { label: '(a) Notasi ilmiah 150.000.000', placeholder: 'Format: a x 10^n', acceptedAnswers: ['1,5 x 10^8', '1.5 x 10^8', '1,5*10^8'] },
          { label: '(b) Notasi ilmiah 0,000025', placeholder: 'Format: a x 10^-n', acceptedAnswers: ['2,5 x 10^-5', '2.5 x 10^-5', '2,5*10^-5'] },
        ],
        answerKey: '(a) 1,5 × 10^{8}   (b) 2,5 × 10^{-5}',
        explanation: [
          '(a) Koma digeser 8 langkah ke kiri -> 1,5 × 10^{8}.',
          '(b) Koma digeser 5 langkah ke kanan -> 2,5 × 10^{-5}.',
        ],
      },
      {
        id: 'pdf-2-4-5',
        number: 5,
        source: 'pdf',
        topic: 'Mengubah ke Bilangan Biasa',
        prompt: 'Tuliskan dalam bentuk bilangan biasa: (a) 9,3 \\times 10^{6}   (b) 7,04 \\times 10^{-4}',
        blanks: [
          { label: '(a) Bentuk biasa 9,3 × 10⁶', placeholder: 'Tulis bilangan biasa...', acceptedAnswers: ['9300000', '9.300.000'] },
          { label: '(b) Bentuk biasa 7,04 × 10⁻⁴', placeholder: 'Tulis bilangan desimal...', acceptedAnswers: ['0,000704', '0.000704'] },
        ],
        answerKey: '(a) 9.300.000   (b) 0,000704',
        explanation: [
          '(a) 9,3 × 1.000.000 = 9.300.000.',
          '(b) Geser koma 4 langkah ke kiri dari 7,04 -> 0,000704.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-2-4-1',
        tpId: 'tp_2_4',
        tpCode: 'TP 2.4',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Notasi Ilmiah Bilangan Besar',
        prompt: 'Notasi ilmiah dari 3.800.000 adalah ....',
        options: [
          { id: 'A', text: '38 \\times 10^{5}' },
          { id: 'B', text: '3,8 \\times 10^{6}' },
          { id: 'C', text: '3,8 \\times 10^{5}' },
          { id: 'D', text: '0,38 \\times 10^{7}' },
        ],
        correctOptionIds: ['B'],
        explanation: '3.800.000 = 3,8 × 1.000.000 = 3,8 × 10^{6}.',
      },
      {
        uid: 'ext-2-4-2',
        tpId: 'tp_2_4',
        tpCode: 'TP 2.4',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Notasi Ilmiah Desimal',
        prompt: 'Notasi ilmiah dari 0,000054 adalah ....',
        options: [
          { id: 'A', text: '5,4 \\times 10^{-4}' },
          { id: 'B', text: '54 \\times 10^{-6}' },
          { id: 'C', text: '5,4 \\times 10^{-5}' },
          { id: 'D', text: '5,4 \\times 10^{5}' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Koma digeser 5 langkah ke kanan menjadi 5,4, jadi 5,4 × 10^{-5}.',
      },
      {
        uid: 'ext-2-4-3',
        tpId: 'tp_2_4',
        tpCode: 'TP 2.4',
        babNumber: 2,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Konversi ke Bilangan Biasa',
        prompt: 'Bentuk biasa dari 4,05 \\times 10^{4} adalah ....',
        options: [
          { id: 'A', text: '4.050' },
          { id: 'B', text: '40.500' },
          { id: 'C', text: '405.000' },
          { id: 'D', text: '45.000' },
        ],
        correctOptionIds: ['B'],
        explanation: '4,05 × 10.000 = 40.500.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-2-4-4',
        number: 4,
        source: 'tambahan',
        topic: 'Notasi Ilmiah Kontekstual',
        prompt: 'Tuliskan dalam notasi ilmiah: (a) jarak rata-rata Bumi ke Bulan 384.000 km   (b) ketebalan selembar kertas 0,000095 m',
        blanks: [
          { label: '(a) Notasi ilmiah 384.000', placeholder: 'Format: a x 10^n', acceptedAnswers: ['3,84 x 10^5', '3.84 x 10^5', '3,84 x 10^5 km'], unit: 'km' },
          { label: '(b) Notasi ilmiah 0,000095', placeholder: 'Format: a x 10^-n', acceptedAnswers: ['9,5 x 10^-5', '9.5 x 10^-5', '9,5 x 10^-5 m'], unit: 'm' },
        ],
        answerKey: '(a) 3,84 × 10^{5} km   (b) 9,5 × 10^{-5} m',
        explanation: [
          '(a) 384.000 = 3,84 × 100.000 = 3,84 × 10^{5} km.',
          '(b) 0,000095 = 9,5 × 10^{-5} m (koma bergeser 5 langkah ke kanan).',
        ],
      },
      {
        id: 'ext-2-4-5',
        number: 5,
        source: 'tambahan',
        topic: 'Mengubah ke Bilangan Biasa',
        prompt: 'Nyatakan dalam bentuk bilangan biasa: (a) 2,75 \\times 10^{7}   (b) 6,1 \\times 10^{-5}',
        blanks: [
          { label: '(a) Bentuk biasa 2,75 × 10⁷', placeholder: 'Tulis bilangan biasa...', acceptedAnswers: ['27500000', '27.500.000'] },
          { label: '(b) Bentuk biasa 6,1 × 10⁻⁵', placeholder: 'Tulis bilangan desimal...', acceptedAnswers: ['0,000061', '0.000061'] },
        ],
        answerKey: '(a) 27.500.000   (b) 0,000061',
        explanation: [
          '(a) 2,75 × 10.000.000 = 27.500.000.',
          '(b) Geser koma 5 langkah ke kiri dari 6,1 -> 0,000061.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-2-4-1',
        tpId: 'tp_2_4',
        tpCode: 'TP 2.4',
        babNumber: 2,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Aturan Bentuk Baku',
        prompt: 'Pernyataan: Penulisan 12,4 \\times 10^{5} sudah memenuhi aturan baku notasi ilmiah.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Salah. Karena 12,4 ≥ 10. Bentuk baku yang benar adalah 1,24 × 10^{6}.',
      },
      {
        uid: 'bon-2-4-2',
        tpId: 'tp_2_4',
        tpCode: 'TP 2.4',
        babNumber: 2,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Validasi Notasi Ilmiah',
        prompt: 'Pilih 2 penulisan notasi ilmiah yang benar sesuai syarat 1 \\le a < 10!',
        options: [
          { id: 'A', text: '7,2 \\times 10^{3}' },
          { id: 'B', text: '0,8 \\times 10^{4}' },
          { id: 'C', text: '1,05 \\times 10^{-6}' },
          { id: 'D', text: '15 \\times 10^{-2}' },
        ],
        correctOptionIds: ['A', 'C'],
        explanation: '7,2 dan 1,05 memenuhi 1 ≤ a < 10. Sedangkan 0,8 < 1 dan 15 ≥ 10.',
      },
    ],
  },

  // ============================================================================
  // BAB 3: RASIO
  // ============================================================================
  {
    id: 'tp_3_1',
    code: 'TP 3.1',
    babNumber: 3,
    babTitle: 'Bab 3 · Rasio',
    title: 'Menjelaskan makna rasio dan menyatakannya dalam bentuk a : b, pecahan, dan persen melalui konteks sehari-hari',
    shortTitle: 'Makna & Representasi Rasio',
    material: {
      summaryPoints: [
        'Rasio adalah cara membandingkan dua besaran atau lebih yang memiliki satuan sejenis.',
        'Rasio antarbagian (part-to-part) membandingkan bagian satu terhadap bagian lain (misal sirup : air = 1 : 4).',
        'Rasio bagian terhadap keseluruhan (part-to-whole) membandingkan satu bagian terhadap total keseluruhan (misal apel : seluruh buah = 3 : 8).',
        'Rasio a : b juga dapat ditulis sebagai pecahan \\frac{a}{b} maupun persen (\\frac{a}{b} × 100%).',
      ],
      keyFormulas: [
        { label: 'Tiga Bentuk Rasio', formula: 'a : b   =   a/b   =   (a/b × 100)%' },
        { label: 'Total Keseluruhan', formula: 'Keseluruhan = Bagian 1 + Bagian 2' },
      ],
      workedExample: {
        question: 'Dalam keranjang ada 6 jeruk dan 14 mangga. Nyatakan rasio jeruk terhadap seluruh buah dalam a:b, pecahan, dan persen.',
        steps: [
          'Total buah = 6 + 14 = 20 buah.',
          'Rasio jeruk terhadap total = 6 : 20 = 3 : 10.',
          'Bentuk pecahan = \\frac{3}{10}; bentuk persen = \\frac{3}{10} × 100% = 30%.',
        ],
        answer: '3 : 10, \\frac{3}{10}, dan 30%',
      },
      owlTip: 'Perhatikan urutan kata di soal! "Rasio A terhadap B" berarti A ditulis di depan dan B di belakang (A : B), jangan sampai terbalik!',
    },
    pdfObjective: [
      {
        uid: 'pdf-3-1-1',
        tpId: 'tp_3_1',
        tpCode: 'TP 3.1',
        babNumber: 3,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio Antarbagian',
        prompt: 'Di sebuah kelas ada 12 siswa laki-laki dan 18 siswa perempuan. Rasio siswa laki-laki terhadap perempuan adalah ....',
        options: [
          { id: 'A', text: '3 : 2' },
          { id: 'B', text: '2 : 3' },
          { id: 'C', text: '2 : 5' },
          { id: 'D', text: '3 : 5' },
        ],
        correctOptionIds: ['B'],
        explanation: '12 : 18 disederhanakan dengan dibagi 6 menjadi 2 : 3.',
      },
      {
        uid: 'pdf-3-1-2',
        tpId: 'tp_3_1',
        tpCode: 'TP 3.1',
        babNumber: 3,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Bagian terhadap Keseluruhan',
        prompt: 'Dalam keranjang ada 3 apel dan 5 jeruk. Rasio banyak apel terhadap seluruh buah adalah ....',
        options: [
          { id: 'A', text: '\\frac{3}{5}' },
          { id: 'B', text: '\\frac{5}{8}' },
          { id: 'C', text: '\\frac{3}{8}' },
          { id: 'D', text: '\\frac{5}{3}' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Seluruh buah = 3 + 5 = 8. Rasio apel terhadap seluruh buah = \\frac{3}{8}.',
      },
      {
        uid: 'pdf-3-1-3',
        tpId: 'tp_3_1',
        tpCode: 'TP 3.1',
        babNumber: 3,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio dalam Persen',
        prompt: 'Dari 20 siswa, 5 siswa berangkat naik sepeda. Persentase siswa yang naik sepeda adalah ....',
        options: [
          { id: 'A', text: '5%' },
          { id: 'B', text: '20%' },
          { id: 'C', text: '15%' },
          { id: 'D', text: '25%' },
        ],
        correctOptionIds: ['D'],
        explanation: '\\frac{5}{20} × 100% = \\frac{1}{4} × 100% = 25%.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-3-1-4',
        number: 4,
        source: 'pdf',
        topic: 'Tiga Bentuk Rasio',
        prompt: 'Rani mencampur 1 gelas sirup dengan 4 gelas air. Nyatakan rasio sirup terhadap air dalam bentuk: (a) a : b, (b) pecahan, dan (c) persen.',
        blanks: [
          { label: '(a) Bentuk a : b', placeholder: 'Format a : b', acceptedAnswers: ['1:4', '1 : 4'] },
          { label: '(b) Bentuk pecahan', placeholder: 'Format a/b', acceptedAnswers: ['1/4'] },
          { label: '(c) Bentuk persen', placeholder: 'Tulis angka...', acceptedAnswers: ['25%', '25'], unit: '%' },
        ],
        answerKey: '1 : 4; \\frac{1}{4}; 25%',
        explanation: [
          'Bentuk a : b adalah 1 : 4.',
          'Bentuk pecahan adalah \\frac{1}{4}.',
          'Bentuk persen adalah \\frac{1}{4} × 100% = 25%.',
          'Makna: setiap 1 gelas sirup selalu dicampur dengan 4 gelas air (volume sirup sebesar 25% dari volume air).',
        ],
      },
      {
        id: 'pdf-3-1-5',
        number: 5,
        source: 'pdf',
        topic: 'Antarbagian vs Keseluruhan',
        prompt: 'Di tempat parkir ada 15 motor dan 10 mobil. Tentukan bentuk paling sederhana dari: (a) rasio motor terhadap mobil, dan (b) rasio mobil terhadap seluruh kendaraan.',
        blanks: [
          { label: '(a) Rasio motor : mobil', placeholder: 'Format a : b', acceptedAnswers: ['3:2', '3 : 2'] },
          { label: '(b) Rasio mobil : seluruh kendaraan', placeholder: 'Format a : b', acceptedAnswers: ['2:5', '2 : 5'] },
        ],
        answerKey: 'Motor terhadap mobil = 3 : 2; mobil terhadap seluruh kendaraan = 2 : 5',
        explanation: [
          'Motor : mobil = 15 : 10 = 3 : 2 (perbandingan antarbagian).',
          'Total kendaraan = 15 + 10 = 25. Mobil : seluruh kendaraan = 10 : 25 = 2 : 5 (perbandingan bagian terhadap keseluruhan).',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-3-1-1',
        tpId: 'tp_3_1',
        tpCode: 'TP 3.1',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio Antarbagian',
        prompt: 'Dalam sebuah akuarium terdapat 16 ikan badut dan 24 ikan cupang. Rasio ikan badut terhadap ikan cupang adalah ....',
        options: [
          { id: 'A', text: '2 : 3' },
          { id: 'B', text: '3 : 2' },
          { id: 'C', text: '2 : 5' },
          { id: 'D', text: '4 : 5' },
        ],
        correctOptionIds: ['A'],
        explanation: '16 : 24 disederhanakan dengan dibagi 8 menjadi 2 : 3.',
      },
      {
        uid: 'ext-3-1-2',
        tpId: 'tp_3_1',
        tpCode: 'TP 3.1',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio Bagian terhadap Total',
        prompt: 'Di perpustakaan ada 9 buku cerita dan 15 buku pelajaran. Rasio banyak buku cerita terhadap seluruh buku adalah ....',
        options: [
          { id: 'A', text: '\\frac{3}{5}' },
          { id: 'B', text: '\\frac{5}{8}' },
          { id: 'C', text: '\\frac{3}{8}' },
          { id: 'D', text: '\\frac{9}{15}' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Total buku = 9 + 15 = 24. Rasio buku cerita terhadap total = \\frac{9}{24} = \\frac{3}{8}.',
      },
      {
        uid: 'ext-3-1-3',
        tpId: 'tp_3_1',
        tpCode: 'TP 3.1',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Persentase Rasio',
        prompt: 'Dari 25 soal latihan, Beni menjawab 20 soal dengan benar. Persentase jawaban benar Beni adalah ....',
        options: [
          { id: 'A', text: '20%' },
          { id: 'B', text: '75%' },
          { id: 'C', text: '80%' },
          { id: 'D', text: '85%' },
        ],
        correctOptionIds: ['C'],
        explanation: '\\frac{20}{25} × 100% = 80%.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-3-1-4',
        number: 4,
        source: 'tambahan',
        topic: 'Tiga Bentuk Rasio',
        prompt: 'Ibu membuat adonan kue menggunakan 2 gelas gula dan 5 gelas tepung. Nyatakan rasio gula terhadap tepung dalam bentuk: (a) a : b, (b) pecahan, dan (c) persen.',
        blanks: [
          { label: '(a) Bentuk a : b', placeholder: 'Format a : b', acceptedAnswers: ['2:5', '2 : 5'] },
          { label: '(b) Bentuk pecahan', placeholder: 'Format a/b', acceptedAnswers: ['2/5'] },
          { label: '(c) Bentuk persen', placeholder: 'Tulis angka...', acceptedAnswers: ['40%', '40'], unit: '%' },
        ],
        answerKey: '2 : 5; \\frac{2}{5}; 40%',
        explanation: [
          'Bentuk a : b = 2 : 5.',
          'Bentuk pecahan = \\frac{2}{5}.',
          'Bentuk persen = \\frac{2}{5} × 100% = 40%.',
          'Makna: untuk setiap 2 gelas gula diperlukan 5 gelas tepung (banyak gula 40% dari banyak tepung).',
        ],
      },
      {
        id: 'ext-3-1-5',
        number: 5,
        source: 'tambahan',
        topic: 'Antarbagian vs Keseluruhan',
        prompt: 'Dalam kotak pensil terdapat 8 pulpen biru dan 12 pulpen hitam. Tentukan bentuk paling sederhana dari: (a) rasio pulpen biru terhadap pulpen hitam, dan (b) rasio pulpen hitam terhadap seluruh pulpen.',
        blanks: [
          { label: '(a) Rasio biru : hitam', placeholder: 'Format a : b', acceptedAnswers: ['2:3', '2 : 3'] },
          { label: '(b) Rasio hitam : seluruh pulpen', placeholder: 'Format a : b', acceptedAnswers: ['3:5', '3 : 5'] },
        ],
        answerKey: 'Biru terhadap hitam = 2 : 3; hitam terhadap seluruh pulpen = 3 : 5',
        explanation: [
          'Pulpen biru : pulpen hitam = 8 : 12 = 2 : 3 (membandingkan dua bagian berbeda).',
          'Total pulpen = 8 + 12 = 20. Pulpen hitam : seluruh pulpen = 12 : 20 = 3 : 5 (membandingkan satu bagian terhadap total).',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-3-1-1',
        tpId: 'tp_3_1',
        tpCode: 'TP 3.1',
        babNumber: 3,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Interpretasi Rasio',
        prompt: 'Pernyataan: Jika rasio siswa laki-laki terhadap perempuan di kelas adalah 3 : 4, maka jumlah siswa laki-laki pasti hanya 3 orang.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Salah. Rasio 3 : 4 adalah bentuk paling sederhana. Jumlah sebenarnya bisa kelipatannya, misalnya 12 dan 16.',
      },
      {
        uid: 'bon-3-1-2',
        tpId: 'tp_3_1',
        tpCode: 'TP 3.1',
        babNumber: 3,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Rasio Keranjang Buah',
        prompt: 'Dalam keranjang terdapat 6 mangga dan 14 jeruk. Pilih 2 pernyataan yang benar!',
        options: [
          { id: 'A', text: 'Rasio mangga terhadap jeruk adalah 3 : 7' },
          { id: 'B', text: 'Rasio jeruk terhadap mangga adalah 3 : 7' },
          { id: 'C', text: 'Rasio mangga terhadap seluruh buah adalah 3 : 10' },
          { id: 'D', text: 'Persentase mangga terhadap seluruh buah adalah 60%' },
        ],
        correctOptionIds: ['A', 'C'],
        explanation: 'Mangga : jeruk = 6 : 14 = 3 : 7. Total = 20, jadi mangga : seluruh = 6 : 20 = 3 : 10 (atau 30%).',
      },
    ],
  },

  {
    id: 'tp_3_2',
    code: 'TP 3.2',
    babNumber: 3,
    babTitle: 'Bab 3 · Rasio',
    title: 'Menentukan rasio senilai, berbalik nilai, dan bentuk paling sederhana, serta membandingkan dua situasi atau lebih dengan alasan logis',
    shortTitle: 'Rasio Senilai & Berbalik Nilai',
    material: {
      summaryPoints: [
        'Bentuk paling sederhana rasio diperoleh dengan membagi kedua bilangan dengan FPB-nya.',
        'Rasio senilai: jika besaran pertama bertambah, besaran kedua ikut bertambah dengan kelipatan sama (a1/b1 = a2/b2). Contoh: harga barang & banyak barang.',
        'Rasio berbalik nilai: jika besaran pertama bertambah, besaran kedua justru berkurang sehingga hasil kalinya tetap (a1 × b1 = a2 × b2). Contoh: banyak pekerja & lama waktu kerja.',
        'Membandingkan dua situasi (misal harga dua toko) paling mudah dilakukan dengan mencari nilai satuan (harga per 1 buah).',
      ],
      keyFormulas: [
        { label: 'Perbandingan Senilai', formula: 'a1 / b1 = a2 / b2' },
        { label: 'Berbalik Nilai', formula: 'a1 × b1 = a2 × b2' },
      ],
      workedExample: {
        question: 'Suatu pekerjaan selesai oleh 5 pekerja dalam 16 hari. Jika dikerjakan 8 pekerja, berapa hari selesainya?',
        steps: [
          'Makin banyak pekerja, waktu makin cepat -> berbalik nilai.',
          'Gunakan hasil kali tetap: 5 × 16 = 8 × h.',
          '80 = 8 × h -> h = 80 : 8 = 10 hari.',
        ],
        answer: '10 hari',
      },
      owlTip: 'Sebelum menghitung soal perbandingan, tanya dirimu dulu: "Kalau A makin besar, B ikut besar (senilai) atau malah mengecil (berbalik nilai)?"',
    },
    pdfObjective: [
      {
        uid: 'pdf-3-2-1',
        tpId: 'tp_3_2',
        tpCode: 'TP 3.2',
        babNumber: 3,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Menyederhanakan Rasio',
        prompt: 'Bentuk paling sederhana dari rasio 24 : 36 adalah ....',
        options: [
          { id: 'A', text: '2 : 3' },
          { id: 'B', text: '3 : 2' },
          { id: 'C', text: '4 : 6' },
          { id: 'D', text: '12 : 18' },
        ],
        correctOptionIds: ['A'],
        explanation: 'FPB(24, 36) = 12. Bagi keduanya dengan 12 menghasilkan 2 : 3.',
      },
      {
        uid: 'pdf-3-2-2',
        tpId: 'tp_3_2',
        tpCode: 'TP 3.2',
        babNumber: 3,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio Senilai',
        prompt: 'Rasio yang senilai dengan 3 : 5 adalah ....',
        options: [
          { id: 'A', text: '6 : 8' },
          { id: 'B', text: '9 : 25' },
          { id: 'C', text: '5 : 3' },
          { id: 'D', text: '12 : 20' },
        ],
        correctOptionIds: ['D'],
        explanation: 'Kalikan 3 : 5 dengan 4 pada kedua sisi -> 12 : 20.',
      },
      {
        uid: 'pdf-3-2-3',
        tpId: 'tp_3_2',
        tpCode: 'TP 3.2',
        babNumber: 3,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio Berbalik Nilai',
        prompt: 'Suatu pekerjaan diselesaikan 4 pekerja dalam 12 hari. Jika dikerjakan 8 pekerja, waktu yang diperlukan adalah ....',
        options: [
          { id: 'A', text: '24 hari' },
          { id: 'B', text: '8 hari' },
          { id: 'C', text: '6 hari' },
          { id: 'D', text: '3 hari' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Berbalik nilai: 4 × 12 = 8 × h -> 48 = 8h -> h = 6 hari.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-3-2-4',
        number: 4,
        source: 'pdf',
        topic: 'Membandingkan Harga Satuan',
        prompt: 'Toko A menjual 5 buku seharga Rp20.000, sedangkan Toko B menjual 8 buku sejenis seharga Rp30.000. Isilah: (a) harga per buku di Toko B, dan (b) toko manakah yang lebih murah.',
        blanks: [
          { label: '(a) Harga 1 buku di Toko B', placeholder: 'Tulis nominal...', acceptedAnswers: ['3750', '3.750', 'rp3750', 'rp3.750'], unit: 'Rp' },
          { label: '(b) Toko yang lebih murah', placeholder: 'Contoh: Toko A / Toko B', acceptedAnswers: ['toko b', 'b'] },
        ],
        answerKey: '(a) Rp3.750 per buku   (b) Toko B',
        explanation: [
          'Harga satuan Toko A = Rp20.000 : 5 = Rp4.000 per buku.',
          'Harga satuan Toko B = Rp30.000 : 8 = Rp3.750 per buku.',
          'Karena Rp3.750 < Rp4.000, Toko B lebih murah.',
        ],
      },
      {
        id: 'pdf-3-2-5',
        number: 5,
        source: 'pdf',
        topic: 'Rasio Berbalik Nilai',
        prompt: 'Persediaan pakan cukup untuk 30 ekor ayam selama 12 hari. Jika ayam menjadi 40 ekor, isilah: (a) berapa hari pakan itu habis, dan (b) jenis rasionya (senilai / berbalik nilai).',
        blanks: [
          { label: '(a) Lama pakan habis', placeholder: 'Tulis angka...', acceptedAnswers: ['9', '9 hari'], unit: 'hari' },
          { label: '(b) Jenis perbandingan', placeholder: 'senilai / berbalik nilai', acceptedAnswers: ['berbalik nilai', 'rasio berbalik nilai'] },
        ],
        answerKey: '9 hari, berbalik nilai',
        explanation: [
          'Total pakan = 30 × 12 = 360 porsi ayam-hari.',
          'Untuk 40 ekor ayam: 360 : 40 = 9 hari.',
          'Termasuk rasio berbalik nilai karena semakin banyak ayam, pakan semakin cepat habis.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-3-2-1',
        tpId: 'tp_3_2',
        tpCode: 'TP 3.2',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Menyederhanakan Rasio',
        prompt: 'Bentuk paling sederhana dari rasio 45 : 75 adalah ....',
        options: [
          { id: 'A', text: '9 : 15' },
          { id: 'B', text: '3 : 5' },
          { id: 'C', text: '5 : 3' },
          { id: 'D', text: '3 : 4' },
        ],
        correctOptionIds: ['B'],
        explanation: 'FPB(45, 75) = 15. Bagi keduanya dengan 15 menjadi 3 : 5.',
      },
      {
        uid: 'ext-3-2-2',
        tpId: 'tp_3_2',
        tpCode: 'TP 3.2',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio Senilai',
        prompt: 'Rasio yang senilai dengan 4 : 7 adalah ....',
        options: [
          { id: 'A', text: '8 : 15' },
          { id: 'B', text: '12 : 21' },
          { id: 'C', text: '16 : 24' },
          { id: 'D', text: '7 : 4' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Kalikan 4 : 7 dengan 3 pada kedua sisi -> 12 : 21.',
      },
      {
        uid: 'ext-3-2-3',
        tpId: 'tp_3_2',
        tpCode: 'TP 3.2',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Kecepatan & Waktu',
        prompt: 'Sebuah perjalanan ditempuh dalam 6 jam dengan kecepatan 60 km/jam. Jika kecepatan dinaikkan menjadi 90 km/jam, waktu tempuhnya adalah ....',
        options: [
          { id: 'A', text: '9 jam' },
          { id: 'B', text: '5 jam' },
          { id: 'C', text: '4 jam' },
          { id: 'D', text: '3 jam' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Berbalik nilai (jarak = 6 × 60 = 360 km). Waktu = 360 : 90 = 4 jam.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-3-2-4',
        number: 4,
        source: 'tambahan',
        topic: 'Membandingkan Harga Satuan',
        prompt: 'Toko Laut menjual 6 botol air mineral seharga Rp21.000, sedangkan Toko Karang menjual 10 botol sejenis seharga Rp32.000. Isilah: (a) harga per botol di Toko Karang, dan (b) toko mana yang lebih hemat.',
        blanks: [
          { label: '(a) Harga 1 botol di Toko Karang', placeholder: 'Tulis nominal...', acceptedAnswers: ['3200', '3.200', 'rp3200', 'rp3.200'], unit: 'Rp' },
          { label: '(b) Toko yang lebih hemat', placeholder: 'Tulis nama toko...', acceptedAnswers: ['toko karang', 'karang'] },
        ],
        answerKey: '(a) Rp3.200 per botol   (b) Toko Karang',
        explanation: [
          'Toko Laut: Rp21.000 : 6 = Rp3.500 per botol.',
          'Toko Karang: Rp32.000 : 10 = Rp3.200 per botol.',
          'Toko Karang lebih murah Rp300 per botol.',
        ],
      },
      {
        id: 'ext-3-2-5',
        number: 5,
        source: 'tambahan',
        topic: 'Rasio Berbalik Nilai',
        prompt: 'Seorang peternak ikan punya persediaan pelet untuk 200 ekor ikan selama 18 hari. Jika ia menambah ikan menjadi 300 ekor, isilah: (a) berapa hari persediaan pelet habis, dan (b) jenis rasionya (senilai / berbalik nilai).',
        blanks: [
          { label: '(a) Lama pelet habis', placeholder: 'Tulis angka...', acceptedAnswers: ['12', '12 hari'], unit: 'hari' },
          { label: '(b) Jenis perbandingan', placeholder: 'senilai / berbalik nilai', acceptedAnswers: ['berbalik nilai', 'rasio berbalik nilai'] },
        ],
        answerKey: '12 hari, berbalik nilai',
        explanation: [
          'Total persediaan = 200 × 18 = 3.600 porsi ikan-hari.',
          'Jika ikan menjadi 300 ekor: 3.600 : 300 = 12 hari.',
          'Termasuk rasio berbalik nilai karena semakin banyak ikan, waktu habisnya pakan semakin singkat.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-3-2-1',
        tpId: 'tp_3_2',
        tpCode: 'TP 3.2',
        babNumber: 3,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Identifikasi Jenis Rasio',
        prompt: 'Pernyataan: Semakin banyak buku yang dibeli dengan harga satuan tetap, total harga semakin besar; hal ini merupakan contoh perbandingan berbalik nilai.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Salah. Karena kedua besaran naik searah, hal tersebut adalah perbandingan senilai.',
      },
      {
        uid: 'bon-3-2-2',
        tpId: 'tp_3_2',
        tpCode: 'TP 3.2',
        babNumber: 3,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Contoh Berbalik Nilai',
        prompt: 'Pilih 2 situasi yang merupakan perbandingan berbalik nilai!',
        options: [
          { id: 'A', text: 'Kecepatan kendaraan dengan waktu tempuh untuk jarak yang sama' },
          { id: 'B', text: 'Banyak pekerja dengan lama waktu menyelesaikan suatu proyek' },
          { id: 'C', text: 'Banyak liter bensin dengan jarak yang dapat ditempuh' },
          { id: 'D', text: 'Lama waktu kerja dengan besar upah yang diterima per jam' },
        ],
        correctOptionIds: ['A', 'B'],
        explanation: 'Kecepatan vs waktu (jarak tetap) dan banyak pekerja vs lama proyek (beban tetap) keduanya berbalik nilai.',
      },
    ],
  },

  {
    id: 'tp_3_3',
    code: 'TP 3.3',
    babNumber: 3,
    babTitle: 'Bab 3 · Rasio',
    title: 'Menyelesaikan masalah kontekstual yang melibatkan rasio, serta mengomunikasikan dan merefleksikan strategi penyelesaiannya',
    shortTitle: 'Masalah Kontekstual & Strategi Rasio',
    material: {
      summaryPoints: [
        'Strategi Nilai Satuan (Unit Rate): cari nilai untuk 1 satuan dulu, lalu kalikan dengan jumlah yang ditanyakan.',
        'Skala peta 1 : k artinya 1 cm di peta mewakili k cm jarak sebenarnya (ingat 1 km = 100.000 cm dan 1 m = 100 cm).',
        'Soal jumlah/selisih rasio A : B: jika diketahui JUMLAH, bagi dengan (A + B); jika diketahui SELISIH, bagi dengan |A - B|.',
        'Selalu refleksikan apakah jawaban masuk akal (contoh: waktu proyek dipercepat -> pekerja harus bertambah).',
      ],
      keyFormulas: [
        { label: 'Skala Peta', formula: 'Jarak Sebenarnya = Jarak Peta × Penyebut Skala' },
        { label: 'Jumlah / Selisih', formula: 'Nilai 1 bagian = Total / (A + B)  atau  Selisih / |A - B|' },
      ],
      workedExample: {
        question: 'Rasio uang Rina dan Sari 2 : 5. Jika jumlah uang mereka Rp70.000, berapakah uang Sari?',
        steps: [
          'Total bagian rasio = 2 + 5 = 7 bagian.',
          'Nilai 1 bagian = Rp70.000 : 7 = Rp10.000.',
          'Uang Sari = 5 × Rp10.000 = Rp50.000.',
        ],
        answer: 'Rp50.000',
      },
      owlTip: 'Biasakan memeriksa jawaban dengan cara kedua! Misalnya setelah memakai nilai satuan, cek ulang dengan perkalian pecahan rasio.',
    },
    pdfObjective: [
      {
        uid: 'pdf-3-3-1',
        tpId: 'tp_3_3',
        tpCode: 'TP 3.3',
        babNumber: 3,
        numberLabel: 'PDF No. 1',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio Resep Kue',
        prompt: 'Sebanyak 2 cangkir tepung cukup untuk 12 kue. Tepung yang diperlukan untuk 30 kue adalah ... cangkir.',
        options: [
          { id: 'A', text: '5' },
          { id: 'B', text: '4' },
          { id: 'C', text: '6' },
          { id: 'D', text: '8' },
        ],
        correctOptionIds: ['A'],
        explanation: '1 cangkir tepung untuk 6 kue. Maka untuk 30 kue diperlukan 30 : 6 = 5 cangkir.',
      },
      {
        uid: 'pdf-3-3-2',
        tpId: 'tp_3_3',
        tpCode: 'TP 3.3',
        babNumber: 3,
        numberLabel: 'PDF No. 2',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Skala Peta',
        prompt: 'Skala sebuah peta 1 : 200.000. Jika jarak dua kota pada peta 5 cm, jarak sebenarnya adalah ....',
        options: [
          { id: 'A', text: '1 km' },
          { id: 'B', text: '4 km' },
          { id: 'C', text: '10 km' },
          { id: 'D', text: '100 km' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Jarak sebenarnya = 5 × 200.000 cm = 1.000.000 cm = 10 km.',
      },
      {
        uid: 'pdf-3-3-3',
        tpId: 'tp_3_3',
        tpCode: 'TP 3.3',
        babNumber: 3,
        numberLabel: 'PDF No. 3',
        source: 'pdf',
        type: 'pg',
        selectCount: 1,
        topic: 'Pembagian Jumlah Rasio',
        prompt: 'Rasio uang Ali dan Budi 3 : 5. Jika jumlah uang mereka Rp80.000, uang Budi adalah ....',
        options: [
          { id: 'A', text: 'Rp30.000' },
          { id: 'B', text: 'Rp48.000' },
          { id: 'C', text: 'Rp60.000' },
          { id: 'D', text: 'Rp50.000' },
        ],
        correctOptionIds: ['D'],
        explanation: 'Total bagian = 3 + 5 = 8. Uang Budi = \\frac{5}{8} × Rp80.000 = Rp50.000.',
      },
    ],
    pdfEssays: [
      {
        id: 'pdf-3-3-4',
        number: 4,
        source: 'pdf',
        topic: 'Rasio Bahan Bakar & Jarak',
        prompt: 'Sebuah motor menempuh 135 km dengan 3 liter bensin. Jarak yang ditempuh motor tersebut dengan 5 liter bensin adalah ... km.',
        blanks: [
          { label: 'Jarak tempuh (5 liter)', placeholder: 'Tulis angka...', acceptedAnswers: ['225', '225 km'], unit: 'km' },
        ],
        answerKey: '225 km',
        explanation: [
          'Strategi 1 (Nilai satuan): 1 liter bensin menempuh 135 : 3 = 45 km. Untuk 5 liter: 5 × 45 = 225 km.',
          'Strategi 2 (Pemeriksaan rasio senilai): 135 × \\frac{5}{3} = 45 × 5 = 225 km.',
        ],
      },
      {
        id: 'pdf-3-3-5',
        number: 5,
        source: 'pdf',
        topic: 'Tambahan Pekerja Proyek',
        prompt: 'Sebuah pekerjaan dapat diselesaikan 6 pekerja dalam 20 hari. Jika ingin selesai dalam 15 hari, isilah: (a) total pekerja yang dibutuhkan, dan (b) tambahan pekerja yang diperlukan.',
        blanks: [
          { label: '(a) Total pekerja dibutuhkan', placeholder: 'Tulis angka...', acceptedAnswers: ['8', '8 pekerja'], unit: 'pekerja' },
          { label: '(b) Tambahan pekerja', placeholder: 'Tulis angka...', acceptedAnswers: ['2', '2 pekerja'], unit: 'pekerja' },
        ],
        answerKey: 'Total 8 pekerja (tambahan 2 pekerja)',
        explanation: [
          'Total beban kerja = 6 × 20 = 120 orang-hari.',
          'Jika harus selesai dalam 15 hari, pekerja yang dibutuhkan = 120 : 15 = 8 pekerja.',
          'Tambahan pekerja = 8 - 6 = 2 pekerja.',
          'Refleksi: Masuk akal karena waktu pengerjaan dipercepat, sehingga jumlah pekerja harus lebih banyak.',
        ],
      },
    ],
    extraObjective: [
      {
        uid: 'ext-3-3-1',
        tpId: 'tp_3_3',
        tpCode: 'TP 3.3',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 1',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Rasio Bahan Minuman',
        prompt: 'Untuk membuat 15 porsi jus jeruk diperlukan 6 kg jeruk. Banyak jeruk yang diperlukan untuk 25 porsi jus adalah ....',
        options: [
          { id: 'A', text: '8 kg' },
          { id: 'B', text: '10 kg' },
          { id: 'C', text: '12 kg' },
          { id: 'D', text: '15 kg' },
        ],
        correctOptionIds: ['B'],
        explanation: 'Rasio 6 : 15 disederhanakan menjadi 2 kg per 5 porsi. Untuk 25 porsi (5 × 5) dibutuhkan 5 × 2 = 10 kg.',
      },
      {
        uid: 'ext-3-3-2',
        tpId: 'tp_3_3',
        tpCode: 'TP 3.3',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 2',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Skala Denah',
        prompt: 'Skala denah taman kota adalah 1 : 500. Jika panjang taman pada denah 12 cm, panjang taman sebenarnya adalah ....',
        options: [
          { id: 'A', text: '6 m' },
          { id: 'B', text: '60 m' },
          { id: 'C', text: '600 m' },
          { id: 'D', text: '50 m' },
        ],
        correctOptionIds: ['B'],
        explanation: '12 × 500 cm = 6.000 cm = 60 m.',
      },
      {
        uid: 'ext-3-3-3',
        tpId: 'tp_3_3',
        tpCode: 'TP 3.3',
        babNumber: 3,
        numberLabel: 'Tugas Tambahan 3',
        source: 'tambahan',
        type: 'pg',
        selectCount: 1,
        topic: 'Selisih Rasio',
        prompt: 'Perbandingan tabungan Sinta dan Tari adalah 4 : 7. Jika selisih tabungan mereka Rp45.000, besar tabungan Tari adalah ....',
        options: [
          { id: 'A', text: 'Rp60.000' },
          { id: 'B', text: 'Rp75.000' },
          { id: 'C', text: 'Rp105.000' },
          { id: 'D', text: 'Rp165.000' },
        ],
        correctOptionIds: ['C'],
        explanation: 'Selisih rasio = 7 - 4 = 3 bagian = Rp45.000 -> 1 bagian = Rp15.000. Tabungan Tari = 7 × Rp15.000 = Rp105.000.',
      },
    ],
    extraEssays: [
      {
        id: 'ext-3-3-4',
        number: 4,
        source: 'tambahan',
        topic: 'Rasio Bahan Bakar & Jarak',
        prompt: 'Sebuah kapal feri menghabiskan 40 liter solar untuk berlayar sejauh 100 km. Banyak solar yang dibutuhkan untuk menempuh jarak 175 km adalah ... liter.',
        blanks: [
          { label: 'Solar yang dibutuhkan', placeholder: 'Tulis angka...', acceptedAnswers: ['70', '70 liter'], unit: 'liter' },
        ],
        answerKey: '70 liter',
        explanation: [
          'Strategi 1 (Nilai satuan): 1 liter solar menempuh 100 : 40 = 2,5 km. Untuk 175 km: 175 : 2,5 = 70 liter.',
          'Strategi 2 (Cek dengan rasio): 40 × \\frac{175}{100} = 40 × 1,75 = 70 liter.',
        ],
      },
      {
        id: 'ext-3-3-5',
        number: 5,
        source: 'tambahan',
        topic: 'Tambahan Pekerja Proyek',
        prompt: 'Pembangunan dermaga direncanakan selesai oleh 12 pekerja dalam waktu 25 hari. Jika pengelola ingin dermaga selesai dalam 15 hari, isilah: (a) total pekerja yang dibutuhkan, dan (b) banyak pekerja tambahan yang harus didatangkan.',
        blanks: [
          { label: '(a) Total pekerja dibutuhkan', placeholder: 'Tulis angka...', acceptedAnswers: ['20', '20 pekerja'], unit: 'pekerja' },
          { label: '(b) Tambahan pekerja', placeholder: 'Tulis angka...', acceptedAnswers: ['8', '8 pekerja'], unit: 'pekerja' },
        ],
        answerKey: 'Total 20 pekerja (tambahan 8 pekerja)',
        explanation: [
          'Beban kerja total = 12 × 25 = 300 orang-hari.',
          'Jumlah pekerja untuk 15 hari = 300 : 15 = 20 pekerja.',
          'Pekerja tambahan = 20 - 12 = 8 pekerja.',
          'Refleksi: Masuk akal karena waktu dipersingkat dari 25 ke 15 hari sehingga jumlah pekerja harus ditambah.',
        ],
      },
    ],
    bonusObjective: [
      {
        uid: 'bon-3-3-1',
        tpId: 'tp_3_3',
        tpCode: 'TP 3.3',
        babNumber: 3,
        numberLabel: 'Bonus B/S',
        source: 'bonus',
        type: 'benar_salah',
        selectCount: 1,
        topic: 'Konversi Skala Peta',
        prompt: 'Pernyataan: Jika skala peta 1 : 100.000, maka jarak 4 cm pada peta mewakili jarak sebenarnya 4 km.',
        options: [
          { id: 'A', text: 'Benar' },
          { id: 'B', text: 'Salah' },
        ],
        correctOptionIds: ['A'],
        explanation: 'Benar. 4 × 100.000 cm = 400.000 cm = 4 km.',
      },
      {
        uid: 'bon-3-3-2',
        tpId: 'tp_3_3',
        tpCode: 'TP 3.3',
        babNumber: 3,
        numberLabel: 'Bonus PGK',
        source: 'bonus',
        type: 'pg_kompleks',
        selectCount: 2,
        topic: 'Analisis Rasio Total',
        prompt: 'Rasio kelereng Raka dan Dito adalah 3 : 5 dan total kelereng mereka 40 butir. Pilih 2 pernyataan yang benar!',
        options: [
          { id: 'A', text: 'Kelereng Raka sebanyak 15 butir' },
          { id: 'B', text: 'Kelereng Dito sebanyak 25 butir' },
          { id: 'C', text: 'Selisih kelereng mereka 15 butir' },
          { id: 'D', text: 'Kelereng Raka lebih banyak daripada Dito' },
        ],
        correctOptionIds: ['A', 'B'],
        explanation: 'Total bagian = 3 + 5 = 8 -> 1 bagian = 40 : 8 = 5. Raka = 3 × 5 = 15 butir, Dito = 5 × 5 = 25 butir (selisihnya 10).',
      },
    ],
  },
];

export type QuizScopeId =
  | TpId
  | 'bab_1_all'
  | 'bab_2_all'
  | 'bab_3_all'
  | 'kelas7_gabungan';

export type QuizSourceFilter = 'tambahan_plus_bonus' | 'semua_termasuk_pdf';

export function getTpById(tpId: TpId): TpUnit {
  return TP_UNITS.find((t) => t.id === tpId) ?? TP_UNITS[0];
}

function essayToQuizItem(tp: TpUnit, essay: EssayItem): ObjectiveItem {
  return {
    uid: essay.id,
    tpId: tp.id,
    tpCode: tp.code,
    babNumber: tp.babNumber,
    numberLabel:
      essay.source === 'pdf'
        ? `PDF Isian ${essay.number}`
        : `Tugas Tambahan Isian ${essay.number}`,
    source: essay.source,
    type: 'isian_singkat',
    selectCount: essay.blanks.length,
    topic: essay.topic ?? 'Isian Singkat',
    prompt: essay.prompt,
    options: [],
    correctOptionIds: [],
    blanks: essay.blanks,
    answerKeyText: essay.answerKey,
    explanation: essay.explanation.join(' '),
    graph: essay.graph,
  };
}

export function normalizeShortAnswer(raw: string): string {
  const superMap: Record<string, string> = {
    '⁰': '^0',
    '¹': '^1',
    '²': '^2',
    '³': '^3',
    '⁴': '^4',
    '⁵': '^5',
    '⁶': '^6',
    '⁷': '^7',
    '⁸': '^8',
    '⁹': '^9',
    '⁻': '^-',
  };

  let s = (raw ?? '')
    .trim()
    .toLowerCase()
    .replace(/[−–—]/g, '-')
    .replace(/[×*·]/g, 'x')
    .replace(/\\times/g, 'x')
    .replace(/\\frac\{([^}]+)\}\{([^}]+)\}/g, '$1/$2')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]/g, (ch) => superMap[ch] ?? ch)
    .replace(/\^\s*\{([^}]+)\}/g, '^$1')
    .replace(/\s+/g, ' ');

  // Normalize thousands separators like 25.000 -> 25000 without touching decimals
  s = s.replace(/(\d)\.(\d{3})(?!\d)/g, '$1$2');
  // Normalize spaces around operators and punctuation
  s = s
    .replace(/\s*([:/^,;])\s*/g, '$1')
    .replace(/\s*x\s*/g, 'x')
    .trim();

  return s;
}

export function evaluateShortAnswer(
  userValues: string[],
  blanks: ShortAnswerBlank[]
): {
  ratio: number;
  correctCount: number;
  totalBlanks: number;
  perBlankOk: boolean[];
  anyFilled: boolean;
} {
  if (blanks.length === 0) {
    return { ratio: 0, correctCount: 0, totalBlanks: 0, perBlankOk: [], anyFilled: false };
  }

  let correctCount = 0;
  let anyFilled = false;

  const perBlankOk = blanks.map((blank, idx) => {
    const raw = userValues[idx] ?? '';
    if (raw.trim().length > 0) anyFilled = true;
    const normUser = normalizeShortAnswer(raw);
    if (!normUser) return false;

    const ok = blank.acceptedAnswers.some((acc) => normalizeShortAnswer(acc) === normUser);
    if (ok) correctCount += 1;
    return ok;
  });

  return {
    ratio: correctCount / blanks.length,
    correctCount,
    totalBlanks: blanks.length,
    perBlankOk,
    anyFilled,
  };
}

export function getQuizQuestions(
  scope: QuizScopeId,
  sourceFilter: QuizSourceFilter
): ObjectiveItem[] {
  let selectedTps: TpUnit[] = [];
  if (scope === 'bab_1_all') {
    selectedTps = TP_UNITS.filter((t) => t.babNumber === 1);
  } else if (scope === 'bab_2_all') {
    selectedTps = TP_UNITS.filter((t) => t.babNumber === 2);
  } else if (scope === 'bab_3_all') {
    selectedTps = TP_UNITS.filter((t) => t.babNumber === 3);
  } else if (scope === 'kelas7_gabungan') {
    selectedTps = TP_UNITS;
  } else {
    selectedTps = [getTpById(scope)];
  }

  return selectedTps.flatMap((tp) => {
    const extraShort = tp.extraEssays.map((e) => essayToQuizItem(tp, e));
    const pdfShort = tp.pdfEssays.map((e) => essayToQuizItem(tp, e));
    return sourceFilter === 'tambahan_plus_bonus'
      ? [...tp.extraObjective, ...extraShort, ...tp.bonusObjective]
      : [...tp.pdfObjective, ...pdfShort, ...tp.extraObjective, ...extraShort, ...tp.bonusObjective];
  });
}

export function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
