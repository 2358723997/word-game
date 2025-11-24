import React from 'react'
import { useParams } from 'react-router-dom'
import styled from 'styled-components'
import Card from '../ui/Card'
import Button from '../ui/Button'

const GameContainer = styled.div`
  padding-bottom: 80px;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
`

const GameHeader = styled.div`
  text-align: center;
  margin-bottom: 24px;
  color: white;
`

const GameTitle = styled.h1`
  font-size: 2rem;
  margin-bottom: 8px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
`

const GameDescription = styled.p`
  font-size: 1.1rem;
  opacity: 0.9;
`

const GameArea = styled(Card)`
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  margin-bottom: 20px;
`

const GameContent = styled.div`
  text-align: center;
  width: 100%;
`

const GameIcon = styled.div`
  font-size: 4rem;
  margin-bottom: 24px;
`

const GameInstructions = styled.div`
  background: #f8f9fa;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 24px;
  text-align: left;
`

const InstructionTitle = styled.h3`
  color: #333;
  margin-bottom: 12px;
  font-size: 1.1rem;
`

const InstructionList = styled.ul`
  color: #666;
  line-height: 1.6;
  padding-left: 20px;
`

const InstructionItem = styled.li`
  margin-bottom: 8px;
`

const GameControls = styled.div`
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
`

const GameStats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  margin-bottom: 20px;
`

const StatCard = styled(Card)`
  text-align: center;
  padding: 12px;
`

const StatValue = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #667eea;
  margin-bottom: 4px;
`

const StatLabel = styled.div`
  font-size: 0.8rem;
  color: #666;
`

const gameConfigs = {
  bubble: {
    title: '单词泡泡龙',
    icon: '🫧',
    description: '点击字母泡泡组成目标单词',
    instructions: [
      '观察目标单词的拼写',
      '点击正确的字母泡泡组成单词',
      '在时间限制内完成获得星星奖励',
      '错误不会扣分，可以重试'
    ],
    stats: [
      { label: '最高分', value: '85' },
      { label: '游戏次数', value: '10' },
      { label: '平均时间', value: '45s' }
    ]
  },
  memory: {
    title: '记忆翻翻卡',
    icon: '🎴',
    description: '配对单词和图片的翻牌游戏',
    instructions: [
      '点击卡片翻开查看内容',
      '找到单词和对应的图片配对',
      '记住卡片位置提高匹配效率',
      '用最少步数完成所有配对'
    ],
    stats: [
      { label: '最佳时间', value: '32s' },
      { label: '游戏次数', value: '8' },
      { label: '成功率', value: '75%' }
    ]
  },
  puzzle: {
    title: '单词拼图',
    icon: '🧩',
    description: '拖拽字母到正确位置拼写单词',
    instructions: [
      '观察目标单词的图片和发音',
      '将打乱的字母拖到正确位置',
      '完成拼图获得星星奖励',
      '可以点击字母听到发音提示'
    ],
    stats: [
      { label: '完成数', value: '15' },
      { label: '游戏次数', value: '12' },
      { label: '准确率', value: '88%' }
    ]
  },
  treasure: {
    title: '单词寻宝',
    icon: '🗺️',
    description: '在场景中寻找隐藏的单词物品',
    instructions: [
      '探索不同的场景和背景',
      '点击隐藏的物品学习对应单词',
      '收集所有物品解锁新场景',
      '发现隐藏的惊喜和奖励'
    ],
    stats: [
      { label: '发现物品', value: '28' },
      { label: '解锁场景', value: '3' },
      { label: '探索进度', value: '65%' }
    ]
  }
}

const GamePage: React.FC = () => {
  const { gameType } = useParams<{ gameType: string }>()
  const config = gameConfigs[gameType as keyof typeof gameConfigs] || gameConfigs.bubble

  const handleStartGame = () => {
    alert(`开始游戏: ${config.title}`)
    // 这里会跳转到具体的游戏界面
  }

  const handlePractice = () => {
    alert(`进入练习模式: ${config.title}`)
  }

  return (
    <GameContainer>
      <GameHeader>
        <GameTitle>{config.title}</GameTitle>
        <GameDescription>{config.description}</GameDescription>
      </GameHeader>

      <GameStats>
        {config.stats.map((stat, index) => (
          <StatCard key={index}>
            <StatValue>{stat.value}</StatValue>
            <StatLabel>{stat.label}</StatLabel>
          </StatCard>
        ))}
      </GameStats>

      <GameArea>
        <GameContent>
          <GameIcon>{config.icon}</GameIcon>

          <GameInstructions>
            <InstructionTitle>游戏说明</InstructionTitle>
            <InstructionList>
              {config.instructions.map((instruction, index) => (
                <InstructionItem key={index}>
                  {instruction}
                </InstructionItem>
              ))}
            </InstructionList>
          </GameInstructions>

          <GameControls>
            <Button
              variant="primary"
              size="large"
              onClick={handleStartGame}
            >
              开始游戏
            </Button>
            <Button
              variant="secondary"
              size="large"
              onClick={handlePractice}
            >
              练习模式
            </Button>
          </GameControls>
        </GameContent>
      </GameArea>
    </GameContainer>
  )
}

export default GamePage