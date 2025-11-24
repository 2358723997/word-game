import { create } from 'zustand'
import { GameState, GameType, GameConfig, WordData } from '@/types'
import { getRandomWords } from '@/data/vocabulary'

interface GameStore {
  // 游戏状态
  currentGame: GameType | null
  gameState: GameState
  gameConfig: GameConfig
  currentWords: WordData[]
  selectedLetters: string[]
  matchedPairs: number
  flippedCards: number[]

  // 游戏操作
  startGame: (gameType: GameType, config?: Partial<GameConfig>) => void
  endGame: () => void
  resetGame: () => void
  updateScore: (score: number) => void
  updateTime: (time: number) => void

  // 单词泡泡龙游戏
  selectLetter: (letter: string) => void
  clearSelection: () => void
  checkWordCompletion: () => boolean

  // 记忆翻翻卡游戏
  flipCard: (cardIndex: number) => void
  checkCardMatch: () => boolean
  resetCards: () => void

  // 通用游戏方法
  getNextWord: () => WordData | null
  completeWord: (success: boolean) => void
}

const defaultGameState: GameState = {
  isPlaying: false,
  score: 0,
  timeLeft: 60,
  currentWord: null,
  isCompleted: false
}

const defaultGameConfig: GameConfig = {
  timeLimit: 60,
  wordCount: 5,
  difficulty: 'medium',
  theme: 'animals'
}

export const useGameStore = create<GameStore>((set, get) => ({
  // 初始状态
  currentGame: null,
  gameState: defaultGameState,
  gameConfig: defaultGameConfig,
  currentWords: [],
  selectedLetters: [],
  matchedPairs: 0,
  flippedCards: [],

  // 游戏操作
  startGame: (gameType, config = {}) => {
    const mergedConfig = { ...defaultGameConfig, ...config }
    const words = getRandomWords(mergedConfig.wordCount, mergedConfig.theme)

    set({
      currentGame: gameType,
      gameState: {
        ...defaultGameState,
        isPlaying: true,
        timeLeft: mergedConfig.timeLimit,
        currentWord: words[0] || null
      },
      gameConfig: mergedConfig,
      currentWords: words,
      selectedLetters: [],
      matchedPairs: 0,
      flippedCards: []
    })
  },

  endGame: () => {
    const state = get()
    set({
      gameState: {
        ...state.gameState,
        isPlaying: false,
        isCompleted: true
      }
    })
  },

  resetGame: () => {
    set({
      gameState: defaultGameState,
      selectedLetters: [],
      matchedPairs: 0,
      flippedCards: []
    })
  },

  updateScore: (score) => {
    set((state) => ({
      gameState: {
        ...state.gameState,
        score: state.gameState.score + score
      }
    }))
  },

  updateTime: (time) => {
    set((state) => ({
      gameState: {
        ...state.gameState,
        timeLeft: time
      }
    }))
  },

  // 单词泡泡龙游戏方法
  selectLetter: (letter) => {
    const state = get()
    const newSelectedLetters = [...state.selectedLetters, letter]

    set({
      selectedLetters: newSelectedLetters
    })

    // 检查是否完成单词
    if (state.gameState.currentWord && newSelectedLetters.join('') === state.gameState.currentWord.word) {
      state.completeWord(true)
    }
  },

  clearSelection: () => {
    set({
      selectedLetters: []
    })
  },

  checkWordCompletion: () => {
    const state = get()
    return state.gameState.currentWord?.word === state.selectedLetters.join('')
  },

  // 记忆翻翻卡游戏方法
  flipCard: (cardIndex) => {
    const state = get()
    const newFlippedCards = [...state.flippedCards, cardIndex]

    set({
      flippedCards: newFlippedCards
    })

    // 检查是否有一对卡片翻开
    if (newFlippedCards.length === 2) {
      setTimeout(() => {
        state.checkCardMatch()
      }, 1000)
    }
  },

  checkCardMatch: () => {
    const state = get()
    if (state.flippedCards.length !== 2) return false

    const [card1Index, card2Index] = state.flippedCards
    const card1 = state.currentWords[Math.floor(card1Index / 2)]
    const card2 = state.currentWords[Math.floor(card2Index / 2)]

    const isMatch = card1 && card2 && card1.word === card2.word

    if (isMatch) {
      set({
        matchedPairs: state.matchedPairs + 1,
        flippedCards: []
      })

      // 检查游戏是否完成
      if (state.matchedPairs + 1 === state.currentWords.length) {
        state.endGame()
      }
    } else {
      set({
        flippedCards: []
      })
    }

    return isMatch
  },

  resetCards: () => {
    set({
      flippedCards: [],
      matchedPairs: 0
    })
  },

  // 通用游戏方法
  getNextWord: () => {
    const state = get()
    const currentIndex = state.currentWords.findIndex(
      word => word.word === state.gameState.currentWord?.word
    )

    if (currentIndex < state.currentWords.length - 1) {
      const nextWord = state.currentWords[currentIndex + 1]
      set({
        gameState: {
          ...state.gameState,
          currentWord: nextWord
        },
        selectedLetters: []
      })
      return nextWord
    } else {
      state.endGame()
      return null
    }
  },

  completeWord: (success) => {
    const state = get()

    if (success) {
      state.updateScore(10) // 成功完成单词获得10分

      // 获取下一个单词
      const nextWord = state.getNextWord()
      if (!nextWord) {
        state.endGame()
      }
    } else {
      state.clearSelection()
    }
  }
}))