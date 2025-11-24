import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { UserData, UserProfile, LearningProgress, Achievements, UserSettings } from '@/types'

// 默认用户数据
const defaultUserData: UserData = {
  profile: {
    name: '小朋友',
    level: 1,
    totalStars: 0,
    currentPet: 'panda',
    experience: 0
  },
  progress: {
    completedThemes: [],
    wordMastery: {},
    gameScores: {},
    lastPlayed: new Date().toISOString()
  },
  achievements: {
    badges: [],
    unlockedGames: ['bubble', 'memory'],
    completedChallenges: []
  },
  settings: {
    soundEnabled: true,
    voiceGuidance: true,
    difficulty: 'medium',
    dailyLimit: 30,
    theme: 'light'
  }
}

interface UserStore {
  userData: UserData
  // 用户资料操作
  updateProfile: (profile: Partial<UserProfile>) => void
  addStars: (stars: number) => void
  addExperience: (exp: number) => void
  levelUp: () => void

  // 学习进度操作
  updateProgress: (progress: Partial<LearningProgress>) => void
  completeTheme: (themeId: string) => void
  updateWordMastery: (word: string, isCorrect: boolean) => void
  updateGameScore: (gameType: string, score: number, time?: number) => void

  // 成就操作
  updateAchievements: (achievements: Partial<Achievements>) => void
  unlockBadge: (badgeId: string) => void
  unlockGame: (gameType: string) => void

  // 设置操作
  updateSettings: (settings: Partial<UserSettings>) => void
  toggleSound: () => void
  toggleVoiceGuidance: () => void

  // 数据管理
  resetProgress: () => void
  exportData: () => string
  importData: (data: string) => void
}

export const useUserStore = create<UserStore>()(
  persist(
    (set, get) => ({
      userData: defaultUserData,

      // 用户资料操作
      updateProfile: (profile) =>
        set((state) => ({
          userData: {
            ...state.userData,
            profile: { ...state.userData.profile, ...profile }
          }
        })),

      addStars: (stars) =>
        set((state) => ({
          userData: {
            ...state.userData,
            profile: {
              ...state.userData.profile,
              totalStars: state.userData.profile.totalStars + stars
            }
          }
        })),

      addExperience: (exp) => {
        set((state) => {
          const newExp = state.userData.profile.experience + exp
          const nextLevelExp = state.userData.profile.level * 200

          // 检查是否升级
          if (newExp >= nextLevelExp) {
            return {
              userData: {
                ...state.userData,
                profile: {
                  ...state.userData.profile,
                  level: state.userData.profile.level + 1,
                  experience: newExp - nextLevelExp
                }
              }
            }
          }

          return {
            userData: {
              ...state.userData,
              profile: {
                ...state.userData.profile,
                experience: newExp
              }
            }
          }
        })
      },

      levelUp: () =>
        set((state) => ({
          userData: {
            ...state.userData,
            profile: {
              ...state.userData.profile,
              level: state.userData.profile.level + 1,
              experience: 0
            }
          }
        })),

      // 学习进度操作
      updateProgress: (progress) =>
        set((state) => ({
          userData: {
            ...state.userData,
            progress: { ...state.userData.progress, ...progress }
          }
        })),

      completeTheme: (themeId) =>
        set((state) => {
          const completedThemes = state.userData.progress.completedThemes.includes(themeId)
            ? state.userData.progress.completedThemes
            : [...state.userData.progress.completedThemes, themeId]

          return {
            userData: {
              ...state.userData,
              progress: {
                ...state.userData.progress,
                completedThemes
              }
            }
          }
        }),

      updateWordMastery: (word, isCorrect) =>
        set((state) => {
          const currentMastery = state.userData.progress.wordMastery[word] || {
            attempts: 0,
            correct: 0,
            lastPracticed: new Date().toISOString(),
            mastered: false
          }

          const newMastery = {
            ...currentMastery,
            attempts: currentMastery.attempts + 1,
            correct: isCorrect ? currentMastery.correct + 1 : currentMastery.correct,
            lastPracticed: new Date().toISOString(),
            mastered: currentMastery.correct + (isCorrect ? 1 : 0) >= 3 // 正确3次算掌握
          }

          return {
            userData: {
              ...state.userData,
              progress: {
                ...state.userData.progress,
                wordMastery: {
                  ...state.userData.progress.wordMastery,
                  [word]: newMastery
                }
              }
            }
          }
        }),

      updateGameScore: (gameType, score, time) =>
        set((state) => {
          const currentScore = state.userData.progress.gameScores[gameType] || {
            bestScore: 0,
            playCount: 0,
            bestTime: time || 0
          }

          const newScore = {
            bestScore: Math.max(currentScore.bestScore, score),
            playCount: currentScore.playCount + 1,
            bestTime: time ? Math.min(currentScore.bestTime || Infinity, time) : currentScore.bestTime
          }

          return {
            userData: {
              ...state.userData,
              progress: {
                ...state.userData.progress,
                gameScores: {
                  ...state.userData.progress.gameScores,
                  [gameType]: newScore
                },
                lastPlayed: new Date().toISOString()
              }
            }
          }
        }),

      // 成就操作
      updateAchievements: (achievements) =>
        set((state) => ({
          userData: {
            ...state.userData,
            achievements: { ...state.userData.achievements, ...achievements }
          }
        })),

      unlockBadge: (badgeId) =>
        set((state) => {
          const badges = state.userData.achievements.badges.includes(badgeId)
            ? state.userData.achievements.badges
            : [...state.userData.achievements.badges, badgeId]

          return {
            userData: {
              ...state.userData,
              achievements: {
                ...state.userData.achievements,
                badges
              }
            }
          }
        }),

      unlockGame: (gameType) =>
        set((state) => {
          const unlockedGames = state.userData.achievements.unlockedGames.includes(gameType)
            ? state.userData.achievements.unlockedGames
            : [...state.userData.achievements.unlockedGames, gameType]

          return {
            userData: {
              ...state.userData,
              achievements: {
                ...state.userData.achievements,
                unlockedGames
              }
            }
          }
        }),

      // 设置操作
      updateSettings: (settings) =>
        set((state) => ({
          userData: {
            ...state.userData,
            settings: { ...state.userData.settings, ...settings }
          }
        })),

      toggleSound: () =>
        set((state) => ({
          userData: {
            ...state.userData,
            settings: {
              ...state.userData.settings,
              soundEnabled: !state.userData.settings.soundEnabled
            }
          }
        })),

      toggleVoiceGuidance: () =>
        set((state) => ({
          userData: {
            ...state.userData,
            settings: {
              ...state.userData.settings,
              voiceGuidance: !state.userData.settings.voiceGuidance
            }
          }
        })),

      // 数据管理
      resetProgress: () =>
        set((state) => ({
          userData: {
            ...state.userData,
            progress: defaultUserData.progress,
            achievements: defaultUserData.achievements
          }
        })),

      exportData: () => {
        const state = get()
        return JSON.stringify(state.userData, null, 2)
      },

      importData: (data) => {
        try {
          const importedData = JSON.parse(data) as UserData
          set({ userData: importedData })
        } catch (error) {
          console.error('导入数据失败:', error)
        }
      }
    }),
    {
      name: 'word-game-user-data',
      partialize: (state) => ({ userData: state.userData })
    }
  )
)