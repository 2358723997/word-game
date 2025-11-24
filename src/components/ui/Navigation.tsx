import React from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import styled from 'styled-components'
import { Home, BookOpen, GamepadIcon as Gamepad, User } from 'lucide-react'

const NavContainer = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  background: white;
  border-top: 3px solid #f0f0f0;
  padding: 8px 16px;
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 1000;
  box-shadow: 0 -4px 12px rgba(0, 0, 0, 0.1);

  @media (min-width: 768px) {
    position: static;
    border-top: none;
    border-radius: 20px;
    margin: 20px auto;
    max-width: 400px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  }
`

const NavItem = styled.button<{ active: boolean }>`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  background: none;
  border: none;
  padding: 8px 12px;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s ease;
  color: ${props => props.active ? '#667eea' : '#666'};
  font-size: 12px;
  font-weight: ${props => props.active ? 'bold' : 'normal'};

  &:hover {
    background: rgba(102, 126, 234, 0.1);
    transform: translateY(-2px);
  }

  svg {
    width: 24px;
    height: 24px;
    stroke-width: ${props => props.active ? '2.5' : '2'};
  }

  @media (min-width: 768px) {
    padding: 12px 16px;
    font-size: 14px;

    svg {
      width: 28px;
      height: 28px;
    }
  }
`

const navItems = [
  { path: '/', icon: Home, label: '首页' },
  { path: '/learn', icon: BookOpen, label: '学习' },
  { path: '/game/bubble', icon: Gamepad, label: '游戏' },
  { path: '/profile', icon: User, label: '我的' }
]

const Navigation: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()

  return (
    <NavContainer>
      {navItems.map((item) => {
        const Icon = item.icon
        const isActive = location.pathname === item.path ||
          (item.path.startsWith('/game') && location.pathname.startsWith('/game'))

        return (
          <NavItem
            key={item.path}
            active={isActive}
            onClick={() => navigate(item.path)}
          >
            <Icon />
            <span>{item.label}</span>
          </NavItem>
        )
      })}
    </NavContainer>
  )
}

export default Navigation