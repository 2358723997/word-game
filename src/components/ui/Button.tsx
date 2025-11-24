import React from 'react'
import styled from 'styled-components'

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'success' | 'warning'
  size?: 'small' | 'medium' | 'large'
  disabled?: boolean
  fullWidth?: boolean
  className?: string
}

const StyledButton = styled.button<ButtonProps>`
  border: none;
  border-radius: 25px;
  font-family: 'Comic Sans MS', 'Marker Felt', sans-serif;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.3s ease;
  text-align: center;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  position: relative;
  overflow: hidden;

  /* 尺寸 */
  ${props => {
    switch (props.size) {
      case 'small':
        return `
          padding: 8px 16px;
          font-size: 14px;
          min-height: 40px;
        `
      case 'large':
        return `
          padding: 16px 32px;
          font-size: 20px;
          min-height: 60px;
        `
      default:
        return `
          padding: 12px 24px;
          font-size: 16px;
          min-height: 50px;
        `
    }
  }}

  /* 变体 */
  ${props => {
    switch (props.variant) {
      case 'secondary':
        return `
          background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
          color: white;
          &:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
          }
        `
      case 'success':
        return `
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          color: white;
          &:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
          }
        `
      case 'warning':
        return `
          background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%);
          color: white;
          &:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
          }
        `
      default:
        return `
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          &:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
          }
        `
    }
  }}

  /* 禁用状态 */
  ${props => props.disabled && `
    opacity: 0.6;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;
  `}

  /* 全宽 */
  ${props => props.fullWidth && `
    width: 100%;
  `}

  /* 点击效果 */
  &:active:not(:disabled) {
    transform: translateY(0) !important;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2) !important;
  }

  /* 触摸设备优化 */
  @media (hover: none) {
    &:hover:not(:disabled) {
      transform: none;
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
  }
`

const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  fullWidth = false,
  className
}) => {
  return (
    <StyledButton
      onClick={onClick}
      variant={variant}
      size={size}
      disabled={disabled}
      fullWidth={fullWidth}
      className={className}
    >
      {children}
    </StyledButton>
  )
}

export default Button