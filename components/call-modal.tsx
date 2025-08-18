"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, Volume2, VolumeX, Maximize2, Minimize2 } from "lucide-react"

interface CallModalProps {
  isOpen: boolean
  onClose: () => void
  callType: "audio" | "video"
  participant: {
    name: string
    avatar?: string
  }
  callId?: string | null
  isIncoming?: boolean
  onAnswer?: () => void
  onDecline?: () => void
}

export function CallModal({
  isOpen,
  onClose,
  callType,
  participant,
  callId,
  isIncoming = false,
  onAnswer,
  onDecline,
}: CallModalProps) {
  const [callStatus, setCallStatus] = useState<"ringing" | "connecting" | "connected" | "ended">("ringing")
  const [isMuted, setIsMuted] = useState(false)
  const [isVideoOn, setIsVideoOn] = useState(callType === "video")
  const [isSpeakerOn, setIsSpeakerOn] = useState(false)
  const [callDuration, setCallDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [localStream, setLocalStream] = useState<MediaStream | null>(null)
  const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null)

  const localVideoRef = useRef<HTMLVideoElement>(null)
  const remoteVideoRef = useRef<HTMLVideoElement>(null)
  const callStartTimeRef = useRef<number>(0)
  const durationIntervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isOpen && !isIncoming) {
      // Auto-connect after 3 seconds for demo
      const timer = setTimeout(() => {
        setCallStatus("connecting")
        setTimeout(() => {
          setCallStatus("connected")
          startCall()
        }, 2000)
      }, 3000)

      return () => clearTimeout(timer)
    }
  }, [isOpen, isIncoming])

  useEffect(() => {
    if (callStatus === "connected") {
      callStartTimeRef.current = Date.now()
      durationIntervalRef.current = setInterval(() => {
        setCallDuration(Math.floor((Date.now() - callStartTimeRef.current) / 1000))
      }, 1000)
    }

    return () => {
      if (durationIntervalRef.current) {
        clearInterval(durationIntervalRef.current)
      }
    }
  }, [callStatus])

  const startCall = async () => {
    try {
      const constraints = {
        audio: true,
        video: callType === "video",
      }

      const stream = await navigator.mediaDevices.getUserMedia(constraints)
      setLocalStream(stream)

      if (localVideoRef.current && callType === "video") {
        localVideoRef.current.srcObject = stream
      }

      // Simulate remote stream for demo
      if (callType === "video") {
        // In a real app, this would be the remote participant's stream
        setRemoteStream(stream) // Using local stream as demo
        if (remoteVideoRef.current) {
          remoteVideoRef.current.srcObject = stream
        }
      }
    } catch (error) {
      console.error("Error accessing media devices:", error)
    }
  }

  const endCall = async () => {
    if (localStream) {
      localStream.getTracks().forEach((track) => track.stop())
    }
    if (remoteStream) {
      remoteStream.getTracks().forEach((track) => track.stop())
    }

    setCallStatus("ended")
    setLocalStream(null)
    setRemoteStream(null)

    // Update call in database
    if (callId) {
      try {
        await fetch("/api/calls", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            call_id: callId,
            status: "ended",
            ended_at: new Date().toISOString(),
            duration_seconds: callDuration,
          }),
        })
      } catch (error) {
        console.error("Failed to update call status:", error)
      }
    }

    setTimeout(() => {
      onClose()
    }, 1000)
  }

  const toggleMute = () => {
    if (localStream) {
      const audioTrack = localStream.getAudioTracks()[0]
      if (audioTrack) {
        audioTrack.enabled = !audioTrack.enabled
        setIsMuted(!audioTrack.enabled)
      }
    }
  }

  const toggleVideo = () => {
    if (localStream && callType === "video") {
      const videoTrack = localStream.getVideoTracks()[0]
      if (videoTrack) {
        videoTrack.enabled = !videoTrack.enabled
        setIsVideoOn(videoTrack.enabled)
      }
    }
  }

  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn)
  }

  const handleAnswer = () => {
    setCallStatus("connecting")
    setTimeout(() => {
      setCallStatus("connected")
      startCall()
    }, 2000)
    onAnswer?.()
  }

  const handleDecline = () => {
    setCallStatus("ended")
    onDecline?.()
    setTimeout(() => {
      onClose()
    }, 500)
  }

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50">
      <div
        className={`bg-gray-900 rounded-lg shadow-2xl ${
          isFullscreen ? "w-full h-full" : "w-96 h-auto"
        } flex flex-col overflow-hidden`}
      >
        {/* Call Header */}
        <div className="p-6 text-center">
          <Avatar className="w-24 h-24 mx-auto mb-4">
            <AvatarImage src={participant.avatar || "/placeholder.svg"} />
            <AvatarFallback className="bg-blue-600 text-white text-2xl">{participant.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <h2 className="text-xl font-semibold text-white mb-2">{participant.name}</h2>
          <div className="text-gray-400">
            {callStatus === "ringing" && (
              <div className="flex items-center justify-center gap-2">
                <div className="animate-pulse">📞</div>
                <span>{isIncoming ? "Incoming call..." : "Calling..."}</span>
              </div>
            )}
            {callStatus === "connecting" && (
              <div className="flex items-center justify-center gap-2">
                <div className="animate-spin w-4 h-4 border-2 border-blue-400 border-t-transparent rounded-full"></div>
                <span>Connecting...</span>
              </div>
            )}
            {callStatus === "connected" && <div className="text-green-400">{formatDuration(callDuration)}</div>}
            {callStatus === "ended" && <div className="text-red-400">Call ended</div>}
          </div>
        </div>

        {/* Video Area */}
        {callType === "video" && callStatus === "connected" && (
          <div className={`relative ${isFullscreen ? "flex-1" : "h-64"} bg-gray-800`}>
            {/* Remote Video */}
            <video ref={remoteVideoRef} autoPlay playsInline muted={false} className="w-full h-full object-cover" />

            {/* Local Video (Picture-in-Picture) */}
            <div className="absolute top-4 right-4 w-24 h-32 bg-gray-700 rounded-lg overflow-hidden border-2 border-gray-600">
              <video ref={localVideoRef} autoPlay playsInline muted className="w-full h-full object-cover" />
              {!isVideoOn && (
                <div className="absolute inset-0 bg-gray-800 flex items-center justify-center">
                  <VideoOff className="w-6 h-6 text-gray-400" />
                </div>
              )}
            </div>

            {/* Fullscreen Toggle */}
            <Button
              onClick={() => setIsFullscreen(!isFullscreen)}
              variant="ghost"
              size="icon"
              className="absolute top-4 left-4 text-white hover:bg-gray-700"
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </Button>
          </div>
        )}

        {/* Audio Visualization */}
        {callType === "audio" && callStatus === "connected" && (
          <div className="flex justify-center items-center py-8">
            <div className="flex items-end gap-1">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className={`w-2 bg-green-400 rounded-full animate-pulse`}
                  style={{
                    height: `${Math.random() * 40 + 20}px`,
                    animationDelay: `${i * 0.1}s`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Call Controls */}
        <div className="p-6">
          {isIncoming && callStatus === "ringing" ? (
            <div className="flex justify-center gap-8">
              <Button
                onClick={handleDecline}
                size="lg"
                className="bg-red-600 hover:bg-red-700 text-white rounded-full w-16 h-16"
              >
                <PhoneOff className="w-6 h-6" />
              </Button>
              <Button
                onClick={handleAnswer}
                size="lg"
                className="bg-green-600 hover:bg-green-700 text-white rounded-full w-16 h-16"
              >
                <Phone className="w-6 h-6" />
              </Button>
            </div>
          ) : (
            <div className="flex justify-center gap-4">
              {/* Mute Button */}
              <Button
                onClick={toggleMute}
                variant="ghost"
                size="icon"
                className={`rounded-full w-12 h-12 ${
                  isMuted ? "bg-red-600 hover:bg-red-700" : "bg-gray-700 hover:bg-gray-600"
                } text-white`}
              >
                {isMuted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </Button>

              {/* Video Button (only for video calls) */}
              {callType === "video" && (
                <Button
                  onClick={toggleVideo}
                  variant="ghost"
                  size="icon"
                  className={`rounded-full w-12 h-12 ${
                    !isVideoOn ? "bg-red-600 hover:bg-red-700" : "bg-gray-700 hover:bg-gray-600"
                  } text-white`}
                >
                  {isVideoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
                </Button>
              )}

              {/* Speaker Button */}
              <Button
                onClick={toggleSpeaker}
                variant="ghost"
                size="icon"
                className={`rounded-full w-12 h-12 ${
                  isSpeakerOn ? "bg-blue-600 hover:bg-blue-700" : "bg-gray-700 hover:bg-gray-600"
                } text-white`}
              >
                {isSpeakerOn ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
              </Button>

              {/* End Call Button */}
              <Button
                onClick={endCall}
                size="icon"
                className="bg-red-600 hover:bg-red-700 text-white rounded-full w-12 h-12"
              >
                <PhoneOff className="w-5 h-5" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
