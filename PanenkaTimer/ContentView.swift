import SwiftUI
import UserNotifications
import UIKit

struct CookStep: Identifiable { let id = UUID(); let title: String; let detail: String; let minutes: Double }

struct ContentView: View {
    @State private var weight = 600.0
    @State private var doneness = 1 // 0 rare, 1 medium, 2 well
    @State private var stepIndex = -1
    @State private var stepEnd: Date? = nil
    @State private var pausedRemaining: Double? = nil
    @State private var extraSeconds = 0.0
    @State private var now = Date()
    let tick = Timer.publish(every: 0.5, on: .main, in: .common).autoconnect()

    var steps: [CookStep] {
        let base = weight / 600.0
        let factor = [0.85, 1.0, 1.2][doneness]
        return [
            CookStep(title: "První strana", detail: "Panenku polož na rozpálenou pánev a nehýbej s ní", minutes: 4 * base * factor),
            CookStep(title: "Otoč – druhá strana", detail: "Otoč kleštěmi, přidej máslo a česnek", minutes: 4 * base * factor),
            CookStep(title: "První bok", detail: "Otoč na bok, ať se opeče i strana", minutes: 2 * base * factor),
            CookStep(title: "Druhý bok", detail: "Poslední bok, polévej máslem z pánve", minutes: 2 * base * factor),
            CookStep(title: "Odpočinek", detail: "Sundej z pánve, přikryj alobalem a nech stát", minutes: 8)
        ]
    }
    var remaining: Double {
        if let p = pausedRemaining { return p }
        guard let end = stepEnd else { return 0 }
        return max(0, end.timeIntervalSince(now))
    }
    var stepTotal: Double { stepIndex >= 0 && stepIndex < steps.count ? steps[stepIndex].minutes * 60 + extraSeconds : 1 }
    var progress: Double { min(1, max(0, 1 - remaining / stepTotal)) }
    var running: Bool { stepIndex >= 0 && stepIndex < steps.count }
    var finished: Bool { stepIndex >= steps.count }

    var body: some View {
        ZStack {
            LinearGradient(colors: [Color(red: 0.08, green: 0.05, blue: 0.05), Color(red: 0.25, green: 0.08, blue: 0.06)], startPoint: .top, endPoint: .bottom)
                .ignoresSafeArea()
            VStack(spacing: 18) {
                VStack(spacing: 2) {
                    Text("🥩 Panenka").font(.largeTitle.bold())
                    Text("pro Maxe").font(.headline).foregroundStyle(.orange)
                }
                if stepIndex < 0 { setupView }
                else if finished { finishedView }
                else { timerView }
                Spacer(minLength: 0)
            }
            .padding()
            .foregroundStyle(.white)
        }
        .onReceive(tick) { now = $0; checkStep() }
        .onAppear { UIApplication.shared.isIdleTimerDisabled = true }
        .onDisappear { UIApplication.shared.isIdleTimerDisabled = false }
    }

    var setupView: some View {
        VStack(spacing: 22) {
            Spacer()
            Text("Váha panenky").font(.headline)
            Text("\(Int(weight)) g").font(.system(size: 54, weight: .bold, design: .rounded))
            Slider(value: $weight, in: 300...1000, step: 50).tint(.orange)
            Picker("Propečení", selection: $doneness) {
                Text("Růžová").tag(0); Text("Střední").tag(1); Text("Propečená").tag(2)
            }.pickerStyle(.segmented)
            VStack(alignment: .leading, spacing: 6) {
                ForEach(Array(steps.enumerated()), id: \.offset) { i, s in
                    HStack { Text("\(i + 1). \(s.title)"); Spacer(); Text("\(Int(s.minutes.rounded())) min").foregroundStyle(.secondary) }
                        .font(.subheadline)
                }
            }.padding().background(.white.opacity(0.08), in: RoundedRectangle(cornerRadius: 16))
            Button { start() } label: {
                Text("▶  Start").font(.title2.bold()).frame(maxWidth: .infinity).padding()
                    .background(.orange, in: RoundedRectangle(cornerRadius: 18)).foregroundStyle(.black)
            }
            Spacer()
        }
    }

