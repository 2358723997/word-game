import React from 'react'
import styled from 'styled-components'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { themeData } from '@/data/vocabulary'

const LearningContainer = styled.div`
  padding-bottom: 80px;
`

const Header = styled.div`
  text-align: center;
  margin-bottom: 32px;
  color: white;
`

const Title = styled.h1`
  font-size: 2rem;
  margin-bottom: 8px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    font-size: 1.5rem;
  }
`

const Subtitle = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`

const ThemeGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 20px;
`

const ThemeCard = styled(Card)<{ unlocked: boolean }>`
  text-align: center;
  cursor: ${props => props.unlocked ? 'pointer' : 'not-allowed'};
  opacity: ${props => props.unlocked ? 1 : 0.6};
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  }

  ${props => props.unlocked && `
    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
    }
  `}
`

const ThemeIcon = styled.div`
  font-size: 3rem;
  margin-bottom: 16px;
`

const ThemeTitle = styled.h3`
  font-size: 1.3rem;
  margin-bottom: 8px;
  color: #333;
`

const ThemeDescription = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 16px;
  line-height: 1.4;
`

const ThemeStats = styled.div`
  display: flex;
  justify-content: space-between;
  margin-bottom: 16px;
  padding: 12px;
  background: #f8f9fa;
  border-radius: 12px;
  font-size: 0.8rem;
`

const StatItem = styled.div`
  text-align: center;
`

const StatValue = styled.div`
  font-weight: bold;
  color: #667eea;
  font-size: 1rem;
`

const StatLabel = styled.div`
  color: #666;
  font-size: 0.7rem;
`

const LockOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.9);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: #666;
`

const LockIcon = styled.div`
  font-size: 2rem;
  margin-bottom: 8px;
`

const LockText = styled.div`
  font-size: 0.9rem;
  text-align: center;
`

const LearningPage: React.FC = () => {
  const handleThemeSelect = (themeId: string, unlocked: boolean) => {
    if (unlocked) {
      // 这里可以跳转到具体主题的学习页面
      alert(`开始学习主题: ${themeId}`)
    }
  }

  const getThemeStats = (themeId: string) => {
    // 模拟统计数据
    return {
      totalWords: themeData.find(t => t.id === themeId)?.words.length || 0,
      learnedWords: Math.floor(Math.random() * 8),
      progress: Math.floor(Math.random() * 100)
    }
  }

  return (
    <LearningContainer>
      <Header>
        <Title>📚 学习中心</Title>
        <Subtitle>选择主题开始学习新的英语单词</Subtitle>
      </Header>

      <ThemeGrid>
        {themeData.map((theme) => {
          const stats = getThemeStats(theme.id)

          return (
            <ThemeCard
              key={theme.id}
              unlocked={theme.unlocked}
              onClick={() => handleThemeSelect(theme.id, theme.unlocked)}
            >
              <ThemeIcon>{theme.icon}</ThemeIcon>
              <ThemeTitle>{theme.name}</ThemeTitle>
              <ThemeDescription>{theme.description}</ThemeDescription>

              <ThemeStats>
                <StatItem>
                  <StatValue>{stats.totalWords}</StatValue>
                  <StatLabel>总单词</StatLabel>
                </StatItem>
                <StatItem>
                  <StatValue>{stats.learnedWords}</StatValue>
                  <StatLabel>已学习</StatLabel>
                </StatItem>
                <StatItem>
                  <StatValue>{stats.progress}%</StatValue>
                  <StatLabel>进度</StatLabel>
                </StatItem>
              </ThemeStats>

              <Button
                variant={theme.unlocked ? 'primary' : 'secondary'}
                size="medium"
                disabled={!theme.unlocked}
                fullWidth
              >
                {theme.unlocked ? '开始学习' : '需要解锁'}
              </Button>

              {!theme.unlocked && (
                <LockOverlay>
                  <LockIcon>🔒</LockIcon>
                  <LockText>
                    完成前置主题
                    <br />
                    即可解锁
                  </LockText>
                </LockOverlay>
              )}
            </ThemeCard>
          )
        })}
      </ThemeGrid>
    </LearningContainer>
  )
}

export default LearningPage