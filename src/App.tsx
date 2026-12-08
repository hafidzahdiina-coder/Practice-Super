import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Lightbulb,
  Lock,
  Maximize2,
  PenLine,
  Play,
  Printer,
  RotateCcw,
  ShieldAlert,
  Trash2,
  Unlock,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import {
  BAB_INFO,
  BabNumber,
  evaluateShortAnswer,
  getQuizQuestions,
  getTpById,
  ObjectiveItem,
  QuizScopeId,
  QuizSourceFilter,
  shuffleArray,
  TP_UNITS,
  TpId,
} from './data/grade7Data';
import { MathText } from './components/MathText';
import { MathGraph } from './components/MathGraph';
import { Mascot, MascotMood } from './components/Mascot';
import { OwlIcon } from './components/OwlIcon';
import { TpVisualExplorer } from './components/TpVisualExplorer';
import { ConfettiCanvas } from './components/ConfettiCanvas';
import { soundFX } from './utils/sound';
import {
  clearResultHistory,
  downloadAllStudentsHTML,
  downloadStudentResultHTML,
  downloadTpWorksheetHTML,
  formatDuration,
  loadResultHistory,
  saveResultToHistory,
  StudentQuestionDetail,
  StudentResultRecord,
} from './utils/exportResults';

type MainSection = 'materi' | 'kuis' | 'rekap';
type QuizPhase = 'setup' | 'exam' | 'result' | 'disqualified';
type QuizPlayMode = 'latihan' | 'ujian';
type QuestionBankFilter = 'tambahan' | 'pdf' | 'semua';

interface ActiveQuestion extends ObjectiveItem {
  shuffledOptions: ObjectiveItem['options'];
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];
const MATH_HELPER_SYMBOLS = ['-', '/', '×', '^', ':', '%', ','];
const KKM = 78;
const MAX_VIOLATIONS = 3;
const DEFAULT_TEACHER_PIN = 'GURU7';
const TEACHER_PIN_STORAGE_KEY = 'matematika7_teacher_pin_v1';

function loadSavedTeacherPin(): string {
  try {
    const saved = localStorage.getItem(TEACHER_PIN_STORAGE_KEY);
    return saved && saved.trim().length >= 4 ? saved.trim() : DEFAULT_TEACHER_PIN;
  } catch {
    return DEFAULT_TEACHER_PIN;
  }
}

