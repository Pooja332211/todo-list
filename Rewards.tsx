import { useHabitStore } from '../store/useHabitStore';
import { motion } from 'framer-motion';
import { Award, Zap, CustomIcon, Shield, Star, Trophy, Target } from 'lucide-react'; // Some generic icons for badges

const BADGE_MAP: Record<string, { title: string; desc: string; icon: any }> = {
  '30_completions': {
    title: 'Consistency Master',
    desc: 'Completed 30 tasks total.',
    icon: Trophy
  },
  // Can add more mappings here later like '7_day_streak'
};

export default function Rewards() {
  const { stats, progress } = useHabitStore();

  const totalCompletions = Object.values(progress).filter(s => s === 'done').length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6 max-w-4xl"
    >
      <h1 className="text-3xl font-bold">Rewards & Achievements</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white rounded-3xl p-8 shadow-lg relative overflow-hidden">
           <div className="relative z-10">
             <div className="flex items-center gap-3 mb-6">
               <div className="bg-white/20 p-3 rounded-2xl backdrop-blur-sm">
                 <Zap className="w-8 h-8" />
               </div>
               <div>
                 <p className="text-white/80 font-medium">Your Level</p>
                 <h2 className="text-3xl font-bold">Level {stats.level}</h2>
               </div>
             </div>
             
             <div className="space-y-2 mb-4">
               <div className="flex justify-between text-sm font-medium">
                 <span>{stats.points} Points</span>
                 <span>Next: Lvl {stats.level + 1} ({stats.level === 1 ? 100 : 300} pts)</span>
               </div>
               <div className="h-3 w-full bg-black/20 rounded-full overflow-hidden">
                 <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(100, (stats.points / (stats.level === 1 ? 100 : 300)) * 100)}%` }}
                    className="h-full bg-yellow-400 rounded-full" 
                 />
               </div>
             </div>
             <p className="text-sm text-white/80">Earn +10 points for every task completed!</p>
           </div>
           {/* Decor */}
           <div className="absolute -right-10 -bottom-10 opacity-10">
             <Star className="w-64 h-64" />
           </div>
        </div>

        <div className="bg-white dark:bg-gray-900 border dark:border-gray-800 rounded-3xl p-8 shadow-sm">
           <div className="flex items-center gap-3 mb-6">
             <div className="bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 p-3 rounded-2xl">
               <Award className="w-8 h-8" />
             </div>
             <div>
               <p className="text-gray-500 font-medium">Your Badges</p>
               <h2 className="text-3xl font-bold">{stats.badges.length} Unlocked</h2>
             </div>
           </div>
           
           <div className="space-y-4">
             {stats.badges.length === 0 ? (
               <div className="text-center py-6 text-gray-400 bg-gray-50 dark:bg-gray-800/50 rounded-2xl">
                 <Target className="w-10 h-10 mx-auto mb-2 opacity-50" />
                 <p>Complete tasks to unlock badges!</p>
               </div>
             ) : (
               <div className="grid gap-3">
                 {stats.badges.map(b => {
                   const BadgeInfo = BADGE_MAP[b] || { title: b, desc: 'Achievement Unlocked!', icon: Star };
                   const Icon = BadgeInfo.icon;
                   return (
                     <div key={b} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                       <div className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-600 dark:text-yellow-400 p-2 rounded-lg">
                         <Icon className="w-6 h-6" />
                       </div>
                       <div>
                         <p className="font-bold">{BadgeInfo.title}</p>
                         <p className="text-xs text-gray-500">{BadgeInfo.desc}</p>
                       </div>
                     </div>
                   )
                 })}
               </div>
             )}
             
             {/* Locked Badges Hint */}
             <div className="mt-4 border-t dark:border-gray-800 pt-4">
                <p className="text-sm font-medium text-gray-400 mb-3">Keep going to unlock:</p>
                {!stats.badges.includes('30_completions') && (
                  <div className="flex items-center gap-4 p-3 border border-dashed dark:border-gray-700 rounded-xl opacity-60 grayscale">
                    <div className="bg-gray-200 dark:bg-gray-800 p-2 rounded-lg">
                       <Trophy className="w-6 h-6 text-gray-500" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-600 dark:text-gray-400">Consistency Master</p>
                      <p className="text-xs text-gray-500">Progress: {totalCompletions}/30 completions</p>
                    </div>
                  </div>
                )}
             </div>
           </div>
        </div>
      </div>
    </motion.div>
  );
}
