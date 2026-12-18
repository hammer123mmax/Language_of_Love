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
        TabView {
            timerTab.tabItem { Label("Časovač", systemImage: "timer") }
            SaucesView().tabItem { Label("Omáčky", systemImage: "drop.fill") }
            TipsView().tabItem { Label("Tipy", systemImage: "lightbulb.fill") }
        }
        .tint(.orange)
    }
    var timerTab: some View {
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
                ForEach(steps.indices, id: \.self) { i in
                    let s = steps[i]
                    HStack { Text("\(i + 1). \(s.title)"); Spacer(); Text("\(Int(s.minutes.rounded())) min").foregroundStyle(.secondary) }
                        .font(.subheadline)
                }
            }.padding().background(RoundedRectangle(cornerRadius: 16).fill(Color.white.opacity(0.08)))
            Button { start() } label: {
                Text("▶  Start").font(.title2.bold()).frame(maxWidth: .infinity).padding()
                    .background(RoundedRectangle(cornerRadius: 18).fill(Color.orange)).foregroundStyle(.black)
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
                    .background(RoundedRectangle(cornerRadius: 18).fill(Color.orange)).foregroundStyle(.black)
            }
            Spacer()
        }
    }

    func controlButton(_ title: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Text(title).font(.headline).frame(maxWidth: .infinity).padding(.vertical, 14)
                .background(RoundedRectangle(cornerRadius: 14).fill(Color.white.opacity(0.12))).foregroundStyle(.white)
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


struct Sauce: Identifiable { let id = UUID(); let name: String; let emoji: String; let time: String; let ingredients: [String]; let steps: [String] }
struct SaucesView: View {
    let sauces = [
        Sauce(name: "Houbová smetanová", emoji: "🍄", time: "15 min",
              ingredients: ["250 g žampionů nebo hříbků", "1 cibule", "200 ml smetany ke šlehání", "máslo, sůl, pepř, tymián"],
              steps: ["Cibuli zpěň na másle, přidej nakrájené houby a restuj dozlatova.", "Zalij smetanou, osol, opepři a vař 5 minut do zhoustnutí.", "Podávej hned přes nakrájenou panenku."]),
        Sauce(name: "Pepřová", emoji: "🌶️", time: "10 min",
              ingredients: ["2 lžíce nakládaného zeleného pepře", "200 ml smetany", "50 ml vývaru", "máslo, sůl"],
              steps: ["Na výpeku z panenky rozpusť máslo a krátce orestuj pepř.", "Přilij vývar a smetanu, vař do zhoustnutí.", "Dosol podle chuti."]),
        Sauce(name: "Česnekovo-bylinkové máslo", emoji: "🧄", time: "5 min",
              ingredients: ["80 g změklého másla", "2 stroužky česneku", "petrželka, sůl, citronová šťáva"],
              steps: ["Máslo smíchej s prolisovaným česnekem a bylinkami.", "Zabal do fólie a nech ztuhnout v lednici.", "Plátek polož na horkou panenku, sám se rozteče."]),
        Sauce(name: "Brusinková", emoji: "🫐", time: "10 min",
              ingredients: ["150 g brusinek (i mražených)", "2 lžíce cukru", "100 ml červeného vína nebo vody", "skořice"],
              steps: ["Brusinky s cukrem a vínem vař 8 minut.", "Rozmačkej část bobulí vidličkou.", "Skvělá ke zvěřinovému stylu panenky."]),
        Sauce(name: "Medovo-hořčičná", emoji: "🍯", time: "5 min",
              ingredients: ["2 lžíce medu", "2 lžíce dijonské hořčice", "100 ml smetany", "sůl"],
              steps: ["Vše smíchej v rendlíku a krátce prohřej.", "Nenech vařit, jen zhoustnout.", "Sladko-pikantní, děti ji milují."])
    ]
    var body: some View {
        NavigationStack {
            List(sauces) { sauce in
                NavigationLink {
                    ScrollView {
                        VStack(alignment: .leading, spacing: 14) {
                            Text("\(sauce.emoji) \(sauce.name)").font(.title.bold())
                            Text("⏱ \(sauce.time)").foregroundStyle(.secondary)
                            Text("Suroviny").font(.headline)
                            ForEach(sauce.ingredients, id: \.self) { Text("• \($0)") }
                            Text("Postup").font(.headline)
                            ForEach(sauce.steps.indices, id: \.self) { i in Text("\(i + 1). \(sauce.steps[i])") }
                        }.frame(maxWidth: .infinity, alignment: .leading).padding()
                    }
                } label: {
                    HStack { Text(sauce.emoji).font(.title2); VStack(alignment: .leading) { Text(sauce.name).font(.headline); Text(sauce.time).font(.caption).foregroundStyle(.secondary) } }
                }
            }.navigationTitle("Omáčky k panence")
        }
    }
}
struct TipsView: View {
    struct Tip: Identifiable { let id = UUID(); let title: String; let text: String }
    let tips: [Tip] = [
        Tip(title: "🌡️ Teplota uvnitř", text: "Růžová 55–58 °C, střední 60–63 °C, propečená 68 °C+. Teploměr je jistota."),
        Tip(title: "🧂 Solení", text: "Osol až těsně před pečením, nebo aspoň 40 minut předem. Mezitím maso pouští vodu."),
        Tip(title: "🔥 Rozpálená pánev", text: "Pánev musí být opravdu horká, jinak se panenka dusí místo opečení."),
        Tip(title: "😴 Odpočinek", text: "Po opečení nech 8 minut odpočinout pod alobalem, šťáva se rozloží a nevyteče."),
        Tip(title: "🔪 Krájení", text: "Krájej kolmo na vlákna na plátky 1,5–2 cm, maso bude křehčí."),
        Tip(title: "🥩 Výběr masa", text: "Hledej panenku bez blan a šlach, sytě růžovou, bez zápachu. Blány předem odstraň."),
        Tip(title: "🍳 Přílohy", text: "Bramborová kaše, pečené brambory, grilovaná zelenina nebo špecle."),
        Tip(title: "🍷 Párování", text: "Lehké červené víno, třeba Frankovka, nebo nealko hroznový mošt.")
    ]
    var body: some View {
        NavigationStack {
            List(tips) { tip in
                VStack(alignment: .leading, spacing: 4) { Text(tip.title).font(.headline); Text(tip.text).font(.subheadline).foregroundStyle(.secondary) }
                    .padding(.vertical, 4)
            }.navigationTitle("Tipy od Maxe")
        }
    }
}