function prepareQuestions(
  scope: QuizScopeId,
  sourceFilter: QuizSourceFilter,
  shouldShuffle: boolean
): ActiveQuestion[] {
  const base = getQuizQuestions(scope, sourceFilter);
  const ordered = shouldShuffle ? shuffleArray(base) : base;

  return ordered.map((q) => ({
    ...q,
    shuffledOptions:
      shouldShuffle && q.type !== 'benar_salah' ? shuffleArray(q.options) : [...q.options],
  }));
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getScopeLabel(scope: QuizScopeId): string {
  if (scope === 'bab_1_all') return 'Bab 1 · Semua TP Bilangan Bulat';
  if (scope === 'bab_2_all') return 'Bab 2 · Semua TP Bilangan Rasional';
  if (scope === 'bab_3_all') return 'Bab 3 · Semua TP Rasio';
  if (scope === 'kelas7_gabungan') return 'Paket Lengkap Semua TP Kelas 7';
  const tp = getTpById(scope);
  return `${tp.code} · ${tp.shortTitle}`;
}

export default function App() {
  const [section, setSection] = useState<MainSection>('materi');
  const [selectedBab, setSelectedBab] = useState<BabNumber>(1);
  const [selectedTpId, setSelectedTpId] = useState<TpId>('tp_1_1');
  const [bankFilter, setBankFilter] = useState<QuestionBankFilter>('tambahan');
  const [showAllAnswers, setShowAllAnswers] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [tpShortAnswers, setTpShortAnswers] = useState<Record<string, string[]>>({});
  const [tpShortChecked, setTpShortChecked] = useState<Record<string, boolean>>({});
  const [scratchpads, setScratchpads] = useState<Record<string, string>>({});
  const [activeBlankIdxMap, setActiveBlankIdxMap] = useState<Record<string, number>>({});

  // Teacher-only access gate for answer keys & explanations (always locked on reload)
  const [isTeacherMode, setIsTeacherMode] = useState(false);
  const [teacherPin, setTeacherPin] = useState<string>(() => loadSavedTeacherPin());
  const [showTeacherModal, setShowTeacherModal] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [showPinText, setShowPinText] = useState(false);
  const [pinError, setPinError] = useState('');
  const [newPinInput, setNewPinInput] = useState('');
  const [pinSavedMsg, setPinSavedMsg] = useState('');

  // Interactive quiz states
  const [quizPhase, setQuizPhase] = useState<QuizPhase>('setup');
  const [studentName, setStudentName] = useState('');
  const [nameError, setNameError] = useState('');
  const [quizScope, setQuizScope] = useState<QuizScopeId>('tp_1_1');
  const [sourceFilter, setSourceFilter] = useState<QuizSourceFilter>('tambahan_plus_bonus');
  const [playMode, setPlayMode] = useState<QuizPlayMode>('latihan');

  const [questions, setQuestions] = useState<ActiveQuestion[]>(() =>
    prepareQuestions('tp_1_1', 'tambahan_plus_bonus', false)
  );
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string[]>>({});
  const [checkedQuestionIds, setCheckedQuestionIds] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [violations, setViolations] = useState(0);
  const [warningReason, setWarningReason] = useState('');
  const [showWarningModal, setShowWarningModal] = useState(false);
  const [limitHint, setLimitHint] = useState('');
  const [muted, setMuted] = useState(false);
  const [attemptCount, setAttemptCount] = useState(1);
  const [resultHistory, setResultHistory] = useState<StudentResultRecord[]>(() =>
    loadResultHistory()
  );
  const [latestRecord, setLatestRecord] = useState<StudentResultRecord | null>(null);
  const [viewingRecord, setViewingRecord] = useState<StudentResultRecord | null>(null);

  const lastViolationAtRef = useRef(0);
  const graceUntilRef = useRef(0);
  const wasFullscreenRef = useRef(false);
  const savedAttemptRef = useRef(false);

  const selectedTp = useMemo(() => getTpById(selectedTpId), [selectedTpId]);
  const tpsInBab = useMemo(
    () => TP_UNITS.filter((t) => t.babNumber === selectedBab),
    [selectedBab]
  );

  const handleSelectBab = (bab: BabNumber) => {
    soundFX.playPop();
    setSelectedBab(bab);
    const first = TP_UNITS.find((t) => t.babNumber === bab);
    if (first) setSelectedTpId(first.id);
    setRevealedIds({});
  };

  const openTeacherModal = () => {
    soundFX.playPop();
    setPinInput('');
    setPinError('');
    setNewPinInput('');
    setPinSavedMsg('');
    setShowTeacherModal(true);
  };

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const entered = pinInput.trim();
    if (!entered) {
      setPinError('Masukkan PIN Guru terlebih dahulu.');
      return;
    }
    if (entered.toUpperCase() === teacherPin.toUpperCase()) {
      soundFX.playVictoryFanfare();
      setIsTeacherMode(true);
      setPinInput('');
      setPinError('');
      setShowTeacherModal(false);
    } else {
      soundFX.playSiren();
      setPinError('PIN Guru tidak cocok. Hubungi guru mata pelajaran.');
    }
  };

  const handleTeacherLogout = () => {
    soundFX.playPop();
    setIsTeacherMode(false);
    setShowAllAnswers(false);
    setRevealedIds({});
    setShowTeacherModal(false);
  };

  const handleUpdateTeacherPin = (e: React.FormEvent) => {
    e.preventDefault();
    const nextPin = newPinInput.trim();
    if (nextPin.length < 4) {
      setPinError('PIN baru minimal 4 karakter.');
      setPinSavedMsg('');
      return;
    }
    setTeacherPin(nextPin);
    try {
      localStorage.setItem(TEACHER_PIN_STORAGE_KEY, nextPin);
    } catch {
      // ignore storage errors
    }
    setPinError('');
    setNewPinInput('');
    setPinSavedMsg('PIN Guru berhasil diperbarui.');
    soundFX.playTing();
  };

  const toggleRevealOne = (id: string) => {
    if (!isTeacherMode) {
      openTeacherModal();
      return;
    }
    soundFX.playPop();
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleTpShortInputChange = (itemId: string, blankIdx: number, value: string, totalBlanks: number) => {
    setTpShortAnswers((prev) => {
      const base = prev[itemId] ? [...prev[itemId]] : Array(totalBlanks).fill('');
      base[blankIdx] = value;
      return { ...prev, [itemId]: base };
    });
  };

  const appendSymbolToTpShort = (itemId: string, symbol: string, totalBlanks: number) => {
    const idx = Math.min(activeBlankIdxMap[itemId] ?? 0, Math.max(0, totalBlanks - 1));
    setTpShortAnswers((prev) => {
      const base = prev[itemId] ? [...prev[itemId]] : Array(totalBlanks).fill('');
      base[idx] = `${base[idx] ?? ''}${symbol}`;
      return { ...prev, [itemId]: base };
    });
  };

  const handleQuizShortInputChange = (uid: string, blankIdx: number, value: string, totalBlanks: number) => {
    setAnswers((prev) => {
      const base = prev[uid] ? [...prev[uid]] : Array(totalBlanks).fill('');
      base[blankIdx] = value;
      return { ...prev, [uid]: base };
    });
  };

  const appendSymbolToQuizShort = (uid: string, symbol: string, totalBlanks: number) => {
    const idx = Math.min(activeBlankIdxMap[uid] ?? 0, Math.max(0, totalBlanks - 1));
    setAnswers((prev) => {
      const base = prev[uid] ? [...prev[uid]] : Array(totalBlanks).fill('');
      base[idx] = `${base[idx] ?? ''}${symbol}`;
      return { ...prev, [uid]: base };
    });
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundFX.muted = next;
  };

  const enterFullscreen = useCallback(async () => {
    graceUntilRef.current = Date.now() + 900;
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
        wasFullscreenRef.current = true;
      }
    } catch {
      // Safely fallback if embedded iframe restricts fullscreen
    }
  }, []);

  const exitFullscreen = useCallback(() => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // ignore
    }
    wasFullscreenRef.current = false;
  }, []);

  const computeScore = useCallback(() => {
    let earned = 0;
    questions.forEach((q) => {
      const picked = answers[q.uid] ?? [];
      if (q.type === 'isian_singkat') {
        const evalRes = evaluateShortAnswer(picked, q.blanks ?? []);
        earned += evalRes.ratio;
      } else if (q.type === 'pg_kompleks') {
        const hasWrong = picked.some((id) => !q.correctOptionIds.includes(id));
        if (!hasWrong && picked.length > 0) {
          const correctHits = picked.filter((id) => q.correctOptionIds.includes(id)).length;
          earned += correctHits / q.correctOptionIds.length;
        }
      } else {
        if (picked.length === 1 && picked[0] === q.correctOptionIds[0]) {
          earned += 1;
        }
      }
    });
    const pct = questions.length > 0 ? Math.round((earned / questions.length) * 100) : 0;
    return {
      score: pct,
      earnedPoints: Number(earned.toFixed(2)),
    };
  }, [answers, questions]);

  const finishExam = useCallback(() => {
    exitFullscreen();
    setShowWarningModal(false);
    setQuizPhase('result');
  }, [exitFullscreen]);

  const buildCurrentRecord = useCallback(
    (statusOverride?: 'DISKUALIFIKASI', finalViolations?: number): StudentResultRecord => {
      const { score: finalScore, earnedPoints: finalEarned } = computeScore();
      const totalSeconds = questions.length * 2 * 60;
      const usedSec = Math.max(0, totalSeconds - secondsLeft);
      const now = new Date();
      const dateStr = new Intl.DateTimeFormat('id-ID', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }).format(now);

      const details: StudentQuestionDetail[] = questions.map((q, idx) => {
        const picked = answers[q.uid] ?? [];
        let pickedText = '(Kosong)';
        let correctText = '';
        let status: StudentQuestionDetail['status'] = 'Salah';

        if (q.type === 'isian_singkat') {
          const blanks = q.blanks ?? [];
          const evalRes = evaluateShortAnswer(picked, blanks);
          pickedText = !evalRes.anyFilled
            ? '(Kosong)'
            : blanks
                .map((b, bIdx) => {
                  const val = (picked[bIdx] ?? '').trim() || '-';
                  return b.label ? `${b.label}: ${val}` : val;
                })
                .join(' | ');
          correctText =
            q.answerKeyText ??
            blanks.map((b) => b.acceptedAnswers[0] ?? '').join(' | ');

          if (!evalRes.anyFilled) {
            status = 'Kosong';
          } else if (evalRes.correctCount === evalRes.totalBlanks) {
            status = 'Benar';
          } else if (evalRes.correctCount > 0) {
            status = 'Sebagian';
          } else {
            status = 'Salah';
          }
        } else {
          pickedText =
            picked.length === 0
              ? '(Kosong)'
              : picked.map((id) => q.options.find((o) => o.id === id)?.text ?? id).join(' | ');
          correctText = q.correctOptionIds
            .map((id) => q.options.find((o) => o.id === id)?.text ?? id)
            .join(' | ');

          if (picked.length === 0) {
            status = 'Kosong';
          } else if (q.type === 'pg_kompleks') {
            const hasWrong = picked.some((id) => !q.correctOptionIds.includes(id));
            if (!hasWrong) {
              status = picked.length === q.correctOptionIds.length ? 'Benar' : 'Sebagian';
            }
          } else if (picked[0] === q.correctOptionIds[0]) {
            status = 'Benar';
          }
        }

        const sourceLabel =
          q.source === 'pdf'
            ? 'Soal PDF'
            : q.source === 'tambahan'
            ? 'Tugas Tambahan'
            : 'Bonus';

        return {
          no: idx + 1,
          tpCode: q.tpCode,
          sourceLabel,
          topic: q.topic,
          prompt: q.prompt,
          studentAnswer: pickedText,
          correctAnswer: correctText,
          status,
        };
      });

      const computedStatus: StudentResultRecord['status'] =
        statusOverride ?? (finalScore >= KKM ? 'LULUS' : 'BELUM LULUS');

      return {
        id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
        timestampIso: now.toISOString(),
        dateFormatted: dateStr,
        studentName: studentName.trim(),
        presetTitle: getScopeLabel(quizScope),
        score: statusOverride ? 0 : finalScore,
        earnedPoints: statusOverride ? 0 : finalEarned,
        totalQuestions: questions.length,
        status: computedStatus,
        violations: finalViolations ?? violations,
        attemptCount,
        durationUsedSec: usedSec,
        details,
      };
    },
    [
      computeScore,
      questions,
      secondsLeft,
      answers,
      studentName,
      quizScope,
      violations,
      attemptCount,
    ]
  );

  // Audio & save record on result/disqualified
  useEffect(() => {
    if (section !== 'kuis') return;
    if (quizPhase === 'result') {
      const { score: finalScore } = computeScore();
      if (finalScore >= KKM) {
        soundFX.playVictoryFanfare();
      } else {
        soundFX.playSadTrombone();
      }
      if (!savedAttemptRef.current) {
        savedAttemptRef.current = true;
        const rec = buildCurrentRecord();
        setLatestRecord(rec);
        setResultHistory(saveResultToHistory(rec));
      }
    } else if (quizPhase === 'disqualified') {
      soundFX.playSadTrombone();
      if (!savedAttemptRef.current) {
        savedAttemptRef.current = true;
        const rec = buildCurrentRecord('DISKUALIFIKASI', Math.max(violations, MAX_VIOLATIONS + 1));
        setLatestRecord(rec);
        setResultHistory(saveResultToHistory(rec));
      }
    }
  }, [section, quizPhase, computeScore, buildCurrentRecord, violations]);

  // Countdown timer during exam
  useEffect(() => {
    if (section !== 'kuis' || quizPhase !== 'exam') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          finishExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [section, quizPhase, finishExam]);

  // Anti-cheat listeners (only active when playMode === 'ujian')
  const triggerViolation = useCallback(
    (reason: string) => {
      if (section !== 'kuis' || quizPhase !== 'exam' || playMode !== 'ujian') return;
      const now = Date.now();
      if (now < graceUntilRef.current) return;
      if (now - lastViolationAtRef.current < 1300) return;

      lastViolationAtRef.current = now;
      setViolations((prev) => {
        const next = prev + 1;
        if (next > MAX_VIOLATIONS) {
          exitFullscreen();
          setShowWarningModal(false);
          setQuizPhase('disqualified');
        } else {
          soundFX.playSiren();
          setWarningReason(reason);
          setShowWarningModal(true);
        }
        return next;
      });
    },
    [section, quizPhase, playMode, exitFullscreen]
  );

  useEffect(() => {
    if (section !== 'kuis' || quizPhase !== 'exam' || playMode !== 'ujian') return;

    const onVisibility = () => {
      if (document.hidden) {
        triggerViolation('Terdeteksi pindah tab atau membuka aplikasi lain.');
      }
    };
    const onBlur = () => {
      triggerViolation('Layar tugas kehilangan fokus.');
    };
    const onFullscreenChange = () => {
      if (document.fullscreenElement) {
        wasFullscreenRef.current = true;
      } else if (wasFullscreenRef.current) {
        triggerViolation('Kamu keluar dari mode Layar Penuh.');
      }
    };
    const onContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      triggerViolation('Klik kanan dinonaktifkan selama mode ujian fokus.');
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      const isForbiddenCombo =
        e.key === 'F12' ||
        ((e.ctrlKey || e.metaKey) && ['c', 'v', 'x', 'u', 's', 'p'].includes(key)) ||
        ((e.ctrlKey || e.metaKey) && e.shiftKey && ['i', 'j', 'c'].includes(key));

      if (isForbiddenCombo) {
        e.preventDefault();
        triggerViolation(`Pintasan tombol (${e.key.toUpperCase()}) tidak diizinkan saat ujian.`);
      }
    };

    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('blur', onBlur);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('contextmenu', onContextMenu);
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('blur', onBlur);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener('contextmenu', onContextMenu);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [section, quizPhase, playMode, triggerViolation]);

  const startQuiz = async (
    overrideScope?: QuizScopeId,
    overrideSource?: QuizSourceFilter,
    shuffleOnStart = false
  ) => {
    const scopeToUse = overrideScope ?? quizScope;
    const sourceToUse = overrideSource ?? sourceFilter;
    const trimmed = studentName.trim();
    const effectiveName = trimmed || 'Siswa Kelas 7';

    if (!trimmed && playMode === 'ujian' && !overrideScope) {
      setNameError('Masukkan nama lengkapmu dulu sebelum memulai mode ujian.');
      return;
    }

    setNameError('');
    if (!trimmed) setStudentName(effectiveName);
    if (overrideScope) setQuizScope(overrideScope);
    if (overrideSource) setSourceFilter(overrideSource);

    const prepared = prepareQuestions(scopeToUse, sourceToUse, shuffleOnStart);
    setQuestions(prepared);
    setCurrentIndex(0);
    setAnswers({});
    setCheckedQuestionIds({});
    setScratchpads((prev) => {
      const next = { ...prev };
      prepared.forEach((pq) => {
        delete next[pq.uid];
      });
      return next;
    });
    setViolations(0);
    setShowWarningModal(false);
    setViewingRecord(null);
    setLimitHint('');
    setSecondsLeft(prepared.length * 2 * 60);
    wasFullscreenRef.current = false;
    savedAttemptRef.current = false;
    setLatestRecord(null);
    soundFX.playPop();

    if (playMode === 'ujian') {
      await enterFullscreen();
    }
    setSection('kuis');
    setQuizPhase('exam');
  };

  const launchTpPractice = (tpId: TpId) => {
    setPlayMode('latihan');
    setQuizScope(tpId);
    setSourceFilter('tambahan_plus_bonus');
    startQuiz(tpId, 'tambahan_plus_bonus', false);
  };

  const handleRetryShuffled = async () => {
    setAttemptCount((c) => c + 1);
    await startQuiz(quizScope, sourceFilter, true);
  };

  const handleSelectOption = (q: ActiveQuestion, optionId: string) => {
    setLimitHint('');
    soundFX.playTing();
    setAnswers((prev) => {
      const current = prev[q.uid] ?? [];
      if (q.type === 'pg_kompleks') {
        if (current.includes(optionId)) {
          return { ...prev, [q.uid]: current.filter((x) => x !== optionId) };
        }
        if (current.length >= q.selectCount) {
          setLimitHint(
            `Soal ini meminta tepat ${q.selectCount} pilihan. Hapus salah satu pilihan dulu untuk mengganti.`
          );
          return prev;
        }
        return { ...prev, [q.uid]: [...current, optionId] };
      }
      return { ...prev, [q.uid]: [optionId] };
    });
  };

  const currentQuestion = questions[currentIndex];
  const isQuestionAnswered = useCallback(
    (q: ActiveQuestion) => {
      const arr = answers[q.uid] ?? [];
      if (q.type === 'isian_singkat') {
        return arr.some((v) => v.trim().length > 0);
      }
      return arr.length > 0;
    },
    [answers]
  );

  const answeredCount = useMemo(
    () => questions.filter((q) => isQuestionAnswered(q)).length,
    [questions, isQuestionAnswered]
  );

  const { score } = useMemo(() => computeScore(), [computeScore]);

  const formattedDate = useMemo(() => {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(new Date());
  }, []);

  const examMascotMood: MascotMood = showWarningModal
    ? 'panic'
    : answeredCount === questions.length
    ? 'excited'
    : 'happy';

  const examMascotCaption = showWarningModal
    ? 'Hoo! Balik ke layar penuh sekarang ya!'
    : currentQuestion?.type === 'isian_singkat'
    ? 'Tulis jawaban singkatmu di ruang yang tersedia. Pakai ruang coretan jika perlu!'
    : currentQuestion?.type === 'pg_kompleks'
    ? `Teliti ya, pilih tepat ${currentQuestion.selectCount} jawaban benar!`
    : answeredCount === questions.length
    ? 'Semua soal sudah terisi. Yuk periksa lagi sebelum dikumpulkan!'
    : 'Hitung perlahan dan teliti bersama Oli!';

  // Filtered questions in Materi & Tugas view
  const displayedPgList = useMemo(() => {
    if (bankFilter === 'tambahan') return selectedTp.extraObjective;
    if (bankFilter === 'pdf') return selectedTp.pdfObjective;
    return [...selectedTp.extraObjective, ...selectedTp.pdfObjective];
  }, [selectedTp, bankFilter]);

  const displayedEssayList = useMemo(() => {
    if (bankFilter === 'tambahan') return selectedTp.extraEssays;
    if (bankFilter === 'pdf') return selectedTp.pdfEssays;
    return [...selectedTp.extraEssays, ...selectedTp.pdfEssays];
  }, [selectedTp, bankFilter]);

  const isExamRunning = section === 'kuis' && quizPhase === 'exam';

  return (
    <div className="min-h-screen bg-[#F2F9FD] text-[#0B2545] flex flex-col">
      {/* ==================== TOP BAR (3-Zone Contract) ==================== */}
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-sky-200 px-4 sm:px-6 py-3">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-8">
          {/* Zone 1: Owl Icon + Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              if (!isExamRunning) {
                setSection('materi');
              }
            }}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer text-left"
          >
            <OwlIcon className="w-9 h-9 shrink-0" />
            <span className="font-display font-bold text-lg sm:text-xl text-[#082F49] whitespace-nowrap shrink-0">
              Matematika Kelas 7
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          {!isExamRunning && (
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
              <button
                type="button"
                onClick={() => {
                  soundFX.playPop();
                  setSection('materi');
                }}
                className={`whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
                  section === 'materi'
                    ? 'text-sky-700 border-sky-600'
                    : 'border-transparent hover:text-sky-700'
                }`}
              >
                Materi &amp; Tugas TP
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playPop();
                  setViewingRecord(null);
                  setQuizPhase('setup');
                  setSection('kuis');
                }}
                className={`whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
                  section === 'kuis'
                    ? 'text-sky-700 border-sky-600'
                    : 'border-transparent hover:text-sky-700'
                }`}
              >
                Kerjakan Tugas
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playPop();
                  setSection('rekap');
                }}
                className={`whitespace-nowrap shrink-0 pb-0.5 border-b-2 transition-colors cursor-pointer ${
                  section === 'rekap'
                    ? 'text-sky-700 border-sky-600'
                    : 'border-transparent hover:text-sky-700'
                }`}
              >
                Rekap Nilai ({resultHistory.length})
              </button>
            </nav>
          )}

          {/* Zone 3: Right Controls / Primary Action */}
          {isExamRunning ? (
            <div className="flex items-center gap-3 shrink-0">
              <div
                className={`flex items-center gap-1.5 font-mono-num font-semibold text-sm px-3 py-1.5 rounded-xl border ${
                  secondsLeft <= 180
                    ? 'bg-rose-50 border-rose-300 text-rose-700'
                    : 'bg-sky-50 border-sky-300 text-sky-900'
                }`}
              >
                <Clock className="w-4 h-4" />
                <span>{formatTimer(secondsLeft)}</span>
              </div>

              {playMode === 'ujian' && (
                <div className="hidden sm:flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 font-mono-num whitespace-nowrap">
                  <ShieldAlert className="w-4 h-4 text-amber-700" />
                  <span>Pelanggaran: {violations}/{MAX_VIOLATIONS}</span>
                </div>
              )}

              <button
                type="button"
                onClick={toggleMute}
                className="bouncy-btn p-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 cursor-pointer"
                aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
                title={muted ? 'Nyalakan suara' : 'Matikan suara'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={toggleMute}
                className="bouncy-btn p-2 rounded-xl bg-sky-50 border border-sky-200 text-sky-700 cursor-pointer"
                aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
                title={muted ? 'Nyalakan suara' : 'Matikan suara'}
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFX.playPop();
                  setViewingRecord(null);
                  setQuizPhase('setup');
                  setSection('kuis');
                }}
                className="bouncy-btn px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer"
              >
                Mulai Kuis TP
              </button>
            </div>
          )}
        </div>

        {/* Mobile navigation row */}
        {!isExamRunning && (
          <div className="md:hidden flex items-center gap-2 pt-2.5 mt-2.5 border-t border-sky-100 overflow-x-auto">
            <button
              type="button"
              onClick={() => setSection('materi')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                section === 'materi' ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-900'
              }`}
            >
              Materi &amp; Tugas TP
            </button>
            <button
              type="button"
              onClick={() => {
                setViewingRecord(null);
                setQuizPhase('setup');
                setSection('kuis');
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                section === 'kuis' ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-900'
              }`}
            >
              Kerjakan Tugas
            </button>
            <button
              type="button"
              onClick={() => setSection('rekap')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                section === 'rekap' ? 'bg-sky-600 text-white' : 'bg-sky-50 text-sky-900'
              }`}
            >
              Rekap Nilai ({resultHistory.length})
            </button>
          </div>
        )}
      </header>

      {/* ==================== MAIN BODY ==================== */}
      <main className="flex-1 px-4 sm:px-6 py-6 sm:py-8">
        <div className="max-w-6xl mx-auto">
          {/* ==================================================================== */}
          {/* SECTION 1: MATERI, TUGAS TAMBAHAN & KUNCI JAWABAN PER TP            */}
          {/* ==================================================================== */}
          {section === 'materi' && (
            <div className="animate-pop space-y-6">
              {/* Ocean Hero Banner */}
              <div className="no-print bg-gradient-to-br from-[#0C4A6E] via-[#0369A1] to-[#0284C7] text-white rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
                  <div className="space-y-2.5">
                    <div className="text-xs sm:text-sm font-semibold text-sky-100">
                      Matematika SMP Kelas 7 · Bab 1 Bilangan Bulat · Bab 2 Bilangan Rasional · Bab 3 Rasio
                    </div>
                    <h1 className="font-display text-2xl sm:text-4xl font-bold leading-tight text-white">
                      Materi Lengkap &amp; Tugas Tambahan Setiap TP
                    </h1>
                    <p className="text-sky-100 text-sm sm:text-base max-w-2xl leading-relaxed">
                      Pelajari ringkasan konsep tiap Tujuan Pembelajaran (TP 1.1 – TP 3.3), coba simulator interaktif,
                      lalu kerjakan Tugas Tambahan bersama Oli si Burung Hantu. Kunci jawaban &amp; pembahasan khusus Mode Guru.
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <Mascot
                      mood="excited"
                      size="md"
                      caption="Hoo! Pilih Bab & TP untuk mulai belajar!"
                    />
                  </div>
                </div>
              </div>

              {/* Bab & TP Navigation Controls */}
              <div className="no-print bg-white border border-sky-200 rounded-3xl p-4 sm:p-5 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                  {BAB_INFO.map((bab) => {
                    const active = selectedBab === bab.babNumber;
                    return (
                      <button
                        key={bab.babNumber}
                        type="button"
                        onClick={() => handleSelectBab(bab.babNumber)}
                        className={`text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? 'bg-sky-600 border-sky-700 text-white shadow-xs'
                            : 'bg-sky-50/60 border-sky-200 text-slate-800 hover:bg-sky-100/70'
                        }`}
                      >
                        <div className="font-display font-bold text-base">{bab.title}</div>
                        <div
                          className={`text-xs mt-0.5 line-clamp-2 ${
                            active ? 'text-sky-100' : 'text-slate-600'
                          }`}
                        >
                          {bab.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* TP Selector Buttons within Bab */}
                <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-sky-100">
                  <span className="text-xs font-bold text-slate-500 mr-1">Pilih TP:</span>
                  {tpsInBab.map((tp) => {
                    const active = tp.id === selectedTpId;
                    return (
                      <button
                        key={tp.id}
                        type="button"
                        onClick={() => {
                          soundFX.playPop();
                          setSelectedTpId(tp.id);
                          setRevealedIds({});
                        }}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-[#082F49] text-white'
                            : 'bg-sky-50 border border-sky-200 text-sky-900 hover:bg-sky-100'
                        }`}
                      >
                        {tp.code} · {tp.shortTitle}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Selected TP Header + Action Bar */}
              <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-8 space-y-6">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-sky-100">
                  <div className="space-y-1.5 max-w-2xl">
                    <div className="text-xs font-bold text-sky-700">
                      {selectedTp.babTitle} · {selectedTp.code}
                    </div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold text-[#082F49]">
                      {selectedTp.title}
                    </h2>
                  </div>

                  <div className="no-print flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => launchTpPractice(selectedTp.id)}
                      className="bouncy-btn px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <Play className="w-4 h-4" />
                      <span>Kerjakan Tugas {selectedTp.code}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        soundFX.playPop();
                        downloadTpWorksheetHTML(selectedTp, false);
                      }}
                      className="bouncy-btn px-3.5 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-4 h-4" />
                      <span>Unduh Lembar Tugas</span>
                    </button>
                    {isTeacherMode && (
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.playPop();
                          downloadTpWorksheetHTML(selectedTp, true);
                        }}
                        className="bouncy-btn px-3.5 py-2.5 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <FileText className="w-4 h-4" />
                        <span>Unduh Tugas + Kunci</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Part A: Ringkasan Materi & Contoh Soal */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="font-display font-bold text-lg text-[#082F49] flex items-center gap-2">
                      <BookOpen className="w-5 h-5 text-sky-600" />
                      <span>Ringkasan Materi {selectedTp.code}</span>
                    </h3>

                    <ul className="space-y-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                      {selectedTp.material.summaryPoints.map((pt, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="font-mono-num text-xs font-bold text-sky-700 mt-1 shrink-0">
                            0{i + 1}.
                          </span>
                          <span>
                            <MathText text={pt} />
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      {selectedTp.material.keyFormulas.map((f, idx) => (
                        <div
                          key={idx}
                          className="bg-sky-50/70 border border-sky-200 rounded-2xl p-3.5 space-y-1"
                        >
                          <div className="text-xs font-bold text-sky-800">{f.label}</div>
                          <div className="font-mono-num text-xs sm:text-sm font-semibold text-[#082F49]">
                            {f.formula}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 space-y-4">
                    <div className="bg-sky-50/50 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-3">
                      <div className="text-xs font-bold text-sky-800">Contoh Soal &amp; Langkah Penyelesaian</div>
                      <div className="text-sm font-semibold text-[#082F49]">
                        <MathText text={selectedTp.material.workedExample.question} />
                      </div>
                      <ol className="space-y-1.5 text-xs sm:text-sm text-slate-700 list-decimal pl-4">
                        {selectedTp.material.workedExample.steps.map((step, idx) => (
                          <li key={idx}>
                            <MathText text={step} />
                          </li>
                        ))}
                      </ol>
                      <div className="pt-2 border-t border-sky-200 text-xs sm:text-sm font-bold text-teal-800">
                        Jawaban: <MathText text={selectedTp.material.workedExample.answer} />
                      </div>
                    </div>

                    <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
                      <Lightbulb className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                      <div className="text-xs sm:text-sm text-amber-950 leading-relaxed">
                        <strong>Tips Burung Hantu:</strong> {selectedTp.material.owlTip}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Interactive Concept Simulator */}
                <div className="no-print">
                  <TpVisualExplorer babNumber={selectedTp.babNumber} />
                </div>

                {/* Part B: Bank Soal Tugas Tambahan & Soal Resmi PDF */}
                <div className="pt-4 border-t border-sky-100 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-display font-bold text-xl text-[#082F49]">
                        Daftar Soal Tugas Tambahan &amp; Soal Resmi PDF ({selectedTp.code})
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        Tersedia 5 soal Tugas Tambahan baru dan 5 soal asli PDF (Pilihan Ganda &amp; Isian Singkat) lengkap dengan ruang menjawab. Kunci jawaban &amp; pembahasan khusus Mode Guru.
                      </p>
                    </div>

                    <div className="no-print flex flex-wrap items-center gap-2">
                      <div className="flex items-center gap-1 p-1 bg-sky-50 border border-sky-200 rounded-xl text-xs">
                        <button
                          type="button"
                          onClick={() => setBankFilter('tambahan')}
                          className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer whitespace-nowrap ${
                            bankFilter === 'tambahan'
                              ? 'bg-sky-600 text-white'
                              : 'text-slate-700 hover:text-sky-900'
                          }`}
                        >
                          Tugas Tambahan (5)
                        </button>
                        <button
                          type="button"
                          onClick={() => setBankFilter('pdf')}
                          className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer whitespace-nowrap ${
                            bankFilter === 'pdf'
                              ? 'bg-sky-600 text-white'
                              : 'text-slate-700 hover:text-sky-900'
                          }`}
                        >
                          Soal Resmi PDF (5)
                        </button>
                        <button
                          type="button"
                          onClick={() => setBankFilter('semua')}
                          className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer whitespace-nowrap ${
                            bankFilter === 'semua'
                              ? 'bg-sky-600 text-white'
                              : 'text-slate-700 hover:text-sky-900'
                          }`}
                        >
                          Semua (10)
                        </button>
                      </div>

                      {isTeacherMode ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              soundFX.playPop();
                              setShowAllAnswers((v) => !v);
                            }}
                            className={`bouncy-btn px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border cursor-pointer whitespace-nowrap ${
                              showAllAnswers
                                ? 'bg-teal-600 border-teal-700 text-white'
                                : 'bg-white border-sky-200 text-sky-900 hover:bg-sky-50'
                            }`}
                          >
                            {showAllAnswers ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            <span>{showAllAnswers ? 'Sembunyikan Semua Kunci' : 'Tampilkan Semua Kunci'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={openTeacherModal}
                            className="bouncy-btn px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border border-teal-300 bg-teal-50 text-teal-900 hover:bg-teal-100 cursor-pointer whitespace-nowrap"
                          >
                            <Unlock className="w-4 h-4" />
                            <span>Mode Guru Aktif</span>
                          </button>
                        </>
                      ) : (
                        <button
                          type="button"
                          onClick={openTeacherModal}
                          className="bouncy-btn px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 border border-sky-300 bg-sky-50 text-sky-900 hover:bg-sky-100 cursor-pointer whitespace-nowrap"
                        >
                          <Lock className="w-4 h-4" />
                          <span>Masuk Mode Guru (Kunci)</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* A. Pilihan Ganda */}
                  <div className="space-y-3">
                    <h4 className="font-display font-bold text-base text-sky-900">
                      A. Pilihan Ganda ({displayedPgList.length} Soal)
                    </h4>
                    <div className="space-y-3">
                      {displayedPgList.map((q, idx) => {
                        const isRevealed = isTeacherMode && (showAllAnswers || !!revealedIds[q.uid]);
                        return (
                          <div
                            key={q.uid}
                            className="bg-sky-50/40 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                              <span className="font-semibold text-sky-800">
                                Soal {idx + 1} · {q.numberLabel} · {q.topic}
                              </span>
                              {isTeacherMode ? (
                                <button
                                  type="button"
                                  onClick={() => toggleRevealOne(q.uid)}
                                  className="no-print text-xs font-bold text-sky-700 hover:underline cursor-pointer"
                                >
                                  {isRevealed ? 'Tutup Kunci & Pembahasan' : 'Lihat Kunci & Pembahasan'}
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={openTeacherModal}
                                  className="no-print text-xs font-medium text-slate-400 hover:text-sky-700 inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Lock className="w-3.5 h-3.5" />
                                  <span>Kunci Khusus Guru</span>
                                </button>
                              )}
                            </div>

                            <div className="text-sm sm:text-base font-semibold text-[#082F49]">
                              <MathText text={q.prompt} />
                            </div>

                            {q.graph && <MathGraph spec={q.graph} />}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
                              {q.options.map((opt) => {
                                const isCorrect = isRevealed && q.correctOptionIds.includes(opt.id);
                                return (
                                  <div
                                    key={opt.id}
                                    className={`px-3.5 py-2 rounded-xl border flex items-center gap-2 ${
                                      isCorrect
                                        ? 'bg-teal-50 border-teal-400 text-teal-950 font-semibold'
                                        : 'bg-white border-sky-100 text-slate-700'
                                    }`}
                                  >
                                    <span className="font-mono-num font-bold text-sky-800">{opt.id}.</span>
                                    <span>
                                      <MathText text={opt.text} />
                                    </span>
                                  </div>
                                );
                              })}
                            </div>

                            {isRevealed && (
                              <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-3.5 text-xs sm:text-sm text-teal-950 space-y-1">
                                <div className="font-bold">
                                  Kunci Jawaban: {q.correctOptionIds.join(', ')}
                                </div>
                                <div>
                                  <strong>Pembahasan:</strong> <MathText text={q.explanation} />
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* B. Isian Singkat */}
                  <div className="space-y-3">
                    <h4 className="font-display font-bold text-base text-sky-900">
                      B. Soal Isian Singkat ({displayedEssayList.length} Soal)
                    </h4>
                    <div className="space-y-3">
                      {displayedEssayList.map((e, idx) => {
                        const isRevealed = isTeacherMode && (showAllAnswers || !!revealedIds[e.id]);
                        const userVals = tpShortAnswers[e.id] ?? [];
                        const isShortChecked = !!tpShortChecked[e.id];
                        const evalRes = evaluateShortAnswer(userVals, e.blanks);

                        return (
                          <div
                            key={e.id}
                            className="bg-sky-50/40 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-3"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                              <span className="font-semibold text-sky-800">
                                Isian Singkat {idx + 1} · {e.source === 'pdf' ? 'Soal Resmi PDF' : 'Tugas Tambahan'} (No. {e.number})
                              </span>
                              {isTeacherMode ? (
                                <button
                                  type="button"
                                  onClick={() => toggleRevealOne(e.id)}
                                  className="no-print text-xs font-bold text-sky-700 hover:underline cursor-pointer"
                                >
                                  {isRevealed ? 'Tutup Kunci & Langkah' : 'Lihat Kunci & Langkah'}
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={openTeacherModal}
                                  className="no-print text-xs font-medium text-slate-400 hover:text-sky-700 inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Lock className="w-3.5 h-3.5" />
                                  <span>Kunci Khusus Guru</span>
                                </button>
                              )}
                            </div>

                            <div className="text-sm sm:text-base font-semibold text-[#082F49]">
                              <MathText text={e.prompt} />
                            </div>

                            {e.graph && <MathGraph spec={e.graph} />}

                            {/* Ruang Menjawab Isian Singkat */}
                            <div className="bg-white border border-sky-200 rounded-2xl p-3.5 sm:p-4 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold text-sky-800 inline-flex items-center gap-1.5">
                                  <PenLine className="w-3.5 h-3.5" />
                                  <span>Ruang Menjawab</span>
                                </span>
                                <div className="no-print flex flex-wrap items-center gap-1">
                                  <span className="text-[11px] text-slate-400 mr-1">Simbol:</span>
                                  {MATH_HELPER_SYMBOLS.map((sym) => (
                                    <button
                                      key={sym}
                                      type="button"
                                      onClick={() =>
                                        appendSymbolToTpShort(e.id, sym, e.blanks.length)
                                      }
                                      className="px-2 py-0.5 rounded-lg border border-sky-200 bg-sky-50 hover:bg-sky-100 text-xs font-mono-num font-bold text-sky-900 cursor-pointer"
                                      title={`Sisipkan ${sym}`}
                                    >
                                      {sym}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div
                                className={`grid gap-2.5 ${
                                  e.blanks.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                                }`}
                              >
                                {e.blanks.map((blank, bIdx) => {
                                  const val = userVals[bIdx] ?? '';
                                  const ok = evalRes.perBlankOk[bIdx];
                                  const inputTone = !isShortChecked
                                    ? 'border-sky-200 bg-sky-50/40 focus:bg-white focus:border-sky-500'
                                    : ok
                                    ? 'border-teal-400 bg-teal-50/70 text-teal-950'
                                    : 'border-rose-400 bg-rose-50/70 text-rose-950';

                                  return (
                                    <div key={bIdx} className="space-y-1">
                                      {blank.label && (
                                        <label className="block text-xs font-bold text-slate-600">
                                          {blank.label}
                                        </label>
                                      )}
                                      <div className="flex items-center gap-2">
                                        <input
                                          type="text"
                                          value={val}
                                          onFocus={() =>
                                            setActiveBlankIdxMap((prev) => ({
                                              ...prev,
                                              [e.id]: bIdx,
                                            }))
                                          }
                                          onChange={(ev) =>
                                            handleTpShortInputChange(
                                              e.id,
                                              bIdx,
                                              ev.target.value,
                                              e.blanks.length
                                            )
                                          }
                                          placeholder={blank.placeholder}
                                          className={`w-full px-3.5 py-2.5 rounded-xl border text-sm font-mono-num font-medium focus:outline-none transition-colors ${inputTone}`}
                                        />
                                        {blank.unit && (
                                          <span className="text-xs font-bold text-slate-600 shrink-0">
                                            {blank.unit}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>

                              <div className="no-print space-y-1.5 pt-1 border-t border-sky-100">
                                <label className="block text-[11px] font-bold text-slate-500">
                                  Ruang Coretan / Cara Hitung (opsional)
                                </label>
                                <textarea
                                  rows={2}
                                  value={scratchpads[e.id] ?? ''}
                                  onChange={(ev) =>
                                    setScratchpads((prev) => ({
                                      ...prev,
                                      [e.id]: ev.target.value,
                                    }))
                                  }
                                  placeholder="Tulis langkah hitung atau coretanmu di sini..."
                                  className="w-full px-3 py-2 rounded-xl border border-sky-100 bg-sky-50/30 focus:bg-white focus:border-sky-400 focus:outline-none text-xs text-slate-700 resize-y"
                                />
                              </div>

                              <div className="no-print flex flex-wrap items-center justify-between gap-2 pt-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    soundFX.playPop();
                                    setTpShortChecked((prev) => ({
                                      ...prev,
                                      [e.id]: true,
                                    }));
                                  }}
                                  className="bouncy-btn px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer"
                                >
                                  Periksa Jawaban
                                </button>

                                {isShortChecked && (
                                  <span
                                    className={`text-xs font-bold ${
                                      !evalRes.anyFilled
                                        ? 'text-slate-500'
                                        : evalRes.correctCount === evalRes.totalBlanks
                                        ? 'text-teal-700'
                                        : evalRes.correctCount > 0
                                        ? 'text-amber-700'
                                        : 'text-rose-700'
                                    }`}
                                  >
                                    {!evalRes.anyFilled
                                      ? 'Isi jawaban terlebih dahulu.'
                                      : evalRes.correctCount === evalRes.totalBlanks
                                      ? 'Jawaban kamu tepat semua!'
                                      : evalRes.correctCount > 0
                                      ? `Sebagian benar (${evalRes.correctCount}/${evalRes.totalBlanks}). Periksa kotak merah.`
                                      : 'Belum tepat, coba cek lagi hitunganmu.'}
                                  </span>
                                )}
                              </div>
                            </div>

                            {isRevealed && (
                              <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-3.5 text-xs sm:text-sm text-teal-950 space-y-2">
                                <div className="font-bold">
                                  Kunci Jawaban: <MathText text={e.answerKey} />
                                </div>
                                <div className="space-y-1">
                                  <div className="font-semibold">Langkah Penyelesaian:</div>
                                  <ul className="list-disc pl-5 space-y-1">
                                    {e.explanation.map((line, lIdx) => (
                                      <li key={lIdx}>
                                        <MathText text={line} />
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================================================================== */}
          {/* SECTION 2: KERJAKAN TUGAS / KUIS INTERAKTIF                          */}
          {/* ==================================================================== */}
          {section === 'kuis' && (
            <>
              {/* SETUP PHASE */}
              {quizPhase === 'setup' && (
                <div className="animate-pop space-y-6">
                  <div className="bg-gradient-to-br from-[#0C4A6E] to-[#0284C7] text-white rounded-3xl p-6 sm:p-8 shadow-sm">
                    <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
                      <div className="space-y-2">
                        <div className="text-xs sm:text-sm font-semibold text-sky-100">
                          Evaluasi Mandiri &amp; Ujian Tugas Tambahan Kelas 7
                        </div>
                        <h1 className="font-display text-2xl sm:text-4xl font-bold text-white">
                          Kerjakan Tugas Tambahan Matematika Kelas 7
                        </h1>
                        <p className="text-sky-100 text-sm sm:text-base max-w-2xl leading-relaxed">
                          Pilih Tujuan Pembelajaran (TP 1.1 – TP 3.3) atau paket per Bab. Tersedia mode latihan
                          santai dengan cek ketepatan pilihan, maupun mode ujian fokus dengan sertifikat KKM {KKM}.
                        </p>
                      </div>
                      <div className="flex justify-center">
                        <Mascot
                          mood="happy"
                          size="md"
                          caption="Siap berhitung? Oli siap menilai pekerjaanmu!"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    <div className="lg:col-span-7 bg-white border border-sky-200 rounded-3xl p-6 space-y-6">
                      <div>
                        <label
                          htmlFor="student-name"
                          className="block font-display font-bold text-base text-[#082F49] mb-2"
                        >
                          1. Nama Lengkap Siswa
                        </label>
                        <input
                          id="student-name"
                          type="text"
                          value={studentName}
                          onChange={(e) => {
                            setStudentName(e.target.value);
                            if (nameError) setNameError('');
                          }}
                          placeholder="Contoh: Naufal Ramadhan / Aisyah Putri"
                          className="w-full px-4 py-3 rounded-2xl border border-sky-200 bg-sky-50/40 focus:bg-white focus:border-sky-500 focus:outline-none text-slate-900 font-medium transition-colors"
                        />
                        {nameError && (
                          <p className="mt-2 text-xs font-bold text-rose-600">{nameError}</p>
                        )}
                      </div>

                      <div>
                        <div className="font-display font-bold text-base text-[#082F49] mb-2">
                          2. Pilih Materi TP atau Paket Bab
                        </div>

                        <div className="space-y-3">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {TP_UNITS.map((tp) => {
                              const active = quizScope === tp.id;
                              return (
                                <button
                                  key={tp.id}
                                  type="button"
                                  onClick={() => {
                                    soundFX.playPop();
                                    setQuizScope(tp.id);
                                  }}
                                  className={`text-left p-3 rounded-2xl border transition-all cursor-pointer ${
                                    active
                                      ? 'bg-sky-600 border-sky-700 text-white'
                                      : 'bg-sky-50/50 border-sky-200 text-slate-800 hover:bg-sky-100/70'
                                  }`}
                                >
                                  <div className="font-bold text-xs sm:text-sm">
                                    {tp.code} · {tp.shortTitle}
                                  </div>
                                  <div
                                    className={`text-[11px] mt-0.5 ${
                                      active ? 'text-sky-100' : 'text-slate-500'
                                    }`}
                                  >
                                    {tp.babTitle}
                                  </div>
                                </button>
                              );
                            })}
                          </div>

                          <div className="pt-2 border-t border-sky-100 grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {(
                              [
                                { id: 'bab_1_all', label: 'Paket Bab 1 · Bilangan Bulat (4 TP)' },
                                { id: 'bab_2_all', label: 'Paket Bab 2 · Bilangan Rasional (4 TP)' },
                                { id: 'bab_3_all', label: 'Paket Bab 3 · Rasio (3 TP)' },
                                { id: 'kelas7_gabungan', label: 'Paket Komplit Semua TP Kelas 7' },
                              ] as { id: QuizScopeId; label: string }[]
                            ).map((pkg) => {
                              const active = quizScope === pkg.id;
                              return (
                                <button
                                  key={pkg.id}
                                  type="button"
                                  onClick={() => {
                                    soundFX.playPop();
                                    setQuizScope(pkg.id);
                                  }}
                                  className={`text-left p-3 rounded-2xl border text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                                    active
                                      ? 'bg-[#082F49] border-[#082F49] text-white'
                                      : 'bg-white border-sky-200 text-sky-900 hover:bg-sky-50'
                                  }`}
                                >
                                  {pkg.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <div className="font-display font-bold text-sm text-[#082F49] mb-2">
                            3. Sumber Soal
                          </div>
                          <div className="space-y-2">
                            <button
                              type="button"
                              onClick={() => setSourceFilter('tambahan_plus_bonus')}
                              className={`w-full text-left p-3 rounded-xl border text-xs font-bold cursor-pointer ${
                                sourceFilter === 'tambahan_plus_bonus'
                                  ? 'bg-sky-100 border-sky-500 text-sky-950'
                                  : 'bg-white border-sky-200 text-slate-600'
                              }`}
                            >
                              Tugas Tambahan Baru + Isian + Bonus (7 soal/TP)
                            </button>
                            <button
                              type="button"
                              onClick={() => setSourceFilter('semua_termasuk_pdf')}
                              className={`w-full text-left p-3 rounded-xl border text-xs font-bold cursor-pointer ${
                                sourceFilter === 'semua_termasuk_pdf'
                                  ? 'bg-sky-100 border-sky-500 text-sky-950'
                                  : 'bg-white border-sky-200 text-slate-600'
                              }`}
                            >
                              Gabungan Soal PDF + Tugas Tambahan + Isian (12 soal/TP)
                            </button>
                          </div>
                        </div>

                        <div>
                          <div className="font-display font-bold text-sm text-[#082F49] mb-2">
                            4. Mode Pengerjaan
                          </div>
                          <div className="space-y-2">
                            <button
                              type="button"
                              onClick={() => setPlayMode('latihan')}
                              className={`w-full text-left p-3 rounded-xl border text-xs font-bold cursor-pointer ${
                                playMode === 'latihan'
                                  ? 'bg-teal-50 border-teal-500 text-teal-950'
                                  : 'bg-white border-sky-200 text-slate-600'
                              }`}
                            >
                              Mode Latihan (Bebas &amp; Cek Ketepatan Pilihan)
                            </button>
                            <button
                              type="button"
                              onClick={() => setPlayMode('ujian')}
                              className={`w-full text-left p-3 rounded-xl border text-xs font-bold cursor-pointer ${
                                playMode === 'ujian'
                                  ? 'bg-amber-50 border-amber-500 text-amber-950'
                                  : 'bg-white border-sky-200 text-slate-600'
                              }`}
                            >
                              Mode Ujian Fokus (Fullscreen &amp; Anti-Nyontek)
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => startQuiz(undefined, undefined, false)}
                        className="bouncy-btn w-full py-4 px-6 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-lg flex items-center justify-center gap-2 cursor-pointer"
                      >
                        {playMode === 'ujian' ? (
                          <Maximize2 className="w-5 h-5" />
                        ) : (
                          <Play className="w-5 h-5" />
                        )}
                        <span>
                          Mulai {getScopeLabel(quizScope)} (
                          {getQuizQuestions(quizScope, sourceFilter).length} Soal)
                        </span>
                      </button>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                      <div className="bg-white border border-sky-200 rounded-3xl p-5 space-y-3">
                        <h2 className="font-display font-bold text-lg text-[#082F49]">
                          Panduan Penilaian Kelas 7
                        </h2>
                        <ul className="space-y-2 text-sm text-slate-700">
                          <li>• Setiap TP berisi soal Pilihan Ganda, Isian Singkat (dilengkapi ruang menjawab), Benar/Salah, dan Pilihan Ganda Kompleks.</li>
                          <li>• Target ketuntasan (KKM) adalah <strong>{KKM}</strong>.</li>
                          <li>• Pada <strong>Mode Latihan</strong>, kamu bisa menekan tombol <em>Periksa Pilihan Saya</em> untuk mengecek apakah jawabanmu sudah tepat (kunci &amp; pembahasan khusus Mode Guru).</li>
                          <li>• Pada <strong>Mode Ujian Fokus</strong>, layar otomatis masuk Fullscreen dengan batas maksimal 3 kali pelanggaran keluar tab.</li>
                        </ul>
                      </div>

                      <div className="bg-sky-50 border border-sky-200 rounded-3xl p-5 space-y-2">
                        <h2 className="font-display font-bold text-base text-[#082F49]">
                          Paket Terpilih Saat Ini
                        </h2>
                        <div className="text-sm font-bold text-sky-800">{getScopeLabel(quizScope)}</div>
                        <div className="text-xs text-slate-600 font-mono-num">
                          Jumlah Soal: {getQuizQuestions(quizScope, sourceFilter).length} Soal · Estimasi Waktu:{' '}
                          {getQuizQuestions(quizScope, sourceFilter).length * 2} Menit
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* EXAM / PRACTICE PHASE */}
              {quizPhase === 'exam' && currentQuestion && (
                <div className="animate-pop grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  <div className="lg:col-span-8 bg-white border border-sky-200 rounded-3xl p-5 sm:p-7 space-y-6">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-sky-100">
                      <div className="text-xs sm:text-sm font-bold text-slate-500">
                        <span>
                          Soal {currentIndex + 1} dari {questions.length}
                        </span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-sky-700">{currentQuestion.tpCode}</span>
                        <span className="mx-2" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-teal-700">{currentQuestion.topic}</span>
                      </div>
                      <div className="text-xs font-bold text-slate-600">
                        {currentQuestion.type === 'isian_singkat'
                          ? `Isian Singkat (${(currentQuestion.blanks ?? []).length} isian)`
                          : currentQuestion.type === 'pg_kompleks'
                          ? `PG Kompleks (${(answers[currentQuestion.uid] ?? []).length}/${currentQuestion.selectCount})`
                          : currentQuestion.type === 'benar_salah'
                          ? 'Benar / Salah'
                          : 'Pilihan Ganda'}
                      </div>
                    </div>

                    <div className="text-base sm:text-lg font-semibold text-[#082F49] leading-relaxed select-none">
                      <MathText text={currentQuestion.prompt} />
                    </div>

                    {currentQuestion.graph && (
                      <div className="py-1">
                        <MathGraph spec={currentQuestion.graph} />
                      </div>
                    )}

                    {limitHint && (
                      <div className="bg-amber-50 border border-amber-300 rounded-2xl px-4 py-2.5 text-xs sm:text-sm font-bold text-amber-900">
                        {limitHint}
                      </div>
                    )}

                    {currentQuestion.type === 'isian_singkat' ? (
                      (() => {
                        const blanks = currentQuestion.blanks ?? [];
                        const userVals = answers[currentQuestion.uid] ?? [];
                        const isChecked = !!checkedQuestionIds[currentQuestion.uid];
                        const evalRes = evaluateShortAnswer(userVals, blanks);

                        return (
                          <div className="bg-sky-50/50 border border-sky-200 rounded-2xl p-4 sm:p-5 space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="text-xs sm:text-sm font-bold text-sky-900 inline-flex items-center gap-1.5">
                                <PenLine className="w-4 h-4 text-sky-600" />
                                <span>Ruang Menjawab Isian Singkat</span>
                              </span>
                              <div className="flex flex-wrap items-center gap-1">
                                <span className="text-[11px] text-slate-500 mr-1">Simbol bantu:</span>
                                {MATH_HELPER_SYMBOLS.map((sym) => (
                                  <button
                                    key={sym}
                                    type="button"
                                    onClick={() =>
                                      appendSymbolToQuizShort(
                                        currentQuestion.uid,
                                        sym,
                                        blanks.length
                                      )
                                    }
                                    className="px-2.5 py-1 rounded-lg border border-sky-200 bg-white hover:bg-sky-100 text-xs font-mono-num font-bold text-sky-900 cursor-pointer"
                                    title={`Sisipkan ${sym}`}
                                  >
                                    {sym}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div
                              className={`grid gap-3 ${
                                blanks.length > 1 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
                              }`}
                            >
                              {blanks.map((blank, bIdx) => {
                                const val = userVals[bIdx] ?? '';
                                const ok = evalRes.perBlankOk[bIdx];
                                const tone = !isChecked
                                  ? 'border-sky-300 bg-white focus:border-sky-600'
                                  : ok
                                  ? 'border-teal-500 bg-teal-50/80 text-teal-950'
                                  : 'border-rose-400 bg-rose-50/80 text-rose-950';

                                return (
                                  <div key={bIdx} className="space-y-1.5">
                                    {blank.label && (
                                      <label className="block text-xs font-bold text-[#082F49]">
                                        {blank.label}
                                      </label>
                                    )}
                                    <div className="flex items-center gap-2">
                                      <input
                                        type="text"
                                        value={val}
                                        onFocus={() =>
                                          setActiveBlankIdxMap((prev) => ({
                                            ...prev,
                                            [currentQuestion.uid]: bIdx,
                                          }))
                                        }
                                        onChange={(ev) =>
                                          handleQuizShortInputChange(
                                            currentQuestion.uid,
                                            bIdx,
                                            ev.target.value,
                                            blanks.length
                                          )
                                        }
                                        placeholder={blank.placeholder}
                                        className={`w-full px-4 py-3 rounded-xl border text-sm sm:text-base font-mono-num font-semibold focus:outline-none transition-colors ${tone}`}
                                      />
                                      {blank.unit && (
                                        <span className="text-xs sm:text-sm font-bold text-slate-600 shrink-0">
                                          {blank.unit}
                                        </span>
                                      )}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>

                            <div className="space-y-1.5 pt-2 border-t border-sky-200/70">
                              <label className="block text-xs font-bold text-slate-600">
                                Ruang Coretan / Langkah Hitung (opsional, tidak memengaruhi nilai)
                              </label>
                              <textarea
                                rows={3}
                                value={scratchpads[currentQuestion.uid] ?? ''}
                                onChange={(ev) =>
                                  setScratchpads((prev) => ({
                                    ...prev,
                                    [currentQuestion.uid]: ev.target.value,
                                  }))
                                }
                                placeholder="Tuliskan langkah penyelesaian atau coretanmu di ruang ini..."
                                className="w-full px-3.5 py-2.5 rounded-xl border border-sky-200 bg-white focus:border-sky-500 focus:outline-none text-xs sm:text-sm text-slate-700 resize-y"
                              />
                            </div>
                          </div>
                        );
                      })()
                    ) : (
                      <div className="space-y-3">
                        {currentQuestion.shuffledOptions.map((opt, idx) => {
                          const selectedIds = answers[currentQuestion.uid] ?? [];
                          const isSelected = selectedIds.includes(opt.id);
                          const isChecked = !!checkedQuestionIds[currentQuestion.uid];
                          const isCorrectOpt = currentQuestion.correctOptionIds.includes(opt.id);
                          const letter = OPTION_LETTERS[idx] ?? opt.id;

                          let cardTone =
                            'bg-sky-50/40 hover:bg-sky-100/60 border-sky-200 text-slate-800';
                          if (isChecked) {
                            if (isTeacherMode) {
                              if (isCorrectOpt) {
                                cardTone = 'bg-teal-50 border-teal-500 text-teal-950';
                              } else if (isSelected && !isCorrectOpt) {
                                cardTone = 'bg-rose-50 border-rose-400 text-rose-900';
                              }
                            } else if (isSelected) {
                              cardTone = isCorrectOpt
                                ? 'bg-teal-50 border-teal-500 text-teal-950'
                                : 'bg-rose-50 border-rose-400 text-rose-900';
                            }
                          } else if (isSelected) {
                            cardTone = 'bg-sky-100 border-sky-500 text-[#082F49]';
                          }

                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() => handleSelectOption(currentQuestion, opt.id)}
                              className={`bouncy-btn w-full text-left p-4 rounded-2xl border flex items-center gap-3.5 cursor-pointer select-none ${cardTone}`}
                            >
                              <span
                                className={`w-9 h-9 rounded-xl font-display font-bold text-sm flex items-center justify-center shrink-0 border ${
                                  isSelected
                                    ? 'bg-sky-600 border-sky-700 text-white'
                                    : 'bg-white border-sky-200 text-sky-900'
                                }`}
                              >
                                {letter}
                              </span>
                              <span className="text-sm sm:text-base font-medium flex-1">
                                <MathText text={opt.text} />
                              </span>
                              {currentQuestion.type === 'pg_kompleks' && (
                                <span
                                  className={`w-5 h-5 rounded-md border flex items-center justify-center text-xs font-bold shrink-0 ${
                                    isSelected
                                      ? 'bg-sky-600 border-sky-700 text-white'
                                      : 'bg-white border-sky-300'
                                  }`}
                                >
                                  {isSelected ? '✓' : ''}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}

                    {/* Instant Check in Practice Mode */}
                    {playMode === 'latihan' &&
                      (() => {
                        const selectedNow = answers[currentQuestion.uid] ?? [];
                        const isCheckedNow = !!checkedQuestionIds[currentQuestion.uid];
                        const shortEval =
                          currentQuestion.type === 'isian_singkat'
                            ? evaluateShortAnswer(selectedNow, currentQuestion.blanks ?? [])
                            : null;

                        const hasWrongNow =
                          currentQuestion.type !== 'isian_singkat' &&
                          selectedNow.some(
                            (id) => !currentQuestion.correctOptionIds.includes(id)
                          );
                        const isEmptyNow = shortEval
                          ? !shortEval.anyFilled
                          : selectedNow.length === 0;
                        const isExactRight = shortEval
                          ? shortEval.correctCount === shortEval.totalBlanks &&
                            shortEval.totalBlanks > 0
                          : selectedNow.length === currentQuestion.correctOptionIds.length &&
                            !hasWrongNow;
                        const isPartialRight = shortEval
                          ? shortEval.correctCount > 0 &&
                            shortEval.correctCount < shortEval.totalBlanks
                          : selectedNow.length > 0 &&
                            !hasWrongNow &&
                            selectedNow.length < currentQuestion.correctOptionIds.length;

                        return (
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  soundFX.playPop();
                                  setCheckedQuestionIds((prev) => ({
                                    ...prev,
                                    [currentQuestion.uid]: !prev[currentQuestion.uid],
                                  }));
                                }}
                                className="bouncy-btn px-4 py-2 rounded-xl bg-teal-50 hover:bg-teal-100 border border-teal-300 text-teal-900 text-xs sm:text-sm font-bold cursor-pointer"
                              >
                                {isCheckedNow
                                  ? isTeacherMode
                                    ? 'Sembunyikan Pembahasan'
                                    : 'Sembunyikan Status'
                                  : isTeacherMode
                                  ? 'Cek Jawaban & Pembahasan'
                                  : currentQuestion.type === 'isian_singkat'
                                  ? 'Periksa Jawaban Saya'
                                  : 'Periksa Pilihan Saya'}
                              </button>
                              {!isTeacherMode && (
                                <button
                                  type="button"
                                  onClick={openTeacherModal}
                                  className="text-xs font-medium text-slate-400 hover:text-sky-700 inline-flex items-center gap-1 cursor-pointer"
                                >
                                  <Lock className="w-3.5 h-3.5" />
                                  <span>Kunci &amp; Pembahasan Khusus Guru</span>
                                </button>
                              )}
                            </div>

                            {isCheckedNow &&
                              (isTeacherMode ? (
                                <div className="bg-teal-50/80 border border-teal-200 rounded-2xl p-4 text-xs sm:text-sm text-teal-950 space-y-1">
                                  <div className="font-bold">
                                    Kunci Benar:{' '}
                                    {currentQuestion.type === 'isian_singkat' ? (
                                      <MathText text={currentQuestion.answerKeyText ?? ''} />
                                    ) : (
                                      currentQuestion.correctOptionIds
                                        .map(
                                          (id) =>
                                            currentQuestion.options.find((o) => o.id === id)
                                              ?.text ?? id
                                        )
                                        .join(' | ')
                                    )}
                                  </div>
                                  <div>
                                    <strong>Pembahasan:</strong>{' '}
                                    <MathText text={currentQuestion.explanation} />
                                  </div>
                                </div>
                              ) : (
                                <div
                                  className={`rounded-2xl p-4 text-xs sm:text-sm border ${
                                    isEmptyNow
                                      ? 'bg-sky-50 border-sky-200 text-sky-900'
                                      : isExactRight
                                      ? 'bg-teal-50 border-teal-200 text-teal-900'
                                      : isPartialRight
                                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                                      : 'bg-rose-50 border-rose-200 text-rose-900'
                                  }`}
                                >
                                  {isEmptyNow
                                    ? 'Isi atau pilih jawaban terlebih dahulu sebelum memeriksa.'
                                    : isExactRight
                                    ? 'Jawaban kamu sudah tepat! Lanjutkan ke soal berikutnya.'
                                    : isPartialRight
                                    ? shortEval
                                      ? `Sebagian isian sudah benar (${shortEval.correctCount}/${shortEval.totalBlanks}). Periksa kotak yang masih berwarna merah.`
                                      : `Sebagian pilihan sudah benar. Lengkapi hingga tepat ${currentQuestion.selectCount} pilihan.`
                                    : 'Jawaban kamu masih belum tepat. Coba periksa kembali langkah hitunganmu ya!'}
                                </div>
                              ))}
                          </div>
                        );
                      })()}

                    {/* Prev / Next Navigation */}
                    <div className="flex items-center justify-between gap-3 pt-4 border-t border-sky-100">
                      <button
                        type="button"
                        disabled={currentIndex === 0}
                        onClick={() => {
                          soundFX.playPop();
                          setLimitHint('');
                          setCurrentIndex((i) => Math.max(0, i - 1));
                        }}
                        className="bouncy-btn px-4 py-2.5 rounded-xl bg-sky-50 hover:bg-sky-100 disabled:opacity-40 text-sky-900 font-bold text-sm flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        <span>Sebelumnya</span>
                      </button>

                      {currentIndex < questions.length - 1 ? (
                        <button
                          type="button"
                          onClick={() => {
                            soundFX.playPop();
                            setLimitHint('');
                            setCurrentIndex((i) => Math.min(questions.length - 1, i + 1));
                          }}
                          className="bouncy-btn px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>Soal Berikutnya</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={finishExam}
                          className="bouncy-btn px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm flex items-center gap-1.5 cursor-pointer"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Selesai &amp; Lihat Nilai</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right Sidebar */}
                  <div className="lg:col-span-4 space-y-5">
                    <div className="bg-white border border-sky-200 rounded-3xl p-5 flex flex-col items-center">
                      <Mascot mood={examMascotMood} size="md" caption={examMascotCaption} />
                      <div className="mt-3 text-xs font-semibold text-slate-600 text-center">
                        Siswa: <span className="font-bold text-[#082F49]">{studentName}</span> · Percobaan ke-{attemptCount}
                      </div>
                    </div>

                    <div className="bg-white border border-sky-200 rounded-3xl p-5 space-y-4">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-600">
                        <span>Peta Nomor Soal</span>
                        <span className="font-mono-num">
                          {answeredCount}/{questions.length} Terisi
                        </span>
                      </div>

                      <div className="grid grid-cols-5 gap-2 max-h-60 overflow-y-auto pr-1">
                        {questions.map((q, idx) => {
                          const isCurrent = idx === currentIndex;
                          const isDone = isQuestionAnswered(q);
                          return (
                            <button
                              key={q.uid}
                              type="button"
                              onClick={() => {
                                soundFX.playPop();
                                setLimitHint('');
                                setCurrentIndex(idx);
                              }}
                              className={`bouncy-btn h-10 rounded-xl font-mono-num font-bold text-sm border cursor-pointer ${
                                isCurrent
                                  ? 'bg-sky-600 border-sky-700 text-white'
                                  : isDone
                                  ? 'bg-teal-50 border-teal-300 text-teal-900'
                                  : 'bg-sky-50/50 border-sky-200 text-slate-600 hover:border-sky-400'
                              }`}
                            >
                              {idx + 1}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={finishExam}
                        className="bouncy-btn w-full py-3 px-4 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-display font-bold text-sm cursor-pointer"
                      >
                        Kumpulkan &amp; Hitung Nilai
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* RESULT PHASE */}
              {quizPhase === 'result' &&
                (() => {
                  const activeRec = viewingRecord ?? latestRecord ?? buildCurrentRecord();
                  const recScore = activeRec.score;
                  const recPassed = recScore >= KKM && activeRec.status !== 'DISKUALIFIKASI';
                  const benarCount = activeRec.details.filter((d) => d.status === 'Benar').length;
                  const sebagianCount = activeRec.details.filter(
                    (d) => d.status === 'Sebagian'
                  ).length;
                  const salahCount = activeRec.details.filter((d) => d.status === 'Salah').length;
                  const kosongCount = activeRec.details.filter(
                    (d) => d.status === 'Kosong'
                  ).length;

                  return (
                    <div className="animate-pop space-y-6">
                      <ConfettiCanvas active={recPassed && !viewingRecord} />

                      {recPassed ? (
                        <div className="space-y-6">
                          <div className="no-print bg-gradient-to-br from-[#0C4A6E] to-[#0284C7] text-white rounded-3xl p-6 sm:p-8 text-center space-y-4">
                            <div className="flex justify-center">
                              <Mascot
                                mood="party"
                                size="lg"
                                caption="Hoo-ray! Oli bangga sekali dengan ketelitianmu!"
                              />
                            </div>
                            <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                              Hebat! Nilaimu {recScore} — Tuntas Melampaui KKM {KKM}
                            </h1>
                            <p className="text-sky-100 text-sm sm:text-base max-w-xl mx-auto">
                              Selamat {activeRec.studentName}! Kamu meraih skor{' '}
                              <strong className="font-mono-num">{recScore}/100</strong> (
                              {activeRec.earnedPoints} dari {activeRec.totalQuestions} poin).{' '}
                              {isTeacherMode
                                ? 'Rincian jawaban, kunci benar & pembahasannya tersedia lengkap di bawah ini.'
                                : 'Rincian status jawabanmu tersedia di bawah ini (kunci & pembahasan khusus Guru).'}
                            </p>
                          </div>

                          {/* Certificate */}
                          <div className="bg-white border-2 border-sky-300 rounded-3xl p-6 sm:p-10 shadow-sm">
                            <div className="border-2 border-dashed border-sky-300 rounded-2xl p-6 sm:p-8 text-center space-y-5 bg-gradient-to-b from-sky-50/60 to-white">
                              <div className="flex justify-center items-center gap-3">
                                <OwlIcon className="w-12 h-12" />
                                <div className="w-12 h-12 rounded-2xl bg-sky-100 border border-sky-300 flex items-center justify-center text-sky-700">
                                  <Award className="w-7 h-7" />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <div className="text-xs font-bold tracking-widest uppercase text-sky-700">
                                  Sertifikat Ketuntasan Matematika Kelas 7
                                </div>
                                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#082F49]">
                                  Penghargaan Penyelesaian Tugas TP
                                </h2>
                              </div>

                              <div className="py-2">
                                <div className="text-sm text-slate-500">Diberikan kepada:</div>
                                <div className="font-display text-2xl sm:text-4xl font-bold text-sky-700 mt-1">
                                  {activeRec.studentName}
                                </div>
                              </div>

                              <p className="text-sm sm:text-base text-slate-700 max-w-lg mx-auto">
                                Telah menyelesaikan <strong>{activeRec.presetTitle}</strong> dengan
                                predikat{' '}
                                <strong>
                                  {recScore >= 90 ? 'Sangat Baik (Istimewa)' : 'Tuntas KKM'}
                                </strong>
                                .
                              </p>

                              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto pt-3 border-t border-sky-200 text-sm">
                                <div>
                                  <div className="text-xs text-slate-500">Skor Akhir</div>
                                  <div className="font-display font-bold text-2xl text-teal-700 font-mono-num">
                                    {recScore} / 100
                                  </div>
                                </div>
                                <div>
                                  <div className="text-xs text-slate-500">Tanggal</div>
                                  <div className="font-bold text-slate-800 mt-1">
                                    {activeRec.dateFormatted || formattedDate}
                                  </div>
                                </div>
                                <div>
                                  <div className="text-xs text-slate-500">Pengesahan</div>
                                  <div className="font-bold text-slate-800 mt-1">
                                    Oli si Burung Hantu
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-10 text-center space-y-6">
                          <div className="flex justify-center">
                            <Mascot
                              mood="crying"
                              size="lg"
                              caption="Jangan berkecil hati, ayo pelajari pembahasannya lalu coba lagi!"
                            />
                          </div>
                          <div className="space-y-2">
                            <div className="text-sm font-bold text-rose-600 font-mono-num">
                              SKOR: {recScore} / 100 · TARGET KKM: {KKM} · STATUS: {activeRec.status}
                            </div>
                            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#082F49]">
                              {activeRec.status === 'DISKUALIFIKASI'
                                ? 'Sesi Dihentikan Karena Melebihi Batas Pelanggaran Layar'
                                : `Skormu ${recScore}, sedikit lagi menuju KKM ${KKM}!`}
                            </h1>
                            <p className="text-slate-600 text-sm sm:text-base max-w-xl mx-auto">
                              {isTeacherMode
                                ? 'Periksa rincian jawaban dan kunci benar di bawah ini, lalu tekan tombol kerjakan ulang dengan soal teracak.'
                                : 'Periksa status jawabanmu di bawah ini, lalu tekan tombol kerjakan ulang dengan soal teracak.'}
                            </p>
                          </div>

                          {!viewingRecord && (
                            <div className="no-print flex flex-wrap items-center justify-center gap-3">
                              <button
                                type="button"
                                onClick={handleRetryShuffled}
                                className="bouncy-btn px-7 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-base flex items-center gap-2 cursor-pointer"
                              >
                                <RotateCcw className="w-5 h-5" />
                                <span>Kerjakan Ulang (Soal Diacak)</span>
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Action Bar */}
                      <div className="no-print flex flex-wrap items-center justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => window.print()}
                          className="bouncy-btn px-5 py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
                        >
                          <Printer className="w-5 h-5" />
                          <span>Cetak / Simpan PDF</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            soundFX.playPop();
                            downloadStudentResultHTML(activeRec, isTeacherMode);
                          }}
                          className="bouncy-btn px-5 py-3 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-display font-bold text-sm sm:text-base flex items-center gap-2 cursor-pointer"
                        >
                          <FileText className="w-5 h-5" />
                          <span>Unduh Laporan (.HTML)</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setViewingRecord(null);
                            setQuizPhase('setup');
                            setSection('materi');
                          }}
                          className="bouncy-btn px-5 py-3 rounded-2xl bg-white hover:bg-sky-50 border border-sky-300 text-sky-900 font-display font-bold text-sm sm:text-base cursor-pointer"
                        >
                          Kembali ke Materi TP
                        </button>
                      </div>

                      {/* Full Breakdown */}
                      <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-8 space-y-6">
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sky-100 pb-4">
                          <div>
                            <h3 className="font-display font-bold text-xl sm:text-2xl text-[#082F49]">
                              Laporan Jawaban — {activeRec.studentName}
                            </h3>
                            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                              {activeRec.presetTitle} · {activeRec.dateFormatted} · Percobaan ke-
                              {activeRec.attemptCount}
                            </p>
                          </div>
                          <div
                            className={`px-4 py-1.5 rounded-xl border text-xs sm:text-sm font-bold ${
                              recPassed
                                ? 'bg-teal-50 border-teal-300 text-teal-900'
                                : 'bg-rose-50 border-rose-300 text-rose-900'
                            }`}
                          >
                            {activeRec.status} (KKM {KKM})
                          </div>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                          <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-3.5">
                            <div className="text-xs text-slate-500">Skor Akhir</div>
                            <div className="font-display font-bold text-2xl text-[#082F49] font-mono-num">
                              {recScore}/100
                            </div>
                          </div>
                          <div className="bg-sky-50/60 border border-sky-200 rounded-2xl p-3.5">
                            <div className="text-xs text-slate-500">Poin Total</div>
                            <div className="font-display font-bold text-xl text-[#082F49] font-mono-num">
                              {activeRec.earnedPoints}/{activeRec.totalQuestions}
                            </div>
                          </div>
                          <div className="bg-teal-50 border border-teal-200 rounded-2xl p-3.5">
                            <div className="text-xs text-teal-800">Benar</div>
                            <div className="font-display font-bold text-2xl text-teal-900 font-mono-num">
                              {benarCount}
                              {sebagianCount > 0 ? ` (+${sebagianCount})` : ''}
                            </div>
                          </div>
                          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-3.5">
                            <div className="text-xs text-rose-700">Salah / Kosong</div>
                            <div className="font-display font-bold text-2xl text-rose-900 font-mono-num">
                              {salahCount} / {kosongCount}
                            </div>
                          </div>
                          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5">
                            <div className="text-xs text-amber-800">Pelanggaran</div>
                            <div className="font-display font-bold text-2xl text-amber-900 font-mono-num">
                              {activeRec.violations}/{MAX_VIOLATIONS}
                            </div>
                          </div>
                          <div className="bg-sky-50 border border-sky-200 rounded-2xl p-3.5">
                            <div className="text-xs text-sky-800">Durasi</div>
                            <div className="font-bold text-sm text-sky-900 mt-1">
                              {formatDuration(activeRec.durationUsedSec)}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h4 className="font-display font-bold text-lg text-[#082F49]">
                              {isTeacherMode
                                ? `Rincian Jawaban & Kunci Benar (${activeRec.details.length} Soal)`
                                : `Rincian Status Jawaban (${activeRec.details.length} Soal)`}
                            </h4>
                            <button
                              type="button"
                              onClick={openTeacherModal}
                              className="no-print px-3 py-1.5 rounded-xl border border-sky-200 bg-sky-50 hover:bg-sky-100 text-sky-900 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                            >
                              {isTeacherMode ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                              <span>
                                {isTeacherMode
                                  ? 'Mode Guru Aktif'
                                  : 'Buka Kunci & Pembahasan (Guru)'}
                              </span>
                            </button>
                          </div>
                          <div className="space-y-3">
                            {activeRec.details.map((d) => {
                              const isPerfect = d.status === 'Benar';
                              const isPartial = d.status === 'Sebagian';
                              const matchingQuestion = questions[d.no - 1];
                              return (
                                <div
                                  key={d.no}
                                  className={`p-4 rounded-2xl border space-y-2 ${
                                    isPerfect
                                      ? 'bg-teal-50/50 border-teal-200'
                                      : isPartial
                                      ? 'bg-amber-50/50 border-amber-200'
                                      : 'bg-rose-50/50 border-rose-200'
                                  }`}
                                >
                                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                                    <span className="text-slate-600">
                                      Soal {d.no} · {d.tpCode} · {d.sourceLabel} · {d.topic}
                                    </span>
                                    <span
                                      className={
                                        isPerfect
                                          ? 'text-teal-700'
                                          : isPartial
                                          ? 'text-amber-700'
                                          : 'text-rose-700'
                                      }
                                    >
                                      {d.status}
                                    </span>
                                  </div>
                                  <div className="text-sm font-semibold text-[#082F49]">
                                    <MathText text={d.prompt} />
                                  </div>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 pt-1">
                                    <div>
                                      <strong>Jawaban Siswa:</strong>{' '}
                                      <MathText text={d.studentAnswer} />
                                    </div>
                                    {isTeacherMode ? (
                                      <div className="text-teal-800">
                                        <strong>Kunci Benar:</strong>{' '}
                                        <MathText text={d.correctAnswer} />
                                      </div>
                                    ) : (
                                      <div className="text-slate-400 inline-flex items-center gap-1">
                                        <Lock className="w-3 h-3" />
                                        <span>Kunci &amp; pembahasan khusus Guru</span>
                                      </div>
                                    )}
                                  </div>
                                  {isTeacherMode && !viewingRecord && matchingQuestion?.explanation && (
                                    <div className="text-xs text-slate-600 pt-1 border-t border-slate-200/70">
                                      <strong>Pembahasan:</strong>{' '}
                                      <MathText text={matchingQuestion.explanation} />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}

              {/* DISQUALIFIED PHASE */}
              {quizPhase === 'disqualified' &&
                (() => {
                  const dqRec =
                    latestRecord ?? buildCurrentRecord('DISKUALIFIKASI', violations);
                  return (
                    <div className="animate-pop space-y-6">
                      <div className="bg-white border-2 border-rose-300 rounded-3xl p-7 sm:p-10 text-center space-y-6 max-w-3xl mx-auto">
                        <div className="flex justify-center">
                          <Mascot
                            mood="crying"
                            size="lg"
                            caption="Waduh, kamu keluar layar terlalu sering!"
                          />
                        </div>
                        <div className="space-y-3">
                          <div className="inline-flex items-center gap-2 text-rose-700 font-bold text-sm">
                            <XCircle className="w-5 h-5" />
                            <span>
                              BATAS PELANGGARAN TERLAMPAUI ({violations}/{MAX_VIOLATIONS})
                            </span>
                          </div>
                          <h1 className="font-display text-3xl sm:text-4xl font-bold text-rose-900">
                            Ujian Dihentikan Oleh Sistem Fokus
                          </h1>
                          <p className="text-slate-700 text-sm sm:text-base">
                            {studentName}, layar ujian kehilangan fokus lebih dari 3 kali. Kamu bisa
                            mengulang kembali dengan jujur atau mengunduh berita acara.
                          </p>
                        </div>

                        <div className="no-print flex flex-wrap items-center justify-center gap-3">
                          <button
                            type="button"
                            onClick={handleRetryShuffled}
                            className="bouncy-btn px-7 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
                          >
                            <RotateCcw className="w-5 h-5" />
                            <span>Mulai Ulang (Soal Diacak)</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              soundFX.playPop();
                              downloadStudentResultHTML(dqRec, isTeacherMode);
                            }}
                            className="bouncy-btn px-5 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-display font-bold text-base inline-flex items-center gap-2 cursor-pointer"
                          >
                            <FileText className="w-5 h-5" />
                            <span>Unduh Laporan (.HTML)</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })()}
            </>
          )}

          {/* ==================================================================== */}
          {/* SECTION 3: REKAP NILAI SISWA                                         */}
          {/* ==================================================================== */}
          {section === 'rekap' && (
            <div className="animate-pop space-y-6">
              <div className="bg-white border border-sky-200 rounded-3xl p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h1 className="font-display font-bold text-2xl text-[#082F49]">
                      Rekap Nilai Tugas Matematika Kelas 7 ({resultHistory.length} Catatan)
                    </h1>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Riwayat pengerjaan tersimpan otomatis di peramban dan dapat diunduh sebagai file laporan (.HTML).
                    </p>
                  </div>

                  {resultHistory.length > 0 && (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          soundFX.playPop();
                          downloadAllStudentsHTML(resultHistory);
                        }}
                        className="bouncy-btn px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-display font-bold text-xs sm:text-sm inline-flex items-center gap-1.5 cursor-pointer"
                      >
                        <Download className="w-4 h-4" />
                        <span>Unduh Rekap Semua (.HTML)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          clearResultHistory();
                          setResultHistory([]);
                        }}
                        className="bouncy-btn p-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 cursor-pointer"
                        title="Hapus semua riwayat nilai"
                        aria-label="Hapus semua riwayat nilai"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {resultHistory.length === 0 ? (
                  <div className="py-12 text-center space-y-4">
                    <div className="flex justify-center">
                      <Mascot
                        mood="happy"
                        size="md"
                        caption="Belum ada nilai tersimpan. Yuk kerjakan satu TP dulu!"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setQuizPhase('setup');
                        setSection('kuis');
                      }}
                      className="bouncy-btn px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-sm cursor-pointer"
                    >
                      Pilih Tugas Sekarang
                    </button>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-sky-200 text-xs text-slate-500">
                          <th className="py-2.5 pr-3">Siswa</th>
                          <th className="py-2.5 pr-3">TP / Paket</th>
                          <th className="py-2.5 pr-3">Skor</th>
                          <th className="py-2.5 pr-3">Status</th>
                          <th className="py-2.5 pr-3">Tanggal</th>
                          <th className="py-2.5 text-right">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-sky-100">
                        {resultHistory.map((rec) => (
                          <tr key={rec.id} className="hover:bg-sky-50/50">
                            <td className="py-3 pr-3 font-bold text-[#082F49]">{rec.studentName}</td>
                            <td className="py-3 pr-3 text-xs text-slate-600">{rec.presetTitle}</td>
                            <td className="py-3 pr-3 font-mono-num font-bold text-[#082F49]">
                              {rec.score}/100
                            </td>
                            <td className="py-3 pr-3 text-xs font-bold">
                              <span
                                className={
                                  rec.status === 'LULUS' || rec.status === 'SELESAI'
                                    ? 'text-teal-700'
                                    : rec.status === 'DISKUALIFIKASI'
                                    ? 'text-rose-700'
                                    : 'text-amber-700'
                                }
                              >
                                {rec.status}
                              </span>
                            </td>
                            <td className="py-3 pr-3 text-xs text-slate-500 whitespace-nowrap">
                              {rec.dateFormatted}
                            </td>
                            <td className="py-3 text-right space-x-3 whitespace-nowrap">
                              <button
                                type="button"
                                onClick={() => {
                                  soundFX.playPop();
                                  setViewingRecord(rec);
                                  setQuizPhase('result');
                                  setSection('kuis');
                                }}
                                className="text-xs font-bold text-sky-700 hover:underline cursor-pointer"
                              >
                                Buka Hasil
                              </button>
                              <button
                                type="button"
                                onClick={() => downloadStudentResultHTML(rec, isTeacherMode)}
                                className="text-xs font-bold text-teal-700 hover:underline cursor-pointer"
                              >
                                Unduh HTML
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ==================== ANTI-CHEAT POP-UP MODAL ==================== */}
      {showWarningModal && isExamRunning && (
        <div
          className="fixed inset-0 z-50 bg-[#082F49]/80 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="anticheat-title"
        >
          <div className="animate-pop bg-white border-2 border-rose-400 rounded-3xl p-6 sm:p-8 max-w-lg w-full text-center space-y-5 shadow-2xl">
            <div className="flex justify-center">
              <Mascot mood="panic" size="lg" />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-rose-600 font-mono-num">
                PELANGGARAN KE-{violations} DARI MAKSIMAL {MAX_VIOLATIONS}
              </div>
              <h2
                id="anticheat-title"
                className="font-display text-2xl sm:text-3xl font-bold text-rose-900"
              >
                Tetap Fokus di Layar Ujian Ya!
              </h2>
              <p className="text-sm text-slate-600 font-medium">{warningReason}</p>
            </div>

            <button
              type="button"
              onClick={async () => {
                soundFX.playPop();
                await enterFullscreen();
                setShowWarningModal(false);
              }}
              className="bouncy-btn w-full py-4 px-5 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-display font-bold text-base sm:text-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Maximize2 className="w-5 h-5" />
              <span>Kembali ke Layar Penuh</span>
            </button>
          </div>
        </div>
      )}

      {/* ==================== TEACHER MODE PIN MODAL ==================== */}
      {showTeacherModal && (
        <div
          className="fixed inset-0 z-50 bg-[#082F49]/75 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="teacher-modal-title"
        >
          <div className="animate-pop bg-white border-2 border-sky-300 rounded-3xl p-6 sm:p-7 max-w-md w-full space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-sky-100 border border-sky-200 flex items-center justify-center text-sky-700 shrink-0">
                  <KeyRound className="w-5 h-5" />
                </div>
                <div>
                  <h2
                    id="teacher-modal-title"
                    className="font-display text-xl font-bold text-[#082F49]"
                  >
                    {isTeacherMode ? 'Pengaturan Mode Guru' : 'Akses Khusus Guru'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isTeacherMode
                      ? 'Kunci jawaban & pembahasan saat ini terbuka.'
                      : 'Masukkan PIN Guru untuk membuka kunci jawaban & pembahasan.'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTeacherModal(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
                aria-label="Tutup"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {!isTeacherMode ? (
              <form onSubmit={handleTeacherLogin} className="space-y-4">
                <div>
                  <label
                    htmlFor="teacher-pin-input"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    PIN Guru
                  </label>
                  <div className="relative">
                    <input
                      id="teacher-pin-input"
                      type={showPinText ? 'text' : 'password'}
                      value={pinInput}
                      onChange={(e) => {
                        setPinInput(e.target.value);
                        if (pinError) setPinError('');
                      }}
                      placeholder="Masukkan PIN Guru"
                      autoFocus
                      className="w-full px-4 py-3 pr-11 rounded-2xl border border-sky-200 bg-sky-50/40 focus:bg-white focus:border-sky-500 focus:outline-none text-slate-900 font-mono-num font-semibold"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPinText((v) => !v)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-700 cursor-pointer"
                      aria-label={showPinText ? 'Sembunyikan PIN' : 'Lihat PIN'}
                    >
                      {showPinText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {pinError && (
                    <p className="mt-1.5 text-xs font-bold text-rose-600">{pinError}</p>
                  )}
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTeacherModal(false)}
                    className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold cursor-pointer"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    className="bouncy-btn px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Unlock className="w-4 h-4" />
                    <span>Buka Kunci</span>
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <form onSubmit={handleUpdateTeacherPin} className="space-y-3 pt-2 border-t border-sky-100">
                  <label
                    htmlFor="new-teacher-pin"
                    className="block text-xs font-bold text-slate-700"
                  >
                    Ubah PIN Guru (minimal 4 karakter)
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      id="new-teacher-pin"
                      type="text"
                      value={newPinInput}
                      onChange={(e) => {
                        setNewPinInput(e.target.value);
                        if (pinError) setPinError('');
                        if (pinSavedMsg) setPinSavedMsg('');
                      }}
                      placeholder="PIN baru"
                      className="flex-1 px-3.5 py-2.5 rounded-xl border border-sky-200 bg-sky-50/40 focus:bg-white focus:border-sky-500 focus:outline-none text-sm font-mono-num font-semibold"
                    />
                    <button
                      type="submit"
                      className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap"
                    >
                      Simpan PIN
                    </button>
                  </div>
                  {pinError && <p className="text-xs font-bold text-rose-600">{pinError}</p>}
                  {pinSavedMsg && <p className="text-xs font-bold text-teal-700">{pinSavedMsg}</p>}
                </form>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-sky-100">
                  <button
                    type="button"
                    onClick={handleTeacherLogout}
                    className="px-4 py-2.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Kunci Kembali (Keluar Mode Guru)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowTeacherModal(false)}
                    className="px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs sm:text-sm font-bold cursor-pointer"
                  >
                    Selesai
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
