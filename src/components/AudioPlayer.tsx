import { Pause, Play } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import './AudioPlayer.css'

interface Props {
  src: string
}

function formatClock(sec: number) {
  if (!Number.isFinite(sec)) return '0:00'
  const m = Math.floor(sec / 60)
  const s = Math.floor(sec % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function AudioPlayer({ src }: Props) {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)

  useEffect(() => {
    setPlaying(false)
    setProgress(0)
    setDuration(0)
  }, [src])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return
    if (playing) {
      audio.pause()
      setPlaying(false)
      return
    }
    await audio.play()
    setPlaying(true)
  }

  return (
    <div className="audio-player">
      <audio
        ref={audioRef}
        src={src}
        preload="metadata"
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setProgress(e.currentTarget.currentTime)}
        onEnded={() => setPlaying(false)}
      />
      <button type="button" className="play-btn" onClick={toggle} aria-label={playing ? 'Duraklat' : 'Oynat'}>
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
      <div className="audio-track">
        <input
          type="range"
          min={0}
          max={duration || 0}
          step={0.1}
          value={progress}
          onChange={(e) => {
            const value = Number(e.target.value)
            const audio = audioRef.current
            if (audio) audio.currentTime = value
            setProgress(value)
          }}
        />
        <div className="audio-times">
          <span>{formatClock(progress)}</span>
          <span>{formatClock(duration)}</span>
        </div>
      </div>
    </div>
  )
}
