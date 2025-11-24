import { WordData, ThemeData } from '@/types'

// 基础词汇数据
export const vocabularyData: Record<string, WordData[]> = {
  animals: [
    { word: 'cat', image: '/images/animals/cat.png', audio: '/audio/cat.mp3', translation: '猫', difficulty: 1, theme: 'animals' },
    { word: 'dog', image: '/images/animals/dog.png', audio: '/audio/dog.mp3', translation: '狗', difficulty: 1, theme: 'animals' },
    { word: 'bird', image: '/images/animals/bird.png', audio: '/audio/bird.mp3', translation: '鸟', difficulty: 1, theme: 'animals' },
    { word: 'fish', image: '/images/animals/fish.png', audio: '/audio/fish.mp3', translation: '鱼', difficulty: 1, theme: 'animals' },
    { word: 'rabbit', image: '/images/animals/rabbit.png', audio: '/audio/rabbit.mp3', translation: '兔子', difficulty: 2, theme: 'animals' },
    { word: 'bear', image: '/images/animals/bear.png', audio: '/audio/bear.mp3', translation: '熊', difficulty: 2, theme: 'animals' },
    { word: 'lion', image: '/images/animals/lion.png', audio: '/audio/lion.mp3', translation: '狮子', difficulty: 3, theme: 'animals' },
    { word: 'elephant', image: '/images/animals/elephant.png', audio: '/audio/elephant.mp3', translation: '大象', difficulty: 3, theme: 'animals' },
  ],
  fruits: [
    { word: 'apple', image: '/images/fruits/apple.png', audio: '/audio/apple.mp3', translation: '苹果', difficulty: 1, theme: 'fruits' },
    { word: 'banana', image: '/images/fruits/banana.png', audio: '/audio/banana.mp3', translation: '香蕉', difficulty: 1, theme: 'fruits' },
    { word: 'orange', image: '/images/fruits/orange.png', audio: '/audio/orange.mp3', translation: '橙子', difficulty: 1, theme: 'fruits' },
    { word: 'grape', image: '/images/fruits/grape.png', audio: '/audio/grape.mp3', translation: '葡萄', difficulty: 2, theme: 'fruits' },
    { word: 'strawberry', image: '/images/fruits/strawberry.png', audio: '/audio/strawberry.mp3', translation: '草莓', difficulty: 2, theme: 'fruits' },
    { word: 'watermelon', image: '/images/fruits/watermelon.png', audio: '/audio/watermelon.mp3', translation: '西瓜', difficulty: 3, theme: 'fruits' },
    { word: 'pineapple', image: '/images/fruits/pineapple.png', audio: '/audio/pineapple.mp3', translation: '菠萝', difficulty: 3, theme: 'fruits' },
  ],
  colors: [
    { word: 'red', image: '/images/colors/red.png', audio: '/audio/red.mp3', translation: '红色', difficulty: 1, theme: 'colors' },
    { word: 'blue', image: '/images/colors/blue.png', audio: '/audio/blue.mp3', translation: '蓝色', difficulty: 1, theme: 'colors' },
    { word: 'green', image: '/images/colors/green.png', audio: '/audio/green.mp3', translation: '绿色', difficulty: 1, theme: 'colors' },
    { word: 'yellow', image: '/images/colors/yellow.png', audio: '/audio/yellow.mp3', translation: '黄色', difficulty: 1, theme: 'colors' },
    { word: 'purple', image: '/images/colors/purple.png', audio: '/audio/purple.mp3', translation: '紫色', difficulty: 2, theme: 'colors' },
    { word: 'orange', image: '/images/colors/orange.png', audio: '/audio/orange.mp3', translation: '橙色', difficulty: 2, theme: 'colors' },
    { word: 'pink', image: '/images/colors/pink.png', audio: '/audio/pink.mp3', translation: '粉色', difficulty: 2, theme: 'colors' },
  ],
  numbers: [
    { word: 'one', image: '/images/numbers/one.png', audio: '/audio/one.mp3', translation: '一', difficulty: 1, theme: 'numbers' },
    { word: 'two', image: '/images/numbers/two.png', audio: '/audio/two.mp3', translation: '二', difficulty: 1, theme: 'numbers' },
    { word: 'three', image: '/images/numbers/three.png', audio: '/audio/three.mp3', translation: '三', difficulty: 1, theme: 'numbers' },
    { word: 'four', image: '/images/numbers/four.png', audio: '/audio/four.mp3', translation: '四', difficulty: 2, theme: 'numbers' },
    { word: 'five', image: '/images/numbers/five.png', audio: '/audio/five.mp3', translation: '五', difficulty: 2, theme: 'numbers' },
    { word: 'six', image: '/images/numbers/six.png', audio: '/audio/six.mp3', translation: '六', difficulty: 2, theme: 'numbers' },
    { word: 'seven', image: '/images/numbers/seven.png', audio: '/audio/seven.mp3', translation: '七', difficulty: 3, theme: 'numbers' },
    { word: 'eight', image: '/images/numbers/eight.png', audio: '/audio/eight.mp3', translation: '八', difficulty: 3, theme: 'numbers' },
    { word: 'nine', image: '/images/numbers/nine.png', audio: '/audio/nine.mp3', translation: '九', difficulty: 3, theme: 'numbers' },
    { word: 'ten', image: '/images/numbers/ten.png', audio: '/audio/ten.mp3', translation: '十', difficulty: 3, theme: 'numbers' },
  ]
}

