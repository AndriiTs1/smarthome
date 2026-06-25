"use client";

import { useState, useRef, useCallback, useEffect } from "react";

export interface CameraDevice {
  deviceId: string;
  label: string;
}

export function useCameraStream() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [devices, setDevices] = useState<CameraDevice[]>([]);
  const [selectedDevice, setSelectedDevice] = useState<string>("");
  const [isActive, setIsActive] = useState(false);
  const [resolution, setResolution] = useState({ w: 0, h: 0 });
  const [error, setError] = useState<string | null>(null);

  const loadDevices = useCallback(async () => {
    try {
      const all = await navigator.mediaDevices.enumerateDevices();
      const cams = all
        .filter((d) => d.kind === "videoinput")
        .map((d, i) => ({
          deviceId: d.deviceId,
          label: d.label || `Камера ${i + 1}`,
        }));
      setDevices(cams);
      if (cams.length > 0 && !selectedDevice) {
        setSelectedDevice(cams[0].deviceId);
      }
    } catch {
      setError("Не удалось получить список камер");
    }
  }, [selectedDevice]);

  const start = useCallback(
    async (deviceId?: string) => {
      try {
        if (stream) {
          stream.getTracks().forEach((t) => t.stop());
        }
        const s = await navigator.mediaDevices.getUserMedia({
          video: {
            deviceId: deviceId ? { exact: deviceId } : undefined,
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
          audio: false,
        });
        if (videoRef.current) {
          videoRef.current.srcObject = s;
          videoRef.current.onloadedmetadata = () => {
            setResolution({
              w: videoRef.current?.videoWidth || 0,
              h: videoRef.current?.videoHeight || 0,
            });
          };
        }
        setStream(s);
        setIsActive(true);
        setError(null);
        await loadDevices();
      } catch {
        setError("Нет доступа к камере. Разреши в браузере.");
        setIsActive(false);
      }
    },
    [stream, loadDevices]
  );

  const stop = useCallback(() => {
    stream?.getTracks().forEach((t) => t.stop());
    setStream(null);
    setIsActive(false);
    setResolution({ w: 0, h: 0 });
    if (videoRef.current) videoRef.current.srcObject = null;
  }, [stream]);

  const captureFrame = useCallback((): string | null => {
    const video = videoRef.current;
    if (!video || video.videoWidth === 0) return null;
    if (!canvasRef.current) canvasRef.current = document.createElement("canvas");
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0);
    return canvas.toDataURL("image/jpeg", 0.85).split(",")[1];
  }, []);

  useEffect(() => {
    return () => {
      stream?.getTracks().forEach((t) => t.stop());
    };
  }, [stream]);

  return {
    videoRef,
    isActive,
    devices,
    selectedDevice,
    setSelectedDevice,
    resolution,
    error,
    start,
    stop,
    captureFrame,
    loadDevices,
  };
}
