import React from 'react'
import styled from 'styled-components'
import { useNavigate } from 'react-router-dom'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { Star, Trophy, BookOpen, GamepadIcon as Gamepad } from 'lucide-react'

const HomeContainer = styled.div`
  padding-bottom: 80px;
`

const Header = styled.div`
  text-align: center;
  margin-bottom: 32px;
  color: white;
`

const Title = styled.h1`
  font-size: 2.5rem;
  margin-bottom: 8px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`

const Subtitle = styled.p`
  font-size: 1.2rem;
  opacity: 0.9;

  @media (max-width: 768px) {
    font-size: 1rem;
  }
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 16px;
  margin-bottom: 32px;
`

const StatCard = styled(Card)`
  text-align: center;
  padding: 16px;
`

const StatIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
`

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
`

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: #666;
`

const ActionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-bottom: 32px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`

const ActionCard = styled(Card)`
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
  }
`

const ActionIcon = styled.div`
  width: 64px;
  height: 64px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
  color: white;
`

const ActionTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 8px;
  color: #333;
`

const ActionDescription = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 16px;
`

const GameGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 16px;
`

const GameCard = styled(Card)`
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-4px);
  }
`

const GameIcon = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 12px;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
  color: white;
`

const GameTitle = styled.h4`
  font-size: 1rem;
  margin-bottom: 8px;
  color: #333;
`

const GameDescription = styled.p`
  font-size: 0.8rem;
  color: #666;
`

const HomePage: React.FC = () => {
  const navigate = useNavigate()

  const stats = [
    { icon: Star, value: '150', label: '收集星星' },
    { icon: Trophy, value: '3', label: '获得徽章' },
    { icon: BookOpen, value: '25', label: '学习单词' },
    { icon: Gamepad, value: '12', label: '游戏次数' }
  ]

  const actions = [
    {
      icon: BookOpen,
      title: '开始学习',
      description: '学习新的英语单词',
      onClick: () => navigate('/learn'),
      color: '#667eea'
    },
    {
      icon: Gamepad,
      title: '玩游戏',
      description: '通过游戏巩固单词',
      onClick: () => navigate('/game/bubble'),
      color: '#f093fb'
    }
  ]

  const games = [
    {
      id: 'bubble',
      title: '单词泡泡龙',
      description: '点击字母组成单词',
      icon: '🫧'
    },
    {
      id: 'memory',
      title: '记忆翻翻卡',
      description: '配对单词和图片',
      icon: '🎴'
    },
    {
      id: 'puzzle',
      title: '单词拼图',
      description: '拖拽字母拼单词',
      icon: '🧩'
    },
    {
      id: 'treasure',
      title: '单词寻宝',
      description: '寻找隐藏的单词',
      icon: '🗺️'
    }
  ]

  return (
    <HomeContainer>
      <Header>
        <Title>🎮 幼儿背单词游戏</Title>
        <Subtitle>在游戏中快乐学习英语单词</Subtitle>
      </Header>

      <StatsGrid>
        {stats.map((stat, index) => (
          <StatCard key={index}>
            <StatIcon>
              <stat.icon size={24} />
            </StatIcon>
            <StatValue>{stat.value}</StatValue>
            <StatLabel>{stat.label}</StatLabel>
          </StatCard>
        ))}
      </StatsGrid>

      <ActionGrid>
        {actions.map((action, index) => (
          <ActionCard key={index} onClick={action.onClick}>
            <ActionIcon style={{ background: action.color }}>
              <action.icon size={32} />
            </ActionIcon>
            <ActionTitle>{action.title}</ActionTitle>
            <ActionDescription>{action.description}</ActionDescription>
            <Button variant="primary" size="small">
              开始
            </Button>
          </ActionCard>
        ))}
      </ActionGrid>

      <h2 style={{ color: 'white', marginBottom: '16px', textAlign: 'center' }}>
        选择游戏
      </h2>
      <GameGrid>
        {games.map((game) => (
          <GameCard
            key={game.id}
            onClick={() => navigate(`/game/${game.id}`)}
          >
            <GameIcon>
              <span style={{ fontSize: '24px' }}>{game.icon}</span>
            </GameIcon>
            <GameTitle>{game.title}</GameTitle>
            <GameDescription>{game.description}</GameDescription>
          </GameCard>
        ))}
      </GameGrid>
    </HomeContainer>
  )
}

export default HomePage