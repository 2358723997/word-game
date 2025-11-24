// 单词数据类型
export interface WordData {
  word: string
  image: string
  audio: string
  translation: string
  difficulty: number
  theme: string
}

// 用户数据类型
export interface UserProfile {
  name: string
  level: number
  totalStars: number
  currentPet: string
  experience: number
}

// 学习进度数据
export interface WordMastery {
  attempts: number
  correct: number
  lastPracticed: string
  mastered: boolean
}

// 游戏分数数据
export interface GameScore {
  bestScore: number
  playCount: number
  bestTime?: number
}

// 学习进度
export interface LearningProgress {
  completedThemes: string[]
  wordMastery: Record<string, WordMastery>
  gameScores: Record<string, GameScore>
  lastPlayed: string
}

// 成就数据
export interface Achievements {
  badges: string[]
  unlockedGames: string[]
  completedChallenges: string[]
}

// 用户设置
export interface UserSettings {
  soundEnabled: boolean
  voiceGuidance: boolean
  difficulty: 'easy' | 'medium' | 'hard'
  dailyLimit: number
  theme: 'light' | 'dark'
}

// 完整用户数据
export interface UserData {
  profile: UserProfile
  progress: LearningProgress
  achievements: Achievements
  settings: UserSettings
}

// 游戏类型
export type GameType = 'bubble' | 'memory' | 'puzzle' | 'treasure'

// 游戏状态
export interface GameState {
  isPlaying: boolean
  score: number
  timeLeft: number
  currentWord: WordData | null
  isCompleted: boolean
}

// 主题数据
export interface ThemeData {
  id: string
  name: string
  description: string
  icon: string
  words: WordData[]
  unlocked: boolean
  difficulty: number
}

// 宠物数据
export interface PetData {
  id: string
  name: string
  level: number
  happiness: number
  hunger: number
  image: string
  unlocked: boolean
}

// 奖励数据
export interface RewardData {
  type: 'star' | 'badge' | 'pet' | 'theme'
  value: number
  name: string
  description: string
  icon: string
}

// 语音录制结果
export interface SpeechResult {
  audioBlob: Blob | null
  duration: number
  similarity: number
  isCorrect: boolean
}

// 游戏配置
export interface GameConfig {
  timeLimit: number
  wordCount: number
  difficulty: 'easy' | 'medium' | 'hard'
  theme: string
}