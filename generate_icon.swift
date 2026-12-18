import AppKit
import Foundation
let size = 1024
let img = NSImage(size: NSSize(width: size, height: size))
img.lockFocus()
NSColor(red: 0.35, green: 0.07, blue: 0.05, alpha: 1).setFill()
NSRect(x: 0, y: 0, width: size, height: size).fill()
NSColor.orange.setStroke()
let ring = NSBezierPath(ovalIn: NSRect(x: 212, y: 212, width: 600, height: 600))
ring.lineWidth = 46; ring.stroke()
NSColor.white.setStroke()
let hour = NSBezierPath(); hour.move(to: NSPoint(x: 512, y: 512)); hour.line(to: NSPoint(x: 512, y: 730)); hour.lineWidth = 44; hour.lineCapStyle = .round; hour.stroke()
let minute = NSBezierPath(); minute.move(to: NSPoint(x: 512, y: 512)); minute.line(to: NSPoint(x: 680, y: 512)); minute.lineWidth = 44; minute.lineCapStyle = .round; minute.stroke()
img.unlockFocus()
guard let tiff = img.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff),
      let png = rep.representation(using: .png, properties: [:]) else { exit(1) }
let root = ProcessInfo.processInfo.environment["SRCROOT"] ?? FileManager.default.currentDirectoryPath
let dir = root + "/PanenkaTimer/Assets.xcassets/AppIcon.appiconset"
try? FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
try png.write(to: URL(fileURLWithPath: dir + "/icon.png"))
