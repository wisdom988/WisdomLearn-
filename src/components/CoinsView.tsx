import React from 'react';
import {
  Award,
  BookOpenCheck,
  CalendarCheck,
  CheckCircle2,
  CircleHelp,
  Coins,
  Flame,
  Lock,
  Search,
} from 'lucide-react';
import {COIN_RATES, REWARDS_CATALOG} from '../data/rewards';
import type {ProgressState} from '../types';
import {getTodayKey} from '../utils/storage';

interface CoinsViewProps {
  progress: ProgressState;
  onClaimDaily: () => void;
  onUnlockReward: (rewardId: string) => void;
  onNavigateQuiz: () => void;
  onNavigateDictionary: () => void;
}

function formatDateLabel(iso: string): string {
  try {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, {month: 'short', day: 'numeric'});
  } catch {
    return '';
  }
}

export const CoinsView: React.FC<CoinsViewProps> = ({
  progress,
  onClaimDaily,
  onUnlockReward,
  onNavigateQuiz,
  onNavigateDictionary,
}) => {
  const claimedToday = progress.lastDailyClaim === getTodayKey();
  const totalUnlocked = progress.unlockedRewards.length;

  return (
    <div className="max-w-4xl mx-auto space-y-7 pb-10">
      {/* Balance Hero */}
      <section className="rounded-3xl bg-amber-500 text-slate-950 p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-slate-950/10 flex items-center justify-center shrink-0">
              <Coins className="w-9 h-9 text-slate-950" />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900/80">Your study coins balance</p>
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight tabular-nums leading-none mt-1">
                {progress.coins}
              </h1>
              <p className="mt-2 text-xs sm:text-sm font-medium text-slate-900/80 flex items-center gap-2 tabular-nums">
                <Flame className="w-4 h-4" />
                {progress.dailyStreak} day streak · {totalUnlocked}/{REWARDS_CATALOG.length} rewards unlocked
              </p>
            </div>
          </div>

          <button
            onClick={onClaimDaily}
            disabled={claimedToday}
            className={`min-h-[52px] px-5 rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
              claimedToday
                ? 'bg-slate-950/15 text-slate-900/70 cursor-default'
                : 'bg-slate-950 hover:bg-slate-800 text-white'
            }`}
          >
            <CalendarCheck className="w-5 h-5" />
            {claimedToday
              ? 'Daily bonus claimed'
              : `Claim +${COIN_RATES.dailyCheckIn} daily coins`}
          </button>
        </div>
      </section>

      {/* Ways to Earn */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">How to earn coins</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center">
              <BookOpenCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">Complete a lesson</h3>
            <p className="text-sm text-slate-600">
              Earn <strong className="text-emerald-800 tabular-nums">+{COIN_RATES.completeLesson} coins</strong> the first time you mark any lesson complete.
            </p>
          </div>

          <button
            onClick={onNavigateQuiz}
            className="rounded-2xl border border-slate-200 bg-white hover:border-amber-400 p-5 text-left space-y-2 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <CircleHelp className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">Finish a quiz</h3>
            <p className="text-sm text-slate-600">
              Earn <strong className="text-amber-800 tabular-nums">+{COIN_RATES.completeQuizBase} coins</strong> plus <strong className="tabular-nums">+{COIN_RATES.perCorrectAnswer}</strong> per correct answer.
            </p>
          </button>

          <button
            onClick={onNavigateDictionary}
            className="rounded-2xl border border-slate-200 bg-white hover:border-sky-400 p-5 text-left space-y-2 transition-colors"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
              <Search className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900">Save new words</h3>
            <p className="text-sm text-slate-600">
              Earn <strong className="text-sky-800 tabular-nums">+{COIN_RATES.saveDictionaryWord} coins</strong> each time you look up and cache a new Dictionary word.
            </p>
          </button>
        </div>
      </section>

      {/* Rewards Shop */}
      <section className="space-y-3">
        <div>
          <h2 className="text-xl font-bold text-slate-900">Study rewards</h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Redeem your earned coins to unlock in-app achievement badges, titles, and milestone certificates.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {REWARDS_CATALOG.map((reward) => {
            const unlocked = progress.unlockedRewards.includes(reward.id);
            const canAfford = progress.coins >= reward.cost;

            return (
              <div
                key={reward.id}
                className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                  unlocked
                    ? 'bg-emerald-50 border-emerald-300'
                    : 'bg-white border-slate-200'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                        unlocked
                          ? 'bg-emerald-700 text-white'
                          : 'bg-amber-100 text-amber-800'
                      }`}
                    >
                      <Award className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-medium text-slate-500">{reward.category}</span>
                  </div>
                  <h3 className="mt-3 text-base font-bold text-slate-900">{reward.title}</h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">{reward.description}</p>
                </div>

                {unlocked ? (
                  <div className="min-h-[44px] rounded-xl bg-emerald-100 text-emerald-900 font-bold text-sm inline-flex items-center justify-center gap-2 px-4">
                    <CheckCircle2 className="w-4 h-4" />
                    Unlocked
                  </div>
                ) : (
                  <button
                    onClick={() => onUnlockReward(reward.id)}
                    disabled={!canAfford}
                    className={`min-h-[44px] rounded-xl font-bold text-sm inline-flex items-center justify-center gap-2 px-4 transition-colors tabular-nums ${
                      canAfford
                        ? 'bg-slate-900 hover:bg-slate-800 text-white'
                        : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    {canAfford ? (
                      <Coins className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Lock className="w-4 h-4" />
                    )}
                    {canAfford ? `Unlock · ${reward.cost} coins` : `Need ${reward.cost} coins`}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Coin History */}
      <section className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900">Recent coin activity</h2>
        {progress.coinHistory.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center text-sm text-slate-600">
            No activity yet. Claim your daily bonus or complete a lesson to start earning coins!
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white divide-y divide-slate-100 overflow-hidden">
            {progress.coinHistory.slice(0, 15).map((item) => (
              <div key={item.id} className="px-5 py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-900 truncate">{item.label}</p>
                  <p className="text-xs text-slate-500">{formatDateLabel(item.date)}</p>
                </div>
                <span
                  className={`font-mono text-sm font-bold tabular-nums whitespace-nowrap shrink-0 ${
                    item.amount >= 0 ? 'text-emerald-700' : 'text-rose-700'
                  }`}
                >
                  {item.amount >= 0 ? `+${item.amount}` : item.amount}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