// 主题数据
export const themeData: ThemeData[] = [
  {
    id: 'animals',
    name: '动物世界',
    description: '认识可爱的动物朋友们',
    icon: '🐶',
    words: vocabularyData.animals,
    unlocked: true,
    difficulty: 1
  },
  {
    id: 'fruits',
    name: '水果乐园',
    description: '品尝美味的水果',
    icon: '🍎',
    words: vocabularyData.fruits,
    unlocked: true,
    difficulty: 1
  },
  {
    id: 'colors',
    name: '色彩王国',
    description: '探索五彩斑斓的世界',
    icon: '🎨',
    words: vocabularyData.colors,
    unlocked: true,
    difficulty: 1
  },
  {
    id: 'numbers',
    name: '数字城堡',
    description: '学习有趣的数字',
    icon: '🔢',
    words: vocabularyData.numbers,
    unlocked: false,
    difficulty: 2
  }
]

// 获取主题词汇
export function getWordsByTheme(themeId: string): WordData[] {
  return vocabularyData[themeId] || []
}

// 获取随机单词
export function getRandomWord(themeId?: string, difficulty?: number): WordData {
  let words: WordData[] = []

  if (themeId) {
    words = getWordsByTheme(themeId)
  } else {
    // 合并所有主题的单词
    words = Object.values(vocabularyData).flat()
  }

  if (difficulty) {
    words = words.filter(word => word.difficulty === difficulty)
  }

  if (words.length === 0) {
    throw new Error('No words found for the specified criteria')
  }

  return words[Math.floor(Math.random() * words.length)]
}

// 获取多个随机单词
export function getRandomWords(count: number, themeId?: string, difficulty?: number): WordData[] {
  const words: WordData[] = []
  const usedWords = new Set<string>()

  while (words.length < count && usedWords.size < getAllWords().length) {
    const word = getRandomWord(themeId, difficulty)
    if (!usedWords.has(word.word)) {
      words.push(word)
      usedWords.add(word.word)
    }
  }

  return words
}

// 获取所有单词
export function getAllWords(): WordData[] {
  return Object.values(vocabularyData).flat()
}

// 根据难度获取单词
export function getWordsByDifficulty(difficulty: number): WordData[] {
  return getAllWords().filter(word => word.difficulty === difficulty)
}