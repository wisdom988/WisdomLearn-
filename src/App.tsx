import {useCallback, useEffect, useState} from 'react';
import {BookA, Bot, CircleHelp, Coins, Home, Info, Search, Share2} from 'lucide-react';
import {AboutView} from './components/AboutView';
import {CoinsView} from './components/CoinsView';
import {DictionaryView} from './components/DictionaryView';
import {HomeView} from './components/HomeView';
import {LessonView} from './components/LessonView';
import {QuizView} from './components/QuizView';
import {SearchView} from './components/SearchView';
import {ShareSheet} from './components/ShareSheet';
import {TopicsView} from './components/TopicsView';
import {TutorView} from './components/TutorView';
import {getTopicById} from './data/curriculum';
import {COIN_RATES, REWARDS_CATALOG} from './data/rewards';
import {getClassMeta, getSubjectMeta} from './data/subjects';
import {useOnlineStatus} from './hooks/usePWAInstall';
import type {AppRoute, ClassLevel, LessonTopic, ProgressState, SubjectId} from './types';
import {
  DEFAULT_APP_SHARE,
  triggerNativeShare,
  type SharePayload,
} from './utils/share';
import {
  getTodayKey,
  getYesterdayKey,
  loadProgress,
  makeQuizKey,
  saveProgress,
} from './utils/storage';

const NAV_ITEMS = [
  {id: 'home' as const, label: 'Home', mobileLabel: 'Home', icon: Home},
  {id: 'quiz' as const, label: 'Quiz', mobileLabel: 'Quiz', icon: CircleHelp},
  {id: 'tutor' as const, label: 'AI Tutor', mobileLabel: 'Tutor', icon: Bot},
  {id: 'search' as const, label: 'Search', mobileLabel: 'Search', icon: Search},
  {id: 'dictionary' as const, label: 'Dictionary', mobileLabel: 'Dict', icon: BookA},
  {id: 'about' as const, label: 'About', mobileLabel: 'About', icon: Info},
];

