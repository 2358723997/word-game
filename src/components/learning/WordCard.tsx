import React, { useState } from 'react'
import styled from 'styled-components'
import { WordData } from '@/types'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { Volume2, Mic } from 'lucide-react'

const WordCardContainer = styled(Card)`
  text-align: center;
  max-width: 400px;
  margin: 0 auto;
  position: relative;
`

const WordImage = styled.div`
  width: 200px;
  height: 200px;
  margin: 0 auto 20px;
  background: #f0f0f0;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  color: #666;
  border: 3px solid #e0e0e0;

  @media (max-width: 768px) {
    width: 150px;
    height: 150px;
    font-size: 2rem;
  }
`

const WordText = styled.h2`
  font-size: 2.5rem;
  margin-bottom: 8px;
  color: #333;
  font-weight: bold;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const Translation = styled.p`
  font-size: 1.2rem;
  color: #666;
  margin-bottom: 24px;
`

const AudioControls = styled.div`
  display: flex;
  gap: 12px;
  justify-content: center;
  margin-bottom: 20px;
`

const RecordingIndicator = styled.div<{ isRecording: boolean }>`
  padding: 8px 16px;
  border-radius: 20px;
  background: ${props => props.isRecording ? '#ff4757' : '#f0f0f0'};
  color: ${props => props.isRecording ? 'white' : '#666'};
  font-size: 0.9rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;
`

const Feedback = styled.div<{ type: 'success' | 'error' | 'neutral' }>`
  padding: 12px;
  border-radius: 12px;
  margin-top: 16px;
  font-weight: bold;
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
`

interface WordCardProps {
  word: WordData
  onNext: (success: boolean) => void
  onPlayAudio: (word: string) => void
  onRecordAudio: () => Promise<boolean>
}

const WordCard: React.FC<WordCardProps> = ({
  word,
  onNext,
  onPlayAudio,
  onRecordAudio
}) => {
  const [isRecording, setIsRecording] = useState(false)
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | 'neutral' } | null>(null)

  const handlePlayAudio = () => {
    onPlayAudio(word.word)
  }

  const handleRecordAudio = async () => {
    if (isRecording) return

    setIsRecording(true)
    setFeedback(null)

    try {
      const isCorrect = await onRecordAudio()

      if (isCorrect) {
        setFeedback({
          message: '🎉 发音很棒！继续加油！',
          type: 'success'
        })
        onNext(true)
      } else {
        setFeedback({
          message: '💪 再试一次！你可以的！',
          type: 'error'
        })
      }
    } catch (error) {
      setFeedback({
        message: '😅 录音出现问题，请重试',
        type: 'error'
      })
    } finally {
      setIsRecording(false)
    }
  }

  const handleSkip = () => {
    onNext(false)
  }

  return (
    <WordCardContainer>
      <WordImage>
        {/* 这里应该显示实际的图片，暂时用emoji代替 */}
        {word.word === 'cat' && '🐱'}
        {word.word === 'dog' && '🐶'}
        {word.word === 'bird' && '🐦'}
        {word.word === 'fish' && '🐟'}
        {word.word === 'apple' && '🍎'}
        {word.word === 'banana' && '🍌'}
        {word.word === 'red' && '🔴'}
        {word.word === 'blue' && '🔵'}
        {!['cat', 'dog', 'bird', 'fish', 'apple', 'banana', 'red', 'blue'].includes(word.word) && '📷'}
      </WordImage>

      <WordText>{word.word}</WordText>
      <Translation>{word.translation}</Translation>

      <AudioControls>
        <Button
          variant="secondary"
          size="small"
          onClick={handlePlayAudio}
        >
          <Volume2 size={16} />
          听发音
        </Button>

        <Button
          variant={isRecording ? 'warning' : 'primary'}
          size="small"
          onClick={handleRecordAudio}
          disabled={isRecording}
        >
          <Mic size={16} />
          {isRecording ? '录音中...' : '跟读练习'}
        </Button>
      </AudioControls>

      {isRecording && (
        <RecordingIndicator isRecording={isRecording}>
          <div className="pulse" style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'white' }} />
          正在录音...
        </RecordingIndicator>
      )}

      {feedback && (
        <Feedback type={feedback.type}>
          {feedback.message}
        </Feedback>
      )}

      <div style={{ marginTop: '20px', display: 'flex', gap: '12px', justifyContent: 'center' }}>
        <Button
          variant="secondary"
          size="small"
          onClick={handleSkip}
        >
          跳过
        </Button>
        <Button
          variant="success"
          size="small"
          onClick={() => onNext(true)}
        >
          我学会了
        </Button>
      </div>
    </WordCardContainer>
  )
}

export default WordCard