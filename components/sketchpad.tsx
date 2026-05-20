"use client"

import { useRef, useState, useEffect } from "react"
import { Eraser, Trash2, Download, Palette, Minus, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

const COLORS = [
  "#FF6B9D", // Pink
  "#FF8C42", // Orange
  "#FFD93D", // Yellow
  "#6BCB77", // Green
  "#4D96FF", // Blue
  "#9B59B6", // Purple
  "#1E1E1E", // Black
  "#FFFFFF", // White (eraser visual)
]

export function Sketchpad() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [color, setColor] = useState(COLORS[0])
  const [brushSize, setBrushSize] = useState(8)
  const [isEraser, setIsEraser] = useState(false)
  const lastPos = useRef<{ x: number; y: number } | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set white background
    ctx.fillStyle = "#FFFFFF"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const getPosition = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }

    const rect = canvas.getBoundingClientRect()
    const scaleX = canvas.width / rect.width
    const scaleY = canvas.height / rect.height

    if ("touches" in e) {
      return {
        x: (e.touches[0].clientX - rect.left) * scaleX,
        y: (e.touches[0].clientY - rect.top) * scaleY,
      }
    }
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    }
  }

  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    const pos = getPosition(e)
    lastPos.current = pos
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return

    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!ctx || !canvas) return

    const pos = getPosition(e)

    ctx.beginPath()
    ctx.moveTo(lastPos.current?.x || pos.x, lastPos.current?.y || pos.y)
    ctx.lineTo(pos.x, pos.y)
    ctx.strokeStyle = isEraser ? "#FFFFFF" : color
    ctx.lineWidth = brushSize
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.stroke()

    lastPos.current = pos
  }

  const stopDrawing = () => {
    setIsDrawing(false)
    lastPos.current = null
  }

  const clearCanvas = () => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!ctx || !canvas) return

    ctx.fillStyle = "#FFFFFF"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  const downloadDrawing = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const link = document.createElement("a")
    link.download = "my-artwork.png"
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-accent/30 rounded-full px-4 py-2 mb-4">
            <Palette className="h-5 w-5 text-accent-foreground" />
            <span className="text-sm font-semibold text-accent-foreground">Draw Something</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3" style={{ fontFamily: "var(--font-display)" }}>
            Sketchpad
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Create your own masterpiece! Pick a color and start drawing.
          </p>
        </div>

        <div className="bg-card rounded-3xl border-4 border-secondary shadow-xl p-4 md:p-6">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center justify-center gap-3 mb-4">
            {/* Colors */}
            <div className="flex items-center gap-2 bg-muted rounded-full p-2">
              {COLORS.slice(0, -1).map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setColor(c)
                    setIsEraser(false)
                  }}
                  className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${
                    color === c && !isEraser
                      ? "border-foreground scale-110 shadow-lg"
                      : "border-transparent hover:scale-105"
                  }`}
                  style={{ backgroundColor: c }}
                  aria-label={`Select color ${c}`}
                />
              ))}
            </div>

            {/* Brush Size */}
            <div className="flex items-center gap-2 bg-muted rounded-full px-3 py-2">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => setBrushSize(Math.max(2, brushSize - 2))}
              >
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-8 text-center font-semibold text-sm">{brushSize}</span>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 rounded-full"
                onClick={() => setBrushSize(Math.min(30, brushSize + 2))}
              >
                <Plus className="h-4 w-4" />
              </Button>
            </div>

            {/* Tools */}
            <div className="flex items-center gap-2">
              <Button
                variant={isEraser ? "default" : "secondary"}
                size="icon"
                className="h-10 w-10 rounded-full"
                onClick={() => setIsEraser(!isEraser)}
              >
                <Eraser className="h-5 w-5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="h-10 w-10 rounded-full"
                onClick={clearCanvas}
              >
                <Trash2 className="h-5 w-5" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className="h-10 w-10 rounded-full"
                onClick={downloadDrawing}
              >
                <Download className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Canvas */}
          <div className="relative rounded-2xl overflow-hidden border-4 border-secondary bg-white">
            <canvas
              ref={canvasRef}
              width={800}
              height={500}
              className="w-full cursor-crosshair touch-none"
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
            />
          </div>

          <p className="text-center text-muted-foreground text-sm mt-4">
            Use your mouse or finger to draw!
          </p>
        </div>
      </div>
    </section>
  )
}
