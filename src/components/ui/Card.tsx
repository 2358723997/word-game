import React from 'react'
import styled from 'styled-components'

interface CardProps {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  variant?: 'default' | 'highlight' | 'success' | 'warning'
  padding?: 'small' | 'medium' | 'large'
}

const StyledCard = styled.div<CardProps>`
  background: white;
  border-radius: 20px;
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  overflow: hidden;
  border: 3px solid transparent;

  /* 变体 */
  ${props => {
    switch (props.variant) {
      case 'highlight':
        return `
          border-color: #667eea;
          box-shadow: 0 8px 16px rgba(102, 126, 234, 0.3);
        `
      case 'success':
        return `
          border-color: #4facfe;
          box-shadow: 0 8px 16px rgba(79, 172, 254, 0.3);
        `
      case 'warning':
        return `
          border-color: #43e97b;
          box-shadow: 0 8px 16px rgba(67, 233, 123, 0.3);
        `
      default:
        return ''
    }
  }}

  /* 内边距 */
  ${props => {
    switch (props.padding) {
      case 'small':
        return 'padding: 16px;'
      case 'large':
        return 'padding: 32px;'
      default:
        return 'padding: 24px;'
    }
  }}

  /* 点击效果 */
  ${props => props.onClick && `
    cursor: pointer;
    &:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
    }
    &:active {
      transform: translateY(-2px);
    }
  `}

  /* 触摸设备优化 */
  @media (hover: none) {
    &:hover {
      transform: none;
      box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
    }
  }
`

const Card: React.FC<CardProps> = ({
  children,
  className,
  onClick,
  variant = 'default',
  padding = 'medium'
}) => {
  return (
    <StyledCard
      className={className}
      onClick={onClick}
      variant={variant}
      padding={padding}
    >
      {children}
    </StyledCard>
  )
}

export default Card