export default function App() {
  const [route, setRoute] = useState<AppRoute>({name: 'home'});
  const [progress, setProgress] = useState<ProgressState>(() => loadProgress());
  const [sharePayload, setSharePayload] = useState<SharePayload | null>(null);
  const [tutorPrefill, setTutorPrefill] = useState<string | undefined>(undefined);
  const [coinToast, setCoinToast] = useState<string | null>(null);
  const isOnline = useOnlineStatus();

  const showToast = useCallback((msg: string) => {
    setCoinToast(msg);
    setTimeout(() => {
      setCoinToast((current) => (current === msg ? null : current));
    }, 2600);
  }, []);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    window.scrollTo({top: 0, behavior: 'instant' as ScrollBehavior});
  }, []);

  const handleSelectClass = useCallback((cls: ClassLevel) => {
    setProgress((prev) => ({...prev, selectedClass: cls}));
  }, []);

  const handleOpenTopic = useCallback((topicId: string) => {
    setProgress((prev) => ({
      ...prev,
      recentTopics: [topicId, ...prev.recentTopics.filter((id) => id !== topicId)].slice(0, 6),
    }));
    navigate({name: 'lesson', topicId});
  }, [navigate]);

  const handleToggleComplete = useCallback((topicId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessons.includes(topicId);
      if (exists) {
        return {
          ...prev,
          completedLessons: prev.completedLessons.filter((id) => id !== topicId),
        };
      }
      const alreadyRewarded = prev.rewardedLessons.includes(topicId);
      const topicTitle = getTopicById(topicId)?.title ?? 'Lesson';
      if (!alreadyRewarded) {
        showToast(`+${COIN_RATES.completeLesson} coins earned for completing a lesson!`);
      }
      return {
        ...prev,
        completedLessons: [...prev.completedLessons, topicId],
        coins: alreadyRewarded ? prev.coins : prev.coins + COIN_RATES.completeLesson,
        rewardedLessons: alreadyRewarded ? prev.rewardedLessons : [...prev.rewardedLessons, topicId],
        coinHistory: alreadyRewarded
          ? prev.coinHistory
          : [
              {
                id: `lesson-${topicId}-${Date.now()}`,
                label: `Completed lesson: ${topicTitle}`,
                amount: COIN_RATES.completeLesson,
                date: new Date().toISOString(),
              },
              ...prev.coinHistory,
            ].slice(0, 30),
      };
    });
  }, [showToast]);

  const handleRecordScore = useCallback(
    (cls: ClassLevel, subject: SubjectId, score: number, total: number) => {
      const key = makeQuizKey(cls, subject);
      const percentage = total > 0 ? Math.round((score / total) * 100) : 0;
      const earned = COIN_RATES.completeQuizBase + score * COIN_RATES.perCorrectAnswer;
      const sMeta = getSubjectMeta(subject);
      showToast(`+${earned} coins earned from quiz!`);
      setProgress((prev) => {
        const existing = prev.quizRecords[key];
        const isBetter = !existing || percentage >= existing.percentage;
        return {
          ...prev,
          coins: prev.coins + earned,
          coinHistory: [
            {
              id: `quiz-${key}-${Date.now()}`,
              label: `Quiz: ${cls} ${sMeta.shortName} (${score}/${total})`,
              amount: earned,
              date: new Date().toISOString(),
            },
            ...prev.coinHistory,
          ].slice(0, 30),
          quizRecords: {
            ...prev.quizRecords,
            [key]: {
              bestScore: isBetter ? score : existing.bestScore,
              total: isBetter ? total : existing.total,
              percentage: isBetter ? percentage : existing.percentage,
              attempts: (existing?.attempts ?? 0) + 1,
              lastTaken: new Date().toISOString(),
            },
          },
        };
      });
    },
    [showToast]
  );

  const handleClaimDaily = useCallback(() => {
    const today = getTodayKey();
    const yesterday = getYesterdayKey();
    setProgress((prev) => {
      if (prev.lastDailyClaim === today) return prev;
      const nextStreak = prev.lastDailyClaim === yesterday ? prev.dailyStreak + 1 : 1;
      showToast(`+${COIN_RATES.dailyCheckIn} daily bonus coins claimed!`);
      return {
        ...prev,
        coins: prev.coins + COIN_RATES.dailyCheckIn,
        lastDailyClaim: today,
        dailyStreak: nextStreak,
        coinHistory: [
          {
            id: `daily-${today}`,
            label: `Daily check-in (Day ${nextStreak})`,
            amount: COIN_RATES.dailyCheckIn,
            date: new Date().toISOString(),
          },
          ...prev.coinHistory,
        ].slice(0, 30),
      };
    });
  }, [showToast]);

  const handleWordSaved = useCallback(
    (word: string) => {
      const normalized = word.trim().toLowerCase();
      setProgress((prev) => {
        if (prev.rewardedWords.includes(normalized)) return prev;
        showToast(`+${COIN_RATES.saveDictionaryWord} coins for saving "${normalized}" offline!`);
        return {
          ...prev,
          coins: prev.coins + COIN_RATES.saveDictionaryWord,
          rewardedWords: [...prev.rewardedWords, normalized],
          coinHistory: [
            {
              id: `word-${normalized}-${Date.now()}`,
              label: `Saved word: ${normalized}`,
              amount: COIN_RATES.saveDictionaryWord,
              date: new Date().toISOString(),
            },
            ...prev.coinHistory,
          ].slice(0, 30),
        };
      });
    },
    [showToast]
  );

  const handleUnlockReward = useCallback(
    (rewardId: string) => {
      const reward = REWARDS_CATALOG.find((r) => r.id === rewardId);
      if (!reward) return;
      setProgress((prev) => {
        if (prev.unlockedRewards.includes(rewardId) || prev.coins < reward.cost) return prev;
        showToast(`Unlocked: ${reward.title}!`);
        return {
          ...prev,
          coins: prev.coins - reward.cost,
          unlockedRewards: [...prev.unlockedRewards, rewardId],
          coinHistory: [
            {
              id: `reward-${rewardId}-${Date.now()}`,
              label: `Unlocked: ${reward.title}`,
              amount: -reward.cost,
              date: new Date().toISOString(),
            },
            ...prev.coinHistory,
          ].slice(0, 30),
        };
      });
    },
    [showToast]
  );

  const handleResetProgress = useCallback(() => {
    setProgress({
      selectedClass: progress.selectedClass,
      completedLessons: [],
      quizRecords: {},
      recentTopics: [],
      coins: 0,
      rewardedLessons: [],
      rewardedWords: [],
      unlockedRewards: [],
      coinHistory: [],
      lastDailyClaim: null,
      dailyStreak: 0,
    });
  }, [progress.selectedClass]);

  const openShare = useCallback(async (payload: SharePayload) => {
    const result = await triggerNativeShare(payload);
    if (result === 'fallback') {
      setSharePayload(payload);
    }
  }, []);

  const handleShareApp = useCallback(() => {
    void openShare({
      ...DEFAULT_APP_SHARE,
      url: window.location.origin,
    });
  }, [openShare]);

  const handleShareTopic = useCallback(
    (topic: LessonTopic) => {
      const sMeta = getSubjectMeta(topic.subject);
      void openShare({
        title: `${topic.title} — WisdomLearn`,
        text: `Check out this ${topic.classLevel} ${sMeta.name} lesson on WisdomLearn: "${topic.title}". Study notes, formulas, worked examples & offline quizzes!`,
        url: window.location.origin,
      });
    },
    [openShare]
  );

  const handleShareScore = useCallback(
    (cls: ClassLevel, subject: SubjectId, score: number, total: number) => {
      const cMeta = getClassMeta(cls);
      const sMeta = getSubjectMeta(subject);
      const pct = Math.round((score / total) * 100);
      void openShare({
        title: `My WisdomLearn Quiz Score`,
        text: `I just scored ${score}/${total} (${pct}%) on the ${cMeta.label} ${sMeta.name} quiz on WisdomLearn! Try beating my score.`,
        url: window.location.origin,
      });
    },
    [openShare]
  );

  const handleOpenTutor = useCallback(
    (prefill?: string) => {
      setTutorPrefill(prefill);
      navigate({name: 'tutor'});
    },
    [navigate]
  );

  const activeNavId =
    route.name === 'topics' || route.name === 'lesson' ? 'home' : route.name;

  const activeClass: ClassLevel = progress.selectedClass ?? 'SS1';
  const activeTopic = route.name === 'lesson' ? getTopicById(route.topicId) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FB] text-slate-900">
      {/* Top Bar (3-zone contract on desktop, compact 52px on mobile) */}
      <header className="sticky top-0 z-30 h-13 md:h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 pt-safe">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            onClick={() => navigate({name: 'home'})}
            className="text-xl font-extrabold tracking-tight text-emerald-800 whitespace-nowrap shrink-0 hover:text-emerald-900 transition-colors"
            style={{fontFamily: 'var(--font-display)'}}
          >
            WisdomLearn
          </button>

          {/* Zone 2: Desktop single-line nav links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = activeNavId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() =>
                    navigate(
                      item.id === 'quiz'
                        ? {name: 'quiz', classLevel: activeClass}
                        : {name: item.id}
                    )
                  }
                  className={`py-1 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    isActive
                      ? 'text-emerald-800 border-emerald-700'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Coins beside Share App */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => navigate({name: 'coins'})}
              aria-label={`Coins balance: ${progress.coins}`}
              className={`min-h-[40px] px-3 rounded-xl border text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 tabular-nums ${
                route.name === 'coins'
                  ? 'bg-amber-400 border-amber-500 text-slate-950'
                  : 'bg-amber-50 border-amber-300 text-amber-900 hover:bg-amber-100'
              }`}
            >
              <Coins className="w-4 h-4 text-amber-600" />
              <span>{progress.coins}</span>
            </button>

            <button
              onClick={handleShareApp}
              aria-label="Share App"
              className="min-h-[40px] px-3 md:px-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
            >
              <Share2 className="w-4 h-4" />
              <span className="hidden sm:inline">Share App</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 pb-24 md:pb-10">
        {route.name === 'home' && (
          <HomeView
            selectedClass={progress.selectedClass}
            progress={progress}
            isOnline={isOnline}
            onSelectClass={handleSelectClass}
            onOpenSubject={(cls, subject) => navigate({name: 'topics', classLevel: cls, subject})}
            onOpenTopic={handleOpenTopic}
            onOpenQuiz={(cls, subject) =>
              navigate({name: 'quiz', classLevel: cls ?? activeClass, subject})
            }
            onOpenTutor={handleOpenTutor}
          />
        )}

        {route.name === 'topics' && (
          <TopicsView
            classLevel={route.classLevel}
            subject={route.subject}
            progress={progress}
            onBack={() => navigate({name: 'home'})}
            onChangeClass={(cls) => {
              handleSelectClass(cls);
              navigate({name: 'topics', classLevel: cls, subject: route.subject});
            }}
            onOpenTopic={handleOpenTopic}
            onStartQuiz={(cls, subject) => navigate({name: 'quiz', classLevel: cls, subject})}
          />
        )}

        {route.name === 'lesson' && activeTopic && (
          <LessonView
            topic={activeTopic}
            isCompleted={progress.completedLessons.includes(activeTopic.id)}
            onBack={() =>
              navigate({
                name: 'topics',
                classLevel: activeTopic.classLevel,
                subject: activeTopic.subject,
              })
            }
            onToggleComplete={handleToggleComplete}
            onOpenTopic={handleOpenTopic}
            onStartQuiz={(cls, subject) => navigate({name: 'quiz', classLevel: cls, subject})}
            onAskTutor={handleOpenTutor}
            onShareTopic={handleShareTopic}
          />
        )}

        {route.name === 'lesson' && !activeTopic && (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
            <p className="font-bold text-slate-900">Lesson not found</p>
            <button
              onClick={() => navigate({name: 'home'})}
              className="mt-4 min-h-[44px] px-5 rounded-xl bg-emerald-700 text-white font-semibold text-sm"
            >
              Return Home
            </button>
          </div>
        )}

        {route.name === 'quiz' && (
          <QuizView
            initialClass={route.classLevel ?? activeClass}
            initialSubject={route.subject}
            progress={progress}
            onRecordScore={handleRecordScore}
            onShareScore={handleShareScore}
          />
        )}

        {route.name === 'tutor' && (
          <TutorView
            defaultClass={activeClass}
            prefillQuestion={tutorPrefill}
            isOnline={isOnline}
            onClearPrefill={() => setTutorPrefill(undefined)}
          />
        )}

        {route.name === 'search' && (
          <SearchView
            completedLessons={progress.completedLessons}
            onOpenTopic={handleOpenTopic}
          />
        )}

        {route.name === 'dictionary' && (
          <DictionaryView isOnline={isOnline} onWordSaved={handleWordSaved} />
        )}

        {route.name === 'coins' && (
          <CoinsView
            progress={progress}
            onClaimDaily={handleClaimDaily}
            onUnlockReward={handleUnlockReward}
            onNavigateQuiz={() => navigate({name: 'quiz', classLevel: activeClass})}
            onNavigateDictionary={() => navigate({name: 'dictionary'})}
          />
        )}

        {route.name === 'about' && (
          <AboutView
            progress={progress}
            onShareApp={handleShareApp}
            onResetProgress={handleResetProgress}
          />
        )}
      </main>

      {/* Subtle Desktop Footer */}
      <footer className="hidden md:block border-t border-slate-200 bg-white py-5">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-xs text-slate-500">
          <span>WisdomLearn · Developed by Wisdom Akachukwu Nwite</span>
          <div className="flex items-center gap-5">
            <a
              href="https://wa.me/2348140529362"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-emerald-800 transition-colors"
            >
              WhatsApp: 08140529362
            </a>
            <button onClick={() => navigate({name: 'about'})} className="hover:text-emerald-800 transition-colors">
              About Me
            </button>
            <button onClick={handleShareApp} className="hover:text-emerald-800 transition-colors">
              Share App
            </button>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-16 pb-safe bg-white/95 backdrop-blur-md border-t border-slate-200 grid grid-cols-6 items-center"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNavId === item.id;
          return (
            <button
              key={item.id}
              aria-label={item.label}
              onClick={() =>
                navigate(
                  item.id === 'quiz' ? {name: 'quiz', classLevel: activeClass} : {name: item.id}
                )
              }
              className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 transition-colors px-0.5 ${
                isActive ? 'text-emerald-800' : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[10px] leading-none truncate max-w-full ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.mobileLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Coin Toast Notification */}
      {coinToast && (
        <div
          role="status"
          className="fixed bottom-20 md:bottom-6 right-4 z-50 rounded-xl bg-slate-900 text-white px-4 py-3 text-sm font-semibold shadow-lg inline-flex items-center gap-2"
        >
          <Coins className="w-4 h-4 text-amber-400 shrink-0" />
          <span>{coinToast}</span>
        </div>
      )}

      {/* Fallback Share Sheet for Desktop / Non-Web-Share Browsers */}
      <ShareSheet payload={sharePayload} onClose={() => setSharePayload(null)} />
    </div>
  );
}
