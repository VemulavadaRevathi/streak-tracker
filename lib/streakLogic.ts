export function calculateStreak(dates: string[]) {

  if (dates.length === 0) return 0;

  let streak = 1;

  for (let i = 0; i < dates.length - 1; i++) {

    const today = new Date(dates[i]);
    const prev = new Date(dates[i + 1]);

    const diff =
      (today.getTime() - prev.getTime()) /
      (1000 * 60 * 60 * 24);

    if (diff === 1) {
      streak++;
    } else {
      break;
    }

  }

  return streak;
}