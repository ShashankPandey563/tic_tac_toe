export function playSound(type, isSoundEnabled) {
  if (!isSoundEnabled) return

  const soundMap = {
    click: '/sounds/click.mp3',
    win: '/sounds/win.mp3',
    draw: '/sounds/draw.mp3',
  }

  const soundFile = soundMap[type]
  if (!soundFile) return

  const audio = new Audio(soundFile)
  audio.volume = 0.6
  audio.play().catch(() => {})
}