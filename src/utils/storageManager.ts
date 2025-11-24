import { UserData, WordData } from '@/types'

class StorageManager {
  private readonly USER_DATA_KEY = 'wordGameUserData'
  private readonly VOCABULARY_KEY = 'wordGameVocabulary'
  private readonly SETTINGS_KEY = 'wordGameSettings'

  // 保存用户数据
  saveUserData(userData: UserData): void {
    try {
      localStorage.setItem(this.USER_DATA_KEY, JSON.stringify(userData))
    } catch (error) {
      console.error('保存用户数据失败:', error)
      throw new Error('无法保存用户数据')
    }
  }

  // 获取用户数据
  getUserData(): UserData | null {
    try {
      const stored = localStorage.getItem(this.USER_DATA_KEY)
      return stored ? JSON.parse(stored) : null
    } catch (error) {
      console.error('读取用户数据失败:', error)
      return null
    }
  }

  // 保存词汇数据
  saveVocabularyData(vocabulary: Record<string, WordData[]>): void {
    try {
      localStorage.setItem(this.VOCABULARY_KEY, JSON.stringify(vocabulary))
    } catch (error) {
      console.error('保存词汇数据失败:', error)
      throw new Error('无法保存词汇数据')
    }
  }

  // 获取词汇数据
  getVocabularyData(): Record<string, WordData[]> | null {
    try {
      const stored = localStorage.getItem(this.VOCABULARY_KEY)
      return stored ? JSON.parse(stored) : null
    } catch (error) {
      console.error('读取词汇数据失败:', error)
      return null
    }
  }

  // 保存设置
  saveSettings(settings: any): void {
    try {
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings))
    } catch (error) {
      console.error('保存设置失败:', error)
      throw new Error('无法保存设置')
    }
  }

  // 获取设置
  getSettings(): any {
    try {
      const stored = localStorage.getItem(this.SETTINGS_KEY)
      return stored ? JSON.parse(stored) : {}
    } catch (error) {
      console.error('读取设置失败:', error)
      return {}
    }
  }

  // 导出所有数据
  exportAllData(): string {
    try {
      const userData = this.getUserData()
      const vocabulary = this.getVocabularyData()
      const settings = this.getSettings()

      const exportData = {
        userData,
        vocabulary,
        settings,
        exportDate: new Date().toISOString(),
        version: '1.0'
      }

      return JSON.stringify(exportData, null, 2)
    } catch (error) {
      console.error('导出数据失败:', error)
      throw new Error('无法导出数据')
    }
  }

  // 导入数据
  importData(data: string): void {
    try {
      const importData = JSON.parse(data)

      if (importData.userData) {
        this.saveUserData(importData.userData)
      }

      if (importData.vocabulary) {
        this.saveVocabularyData(importData.vocabulary)
      }

      if (importData.settings) {
        this.saveSettings(importData.settings)
      }

      console.log('数据导入成功')
    } catch (error) {
      console.error('导入数据失败:', error)
      throw new Error('无效的数据格式')
    }
  }

  // 清除所有数据
  clearAllData(): void {
    try {
      localStorage.removeItem(this.USER_DATA_KEY)
      localStorage.removeItem(this.VOCABULARY_KEY)
      localStorage.removeItem(this.SETTINGS_KEY)
      console.log('所有数据已清除')
    } catch (error) {
      console.error('清除数据失败:', error)
      throw new Error('无法清除数据')
    }
  }

  // 获取存储使用情况
  getStorageUsage(): { used: number; total: number; percentage: number } {
    try {
      let total = 0
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          total += localStorage[key].length
        }
      }

      // 假设 localStorage 限制为 5MB
      const totalLimit = 5 * 1024 * 1024 // 5MB in bytes
      const percentage = (total / totalLimit) * 100

      return {
        used: total,
        total: totalLimit,
        percentage
      }
    } catch (error) {
      console.error('获取存储使用情况失败:', error)
      return { used: 0, total: 0, percentage: 0 }
    }
  }

  // 检查存储是否可用
  static isStorageAvailable(): boolean {
    try {
      const test = 'test'
      localStorage.setItem(test, test)
      localStorage.removeItem(test)
      return true
    } catch (error) {
      return false
    }
  }

  // 备份数据到文件
  backupToFile(): void {
    try {
      const data = this.exportAllData()
      const blob = new Blob([data], { type: 'application/json' })
      const url = URL.createObjectURL(blob)

      const a = document.createElement('a')
      a.href = url
      a.download = `word-game-backup-${new Date().toISOString().split('T')[0]}.json`
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('备份数据失败:', error)
      throw new Error('无法备份数据')
    }
  }

  // 从文件恢复数据
  async restoreFromFile(file: File): Promise<void> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()

      reader.onload = (e) => {
        try {
          const data = e.target?.result as string
          this.importData(data)
          resolve()
        } catch (error) {
          reject(new Error('文件格式无效'))
        }
      }

      reader.onerror = () => {
        reject(new Error('读取文件失败'))
      }

      reader.readAsText(file)
    })
  }
}

export const storageManager = new StorageManager()
export default StorageManager