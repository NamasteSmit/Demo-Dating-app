const resetDailyLimitIfNeeded = (user) => {
  const today = new Date().toDateString();

  const lastDate = user.lastSwipeDate
    ? new Date(user.lastSwipeDate).toDateString()
    : null;

  if (lastDate !== today) {
    user.dailySwipeCount = 0;
    return true; // 🔥 controller must save
  }

  return false;
};

module.exports = { resetDailyLimitIfNeeded };