    var timerView: some View {
        VStack(spacing: 16) {
            Text("Krok \(stepIndex + 1) z \(steps.count)").font(.subheadline).foregroundStyle(.secondary)
            Text(steps[stepIndex].title).font(.title.bold()).multilineTextAlignment(.center)
            Text(steps[stepIndex].detail).font(.subheadline).foregroundStyle(.secondary).multilineTextAlignment(.center)
            ZStack {
                Circle().stroke(.white.opacity(0.15), lineWidth: 14)
                Circle().trim(from: 0, to: progress).stroke(.orange, style: StrokeStyle(lineWidth: 14, lineCap: .round))
                    .rotationEffect(.degrees(-90)).animation(.linear(duration: 0.5), value: progress)
                VStack {
                    Text(timeString(remaining)).font(.system(size: 64, weight: .bold, design: .rounded)).monospacedDigit()
                    if pausedRemaining != nil { Text("PAUZA").font(.headline).foregroundStyle(.orange) }
                }
            }.frame(width: 280, height: 280)
            if stepIndex + 1 < steps.count {
                Text("Další: \(steps[stepIndex + 1].title)").foregroundStyle(.secondary)
            }
            HStack(spacing: 12) {
                controlButton(pausedRemaining == nil ? "⏸ Pauza" : "▶ Pokračovat") { togglePause() }
                controlButton("+1 min") { addMinute() }
                controlButton("⏭ Další") { nextStep() }
            }
            Button("Reset", role: .destructive) { reset() }.font(.headline)
        }
    }

    var finishedView: some View {
        VStack(spacing: 20) {
            Spacer()
            Text("🎉").font(.system(size: 80))
            Text("Hotovo!").font(.largeTitle.bold())
            Text("Nakrájej na plátky a dobrou chuť, Maxi.").multilineTextAlignment(.center).foregroundStyle(.secondary)
            Button { reset() } label: {
                Text("Vařit znovu").font(.title2.bold()).frame(maxWidth: .infinity).padding()
                    .background(.orange, in: RoundedRectangle(cornerRadius: 18)).foregroundStyle(.black)
            }
            Spacer()
        }
    }

    func controlButton(_ title: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title).font(.headline).frame(maxWidth: .infinity).padding(.vertical, 14)
                .background(.white.opacity(0.12), in: RoundedRectangle(cornerRadius: 14)).foregroundStyle(.white)
        }
    }
    func timeString(_ s: Double) -> String { String(format: "%d:%02d", Int(s) / 60, Int(s) % 60) }

    func start() {
        UIApplication.shared.isIdleTimerDisabled = true
        UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .sound]) { _, _ in }
        stepIndex = 0; extraSeconds = 0; pausedRemaining = nil
        stepEnd = Date().addingTimeInterval(steps[0].minutes * 60)
        scheduleNotifications(from: 0)
        haptic()
    }
    func checkStep() {
        guard running, pausedRemaining == nil, let end = stepEnd, now >= end else { return }
        nextStep()
    }
    func nextStep() {
        haptic()
        stepIndex += 1; extraSeconds = 0; pausedRemaining = nil
        if stepIndex < steps.count {
            stepEnd = Date().addingTimeInterval(steps[stepIndex].minutes * 60)
            scheduleNotifications(from: stepIndex)
        } else { stepEnd = nil }
    }
    func togglePause() {
        if let p = pausedRemaining {
            stepEnd = Date().addingTimeInterval(p); pausedRemaining = nil
            scheduleNotifications(from: stepIndex, firstIn: p)
        } else {
            pausedRemaining = remaining
            UNUserNotificationCenter.current().removeAllPendingNotificationRequests()
        }
        haptic()
    }
    func addMinute() {
        extraSeconds += 60
        if let p = pausedRemaining { pausedRemaining = p + 60 }
        else if let end = stepEnd { stepEnd = end.addingTimeInterval(60); scheduleNotifications(from: stepIndex, firstIn: remaining) }
    }
    func reset() {
        stepIndex = -1; stepEnd = nil; pausedRemaining = nil; extraSeconds = 0
        UNUserNotificationCenter.current().removeAllPendingNotificationRequests()
    }
    func scheduleNotifications(from index: Int, firstIn: Double? = nil) {
        let center = UNUserNotificationCenter.current()
        center.removeAllPendingNotificationRequests()
        var acc = firstIn ?? steps[index].minutes * 60
        for i in index..<steps.count {
            if i > index { acc += steps[i].minutes * 60 }
            let c = UNMutableNotificationContent()
            c.title = "🥩 Panenka"
            c.body = i + 1 < steps.count ? "Další krok: \(steps[i + 1].title)" : "Hotovo! Dobrou chuť."
            c.sound = .default
            center.add(UNNotificationRequest(identifier: "step-\(i)", content: c,
                trigger: UNTimeIntervalNotificationTrigger(timeInterval: max(1, acc), repeats: false)))
        }
    }
    func haptic() { UINotificationFeedbackGenerator().notificationOccurred(.success) }
}
