import React from 'react'
import styled from 'styled-components'
import Card from '../ui/Card'
import Button from '../ui/Button'
import { Star, Trophy, Settings, Download, Share2 } from 'lucide-react'

const ProfileContainer = styled.div`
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
`

const UserCard = styled(Card)`
  text-align: center;
  margin-bottom: 24px;
`

const Avatar = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  margin: 0 auto 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 2rem;
  font-weight: bold;
`

const UserName = styled.h2`
  font-size: 1.5rem;
  margin-bottom: 8px;
  color: #333;
`

const UserLevel = styled.div`
  color: #667eea;
  font-weight: bold;
  margin-bottom: 16px;
`

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  margin-bottom: 24px;
`

const StatItem = styled(Card)`
  text-align: center;
  padding: 16px;
`

const StatIcon = styled.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 8px;
  background: #f0f0f0;
  color: #667eea;
`

const StatValue = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #333;
  margin-bottom: 4px;
`

const StatLabel = styled.div`
  font-size: 0.8rem;
  color: #666;
`

const Section = styled(Card)`
  margin-bottom: 20px;
`

const SectionTitle = styled.h3`
  font-size: 1.2rem;
  margin-bottom: 16px;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
`

const BadgesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(80px, 1fr));
  gap: 12px;
`

const Badge = styled.div<{ unlocked: boolean }>`
  text-align: center;
  padding: 12px;
  border-radius: 12px;
  background: ${props => props.unlocked ? '#e3f2fd' : '#f5f5f5'};
  color: ${props => props.unlocked ? '#1976d2' : '#999'};
  border: 2px solid ${props => props.unlocked ? '#1976d2' : '#ddd'};
`

const BadgeIcon = styled.div`
  font-size: 1.5rem;
  margin-bottom: 8px;
`

const BadgeName = styled.div`
  font-size: 0.7rem;
  font-weight: bold;
`

const ActionGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
`

const ActionButton = styled(Button)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`

const ProgressBar = styled.div`
  background: #f0f0f0;
  border-radius: 10px;
  height: 8px;
  margin: 8px 0;
  overflow: hidden;
`

const ProgressFill = styled.div<{ progress: number }>`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  height: 100%;
  width: ${props => props.progress}%;
  border-radius: 10px;
  transition: width 0.3s ease;
`

const ProfilePage: React.FC = () => {
  const userData = {
    name: '小朋友',
    level: 3,
    stars: 150,
    experience: 450,
    nextLevelExp: 600,
    totalWords: 25,
    gamesPlayed: 12,
    badges: ['animalExpert', 'fruitMaster'],
    achievements: 3
  }

  const badges = [
    { id: 'animalExpert', name: '动物专家', icon: '🐶', unlocked: true },
    { id: 'fruitMaster', name: '水果大师', icon: '🍎', unlocked: true },
    { id: 'colorWizard', name: '色彩巫师', icon: '🎨', unlocked: false },
    { id: 'numberNinja', name: '数字忍者', icon: '🔢', unlocked: false },
    { id: 'gameChampion', name: '游戏冠军', icon: '🏆', unlocked: false },
    { id: 'learningStar', name: '学习之星', icon: '⭐', unlocked: false }
  ]

  const progress = Math.round((userData.experience / userData.nextLevelExp) * 100)

  const handleExportData = () => {
    alert('导出学习数据')
  }

  const handleShareProgress = () => {
    alert('分享学习进度')
  }

  const handleSettings = () => {
    alert('打开设置')
  }

  return (
    <ProfileContainer>
      <Header>
        <Title>👤 我的档案</Title>
      </Header>

      <UserCard>
        <Avatar>
          {userData.name.charAt(0)}
        </Avatar>
        <UserName>{userData.name}</UserName>
        <UserLevel>等级 {userData.level}</UserLevel>

        <ProgressBar>
          <ProgressFill progress={progress} />
        </ProgressBar>
        <div style={{ fontSize: '0.8rem', color: '#666' }}>
          经验值: {userData.experience}/{userData.nextLevelExp} ({progress}%)
        </div>
      </UserCard>

      <StatsGrid>
        <StatItem>
          <StatIcon>
            <Star size={16} />
          </StatIcon>
          <StatValue>{userData.stars}</StatValue>
          <StatLabel>收集星星</StatLabel>
        </StatItem>
        <StatItem>
          <StatIcon>
            <Trophy size={16} />
          </StatIcon>
          <StatValue>{userData.achievements}</StatValue>
          <StatLabel>获得成就</StatLabel>
        </StatItem>
        <StatItem>
          <StatIcon>📚</StatIcon>
          <StatValue>{userData.totalWords}</StatValue>
          <StatLabel>学习单词</StatLabel>
        </StatItem>
        <StatItem>
          <StatIcon>🎮</StatIcon>
          <StatValue>{userData.gamesPlayed}</StatValue>
          <StatLabel>游戏次数</StatLabel>
        </StatItem>
      </StatsGrid>

      <Section>
        <SectionTitle>
          <Trophy size={20} />
          我的徽章
        </SectionTitle>
        <BadgesGrid>
          {badges.map((badge) => (
            <Badge key={badge.id} unlocked={badge.unlocked}>
              <BadgeIcon>{badge.icon}</BadgeIcon>
              <BadgeName>{badge.name}</BadgeName>
            </Badge>
          ))}
        </BadgesGrid>
      </Section>

      <Section>
        <SectionTitle>
          <Settings size={20} />
          数据管理
        </SectionTitle>
        <ActionGrid>
          <ActionButton
            variant="secondary"
            size="small"
            onClick={handleExportData}
          >
            <Download size={16} />
            导出数据
          </ActionButton>
          <ActionButton
            variant="secondary"
            size="small"
            onClick={handleShareProgress}
          >
            <Share2 size={16} />
            分享进度
          </ActionButton>
        </ActionGrid>
      </Section>

      <Button
        variant="primary"
        size="large"
        fullWidth
        onClick={handleSettings}
      >
        <Settings size={20} />
        应用设置
      </Button>
    </ProfileContainer>
  )
}

export default ProfilePage