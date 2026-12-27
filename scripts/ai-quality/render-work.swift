// 손글씨 풀이 흉내 그림을 만든다 (진짜 손글씨가 아니라 손글씨 글꼴을 글자마다 흔든 것).
//   swift scripts/ai-quality/render-work.swift scripts/ai-quality/work-cases.json <출력 폴더>
// 표기: ^{2} 위 첨자, {a/b} 분수, 줄 앞의 ~ 는 그어서 지운 줄
import AppKit

struct Work: Decodable { let id: String; let font: String; let lines: [String]; let scribble: Bool? }
let args = CommandLine.arguments
let works = try JSONDecoder().decode([Work].self, from: Data(contentsOf: URL(fileURLWithPath: args[1])))
let ink = NSColor(red: 0.06, green: 0.09, blue: 0.16, alpha: 1)

for (n, work) in works.enumerated() {
  var seed = UInt64(n * 7919 + 17)
  func rnd(_ r: CGFloat) -> CGFloat {
    seed = seed &* 6364136223846793005 &+ 1442695040888963407
    return (CGFloat((seed >> 33) % 2001) / 1000 - 1) * r
  }
  let w = 1100, h = max(1, work.lines.count) * 150 + 90
  let rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: w, pixelsHigh: h, bitsPerSample: 8, samplesPerPixel: 4,
    hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
  NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
  NSColor.white.setFill(); NSRect(x: 0, y: 0, width: w, height: h).fill()
  ink.set()
  func stroke(_ a: NSPoint, _ b: NSPoint, _ width: CGFloat = 4) {
    let p = NSBezierPath(); p.lineWidth = width; p.lineCapStyle = .round; p.move(to: a)
    p.curve(to: b, controlPoint1: NSPoint(x: a.x + (b.x - a.x) / 3, y: a.y + rnd(5)),
      controlPoint2: NSPoint(x: a.x + (b.x - a.x) * 2 / 3, y: b.y + rnd(5))); p.stroke()
  }
  func put(_ text: String, _ x: CGFloat, _ y: CGFloat, _ size: CGFloat) -> CGFloat {
    var x = x
    for ch in text {
      guard let font = NSFont(name: work.font, size: size * (1 + rnd(0.09))) else { fatalError("font \(work.font)") }
      let s = NSAttributedString(string: String(ch), attributes: [.font: font, .foregroundColor: ink])
      let t = NSAffineTransform(); t.translateX(by: x, yBy: y + rnd(4)); t.rotate(byDegrees: rnd(6))
      NSGraphicsContext.saveGraphicsState(); t.concat(); s.draw(at: .zero); NSGraphicsContext.restoreGraphicsState()
      x += s.size().width + 2 + rnd(3)
    }
    return x
  }
  if work.scribble == true {
    let p = NSBezierPath(); p.lineWidth = 4; p.move(to: NSPoint(x: 200, y: 120))
    for _ in 0..<40 { p.curve(to: NSPoint(x: 450 + rnd(300), y: 120 + rnd(80)), controlPoint1: NSPoint(x: 450 + rnd(350), y: 120 + rnd(90)), controlPoint2: NSPoint(x: 450 + rnd(350), y: 120 + rnd(90))) }
    p.stroke()
  }
  for (i, raw) in work.lines.enumerated() {
    let struck = raw.hasPrefix("~"); var rest = Substring(struck ? String(raw.dropFirst()) : raw)
    let y = CGFloat(h - 150 * (i + 1) - 20) + rnd(6), start: CGFloat = 60 + rnd(20); var x = start
    while let c = rest.first {
      if rest.hasPrefix("^{"), let end = rest.firstIndex(of: "}") {
        x = put(String(rest[rest.index(rest.startIndex, offsetBy: 2)..<end]), x, y + 42, 42); rest = rest[rest.index(after: end)...]
      } else if c == "{", let end = rest.firstIndex(of: "}") {
        let parts = rest[rest.index(after: rest.startIndex)..<end].split(separator: "/").map(String.init)
        let a = put(parts[0], x + 8, y + 42, 50), b = put(parts[1], x + 8, y - 26, 50)
        stroke(NSPoint(x: x, y: y + 42), NSPoint(x: max(a, b) + 6, y: y + 42)); x = max(a, b) + 14; rest = rest[rest.index(after: end)...]
      } else { x = put(String(c), x, y, 72); rest = rest.dropFirst() }
    }
    if struck { stroke(NSPoint(x: start - 10, y: y + 45), NSPoint(x: x + 10, y: y + 60)); stroke(NSPoint(x: start - 5, y: y + 65), NSPoint(x: x + 10, y: y + 38)) }
  }
  try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "\(args[2])/\(work.id).png"))
}
