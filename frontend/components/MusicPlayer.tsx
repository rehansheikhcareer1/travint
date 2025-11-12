'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMusic, FiVolume2, FiVolumeX, FiSkipForward, FiSkipBack } from 'react-icons/fi'

// Relaxing travel music playlist
const playlist = [
  { title: 'Peaceful Journey', src: '/music/track1.mp3' },
  { title: 'Ocean Breeze', src: '/music/track2.mp3' },
  { title: 'Mountain Serenity', src: '/music/track3.mp3' },
  { title: 'Sunset Dreams', src: '/music/track4.mp3' }
]

export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(0.3)
  const [showControls, setShowControls] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const audioRef = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    // Load user preference
    const savedState = localStorage.getItem('musicPlaying')
    if (savedState === 'true') {
      setIsPlaying(true)
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.load() // Reload the audio source
        audioRef.current.play().catch(err => {
          console.log('Audio play failed:', err)
          setIsPlaying(false)
        })
      } else {
        audioRef.current.pause()
      }
      localStorage.setItem('musicPlaying', isPlaying.toString())
    }
  }, [isPlaying, currentTrack])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  const togglePlay = async () => {
    if (!isPlaying && audioRef.current) {
      try {
        await audioRef.current.play()
        setIsPlaying(true)
      } catch (err) {
        console.log('Play failed:', err)
      }
    } else {
      setIsPlaying(!isPlaying)
    }
  }

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % playlist.length)
  }

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + playlist.length) % playlist.length)
  }

  const handleTrackEnd = () => {
    nextTrack()
  }

  return (
    <>
      <audio
        ref={audioRef}
        src={playlist[currentTrack].src}
        onEnded={handleTrackEnd}
        preload="auto"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="fixed bottom-6 right-6 z-50"
        onMouseEnter={() => setShowControls(true)}
        onMouseLeave={() => setShowControls(false)}
      >
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={togglePlay}
            className={`w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all ${
              isPlaying
                ? 'bg-gradient-to-br from-primary-500 to-accent-500'
                : 'bg-gray-800'
            }`}
          >
            {isPlaying ? (
              <FiMusic className="text-white" size={24} />
            ) : (
              <FiVolumeX className="text-white" size={24} />
            )}
          </motion.button>

          <AnimatePresence>
            {showControls && isPlaying && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="absolute right-20 bottom-0 glass-dark rounded-2xl px-4 py-3 flex flex-col gap-3 min-w-[220px] shadow-2xl"
              >
                <div className="text-white text-xs font-medium text-center truncate">
                  {playlist[currentTrack].title}
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={prevTrack} className="text-white hover:text-accent-400 transition">
                    <FiSkipBack size={16} />
                  </button>
                  <div className="flex items-center gap-2 flex-1">
                    <FiVolume2 className="text-white" size={16} />
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.1"
                      value={volume}
                      onChange={(e) => setVolume(parseFloat(e.target.value))}
                      className="w-full accent-accent-500"
                    />
                  </div>
                  <button onClick={nextTrack} className="text-white hover:text-accent-400 transition">
                    <FiSkipForward size={16} />
                  </button>
                </div>
                <div className="text-white/60 text-xs text-center">
                  Track {currentTrack + 1} of {playlist.length}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </>
  )
}
