import { useState, useEffect, useRef } from 'react'
import styled from 'styled-components'
import { WordData } from '@/types'
import Button from '../ui/Button'
import { useGameStore } from '@/stores/gameStore'

const GameContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  height: 100%;
`

const TargetWord = styled.div`
  font-size: 2rem;
  font-weight: bold;
  color: #333;
  text-align: center;
  margin: 20px 0;
  min-height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
`

const BubbleContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 15px;
  max-width: 400px;
  margin: 0 auto;
`

const Bubble = styled.button<{ selected: boolean; isTarget: boolean }>`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  border: none;
  font-size: 1.5rem;
  font-weight: bold;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  position: relative;
  user-select: none;

  /* 目标字母样式 */
  ${props => props.isTarget && `
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 4px 8px rgba(102, 126, 234, 0.3);
  `}

  /* 干扰字母样式 */
  ${props => !props.isTarget && `
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: white;
    box-shadow: 0 4px 8px rgba(245, 87, 108, 0.3);
  `}

  /* 选中状态 */
  ${props => props.selected && `
    transform: scale(1.1);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
  `}

  &:hover {
    transform: scale(1.05);
  }

  &:active {
    transform: scale(0.95);
  }

  /* 触摸设备优化 */
  @media (hover: none) {
    &:hover {
      transform: none;
    }
  }
`


const SelectedLetter = styled.div`
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  font-weight: bold;
  box-shadow: 0 4px 8px rgba(79, 172, 254, 0.3);
  animation: bounce 0.5s ease;
`

const GameControls = styled.div`
  display: flex;
  gap: 12px;
  margin-top: 20px;
`

const Feedback = styled.div<{ type: 'success' | 'error' | 'neutral' }>`
  padding: 16px;
  border-radius: 12px;
  text-align: center;
  font-weight: bold;
  font-size: 1.1rem;
  margin: 10px 0;
  background: ${props => {
    switch (props.type) {
      case 'success':
        return '#d4edda'
      case 'error':
        return '#f8d7da'
      default:
        return '#e2e3e5'
    }
  }};
  color: ${props => {
    switch (props.type) {
      case 'success':
        return '#155724'
      case 'error':
        return '#721c24'
      default:
        return '#383d41'
    }
  }};
  animation: pulse 0.5s ease;
`

interface BubbleGameProps {
  word: WordData
  onComplete: (success: boolean) => void
}

const BubbleGame: React.FC<BubbleGameProps> = ({ word, onComplete }: BubbleGameProps) => {
  const { selectedLetters, selectLetter, clearSelection, checkWordCompletion } = useGameStore()
  const [bubbles, setBubbles] = useState<Array<{ letter: string; isTarget: boolean }>>([])
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | 'neutral' } | null>(null)
  const timerRef = useRef<number>()

  // 生成字母泡泡
  useEffect(() => {
    generateBubbles()
  }, [word])

  const generateBubbles = () => {
    const targetLetters = word.word.split('')
    const distractors = generateDistractors(targetLetters, 6)

    const allLetters = [...targetLetters, ...distractors]
      .sort(() => Math.random() - 0.5)
      .map(letter => ({
        letter,
        isTarget: targetLetters.includes(letter)
      }))

    setBubbles(allLetters)
    clearSelection()
    setFeedback(null)
  }

  const generateDistractors = (targetLetters: string[], count: number): string[] => {
    const alphabet = 'abcdefghijklmnopqrstuvwxyz'
    const distractors: string[] = []

    while (distractors.length < count) {
      const randomLetter = alphabet[Math.floor(Math.random() * alphabet.length)]
      if (!targetLetters.includes(randomLetter) && !distractors.includes(randomLetter)) {
        distractors.push(randomLetter)
      }
    }

    return distractors
  }

  const handleBubbleClick = (letter: string) => {
    selectLetter(letter)

    // 检查是否完成单词
    if (checkWordCompletion()) {
      showFeedback('🎉 太棒了！单词拼写正确！', 'success')
      setTimeout(() => {
        onComplete(true)
      }, 1500)
    }
  }

  const showFeedback = (message: string, type: 'success' | 'error' | 'neutral') => {
    setFeedback({ message, type })

    if (timerRef.current) {
      clearTimeout(timerRef.current)
    }

    timerRef.current = setTimeout(() => {
      setFeedback(null)
    }, 2000)
  }

  const handleClear = () => {
    clearSelection()
  }

  const handleSkip = () => {
    onComplete(false)
  }

  return (
    <GameContainer>
      <TargetWord>
        {selectedLetters.length > 0 ? (
          selectedLetters.map((letter, index) => (
            <SelectedLetter key={index}>
              {letter}
            </SelectedLetter>
          ))
        ) : (
          <span style={{ opacity: 0.5 }}>点击字母组成单词</span>
        )}
      </TargetWord>

      {feedback && (
        <Feedback type={feedback.type}>
          {feedback.message}
        </Feedback>
      )}

      <BubbleContainer>
        {bubbles.map((bubble, index) => (
          <Bubble
            key={index}
            selected={selectedLetters.includes(bubble.letter)}
            isTarget={bubble.isTarget}
            onClick={() => handleBubbleClick(bubble.letter)}
          >
            {bubble.letter.toUpperCase()}
          </Bubble>
        ))}
      </BubbleContainer>

      <GameControls>
        <Button
          variant="secondary"
          size="small"
          onClick={handleClear}
          disabled={selectedLetters.length === 0}
        >
          清除
        </Button>
        <Button
          variant="warning"
          size="small"
          onClick={handleSkip}
        >
          跳过
        </Button>
      </GameControls>
    </GameContainer>
  )
}

export default BubbleGame