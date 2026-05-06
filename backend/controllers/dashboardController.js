import Task from '../models/Task.js';

export const getStats = async (req, res) => {
  try {
    const userId = req.user._id;
    const totalTasks = await Task.countDocuments({ user: userId });
    const completedTasks = await Task.countDocuments({ user: userId, status: 'completed' });
    const highPriority = await Task.countDocuments({ user: userId, priority: 'high' });
    const pendingTasks = await Task.countDocuments({ user: userId, status: 'pending' });

    // Weekly trends (last 7 days)
    const weekStart = new Date();
    weekStart.setDate(weekStart.getDate() - 7);
    const weeklyCompleted = await Task.countDocuments({
      user: userId,
      status: 'completed',
      updatedAt: { $gte: weekStart }
    });

    const productivityScore = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    res.json({
      totalTasks,
      completedTasks,
      pendingTasks,
      highPriority,
      productivityScore,
      weeklyTrend: weeklyCompleted,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

