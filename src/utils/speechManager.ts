import { SpeechResult } from '@/types'

class SpeechManager {
  private mediaRecorder: MediaRecorder | null = null
  private audioChunks: Blob[] = []


  // 播放单词发音
  async playWord(word: string): Promise<void> {
    try {
      // 这里应该播放实际的音频文件
      // 暂时使用 Web Speech API 合成语音
      if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(word)
        utterance.lang = 'en-US'
        utterance.rate = 0.8 // 较慢的语速适合儿童
        utterance.pitch = 1.2 // 较高的音调更友好

        // 等待语音播放完成
        await new Promise<void>((resolve) => {
          utterance.onend = () => resolve()
          speechSynthesis.speak(utterance)
        })
      } else {
        console.warn('浏览器不支持语音合成')
        // 备用方案：播放预录制的音频文件
        // const audio = new Audio(`/audio/${word}.mp3`)
        // await audio.play()
      }
    } catch (error) {
      console.error('播放音频失败:', error)
      throw new Error('无法播放音频')
    }
  }

  // 录制用户发音
  async recordUserSpeech(duration = 3000): Promise<SpeechResult> {
    try {
      // 请求麦克风权限
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true
        }
      })

      this.mediaRecorder = new MediaRecorder(stream)
      this.audioChunks = []

      const startTime = Date.now()

      return new Promise<SpeechResult>((resolve) => {
        this.mediaRecorder!.ondataavailable = (event) => {
          this.audioChunks.push(event.data)
        }

        this.mediaRecorder!.onstop = () => {
          const endTime = Date.now()
          const audioBlob = new Blob(this.audioChunks, { type: 'audio/wav' })

          // 停止所有音轨
          stream.getTracks().forEach(track => track.stop())

          // 简单的发音评估（模拟）
          // 在实际应用中，这里应该调用语音识别API进行更准确的评估
          const similarity = Math.random() * 0.3 + 0.7 // 模拟70%-100%的相似度
          const isCorrect = similarity > 0.8

          resolve({
            audioBlob,
            duration: endTime - startTime,
            similarity,
            isCorrect
          })
        }

        // 开始录制
        this.mediaRecorder!.start()

        // 设置录制时长
        setTimeout(() => {
          if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
            this.mediaRecorder.stop()
          }
        }, duration)
      })
    } catch (error) {
      console.warn('语音录制不可用:', error)

      // 返回模拟结果用于测试
      return {
        audioBlob: null,
        duration: 0,
        similarity: 0,
        isCorrect: false
      }
    }
  }


  // 播放录制的音频
  async playRecordedAudio(audioBlob: Blob): Promise<void> {
    try {
      const audioUrl = URL.createObjectURL(audioBlob)
      const audio = new Audio(audioUrl)

      await audio.play()

      // 清理URL
      audio.onended = () => {
        URL.revokeObjectURL(audioUrl)
      }
    } catch (error) {
      console.error('播放录制音频失败:', error)
      throw new Error('无法播放录制音频')
    }
  }

  // 停止所有音频播放
  stopAllAudio(): void {
    if (this.mediaRecorder && this.mediaRecorder.state === 'recording') {
      this.mediaRecorder.stop()
    }

    if ('speechSynthesis' in window) {
      speechSynthesis.cancel()
    }
  }

  // 检查浏览器支持
  static isSpeechSupported(): boolean {
    return 'speechSynthesis' in window && 'MediaRecorder' in window
  }

  // 检查麦克风权限
  static async checkMicrophonePermission(): Promise<boolean> {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      stream.getTracks().forEach(track => track.stop())
      return true
    } catch {
      return false
    }
  }
}

export const speechManager = new SpeechManager()
export default SpeechManager