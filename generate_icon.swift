import AppKit
let size = 1024
let img = NSImage(size: NSSize(width: size, height: size))
img.lockFocus()
let grad = NSGradient(colors: [NSColor(red:0.45,green:0.08,blue:0.05,alpha:1), NSColor(red:0.1,green:0.04,blue:0.04,alpha:1)])!
grad.draw(in: NSRect(x:0,y:0,width:size,height:size), angle: -60)
NSColor.orange.setStroke()
let ring = NSBezierPath(ovalIn: NSRect(x:212,y:212,width:600,height:600)); ring.lineWidth = 46; ring.stroke()
NSColor.white.setStroke()
let hour = NSBezierPath(); hour.move(to: NSPoint(x:512,y:512)); hour.line(to: NSPoint(x:512,y:730)); hour.lineWidth = 44; hour.lineCapStyle = .round; hour.stroke()
let min = NSBezierPath(); min.move(to: NSPoint(x:512,y:512)); min.line(to: NSPoint(x:680,y:512)); min.lineWidth = 44; min.lineCapStyle = .round; min.stroke()
let emoji = "🥩" as NSString
emoji.draw(at: NSPoint(x:412,y:90), withAttributes: [.font: NSFont.systemFont(ofSize: 200)])
img.unlockFocus()
let tiff = img.tiffRepresentation!
let rep = NSBitmapImageRep(data: tiff)!
let png = rep.representation(using: .png, properties: [:])!
try! png.write(to: URL(fileURLWithPath: "PanenkaTimer/Assets.xcassets/AppIcon.appiconset/icon.png"))
