/*
 * Uses our website like a person would, on a simulated iPhone or iPad: first in Safari, then installed from
 * Safari ("Add to Home Screen"). GitHub's Mac runs it, see .github/workflows/iphone.yml. It is not part of the app.
 *
 * Apple's test tool finds buttons by the words that VoiceOver, the screen reader, would read aloud. So a button
 * without a proper name would make this test fail too. site.mjs shows the website and can switch it off.
 */
import XCTest

/** The texts of our buttons in one language. site.mjs collects them from the website's own files. */
struct Words: Decodable {
    let front, device, stuck, again, offline, welcome, agree, goOn, decline, declined, remember, remove, removed, skip, back: String
    let results, also, housing, official: String
    let questions: [String: String]
    let answers: [String: [String: String]]
    let details: [String: String]
}

@MainActor
final class IPhoneTest: XCTestCase {
    let address = "http://localhost:4180/scheme-helper/"
    let safari = XCUIApplication(bundleIdentifier: "com.apple.mobilesafari")
    let home = XCUIApplication(bundleIdentifier: "com.apple.springboard") // the Home Screen
    lazy var page = safari // the app that shows our pages at the moment
    static var hasIcon = false // without it, the tests of the installed app cannot work
    static var wishes = 0

    let farmer = ["36_59", "farming", "up_to_1_2_lakh", "farming", "rural"]
    let student = ["18_35", "student", "up_to_1_2_lakh", "education", "urban"]
    let housing = ["36_59", "daily_wage", "up_to_1_2_lakh", "housing", "rural"]

    // MARK: Small helpers

    func file(_ name: String) -> URL {
        URL(fileURLWithPath: ProcessInfo.processInfo.environment["SHARED"] ?? "/tmp/shared").appendingPathComponent(name)
    }
    lazy var words: [String: Words] = try! JSONDecoder().decode([String: Words].self, from: Data(contentsOf: file("words.json")))
    var en: Words { words["en"]! }

    func note(_ line: String) {
        let data = Data((line + "\n").utf8)
        if let report = try? FileHandle(forWritingTo: file("report.txt")) {
            report.seekToEndOfFile()
            report.write(data)
            try? report.close()
        } else {
            try? data.write(to: file("report.txt"))
        }
    }
    @discardableResult
    func check(_ what: String, _ fine: Bool, _ detail: String = "") -> Bool {
        note("\(fine ? "ok  " : "FAIL") \(what)\(detail.isEmpty ? "" : ": \(detail)")")
        if !fine { XCTFail(what) }
        return fine
    }
    func pause(_ seconds: Double) { RunLoop.current.run(until: Date(timeIntervalSinceNow: seconds)) }

    /** Makes a picture small and gives the red, green and blue of each dot, row by row. */
    func dots(_ picture: XCUIScreenshot, _ width: Int, _ height: Int) -> [[Int]] {
        guard let image = picture.image.cgImage, let space = CGColorSpace(name: CGColorSpace.sRGB),
              let canvas = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: width * 4, space: space,
                                     bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { return [] }
        canvas.draw(image, in: CGRect(x: 0, y: 0, width: width, height: height))
        return withExtendedLifetime(canvas) { () -> [[Int]] in // the numbers disappear together with the canvas
            guard let data = canvas.data?.assumingMemoryBound(to: UInt8.self) else { return [] }
            return (0..<(width * height)).map { [Int(data[$0 * 4]), Int(data[$0 * 4 + 1]), Int(data[$0 * 4 + 2])] }
        }
    }
    func isOurGreen(_ dot: [Int]) -> Bool { abs(dot[0] - 15) < 25 && abs(dot[1] - 76) < 25 && abs(dot[2] - 74) < 25 }

    /** How much of a picture shows our dark green, in percent. "screen" leaves out the bars at the top and at the bottom. */
    func green(_ picture: XCUIScreenshot, screen: Bool = false) -> Int {
        let all = dots(picture, 200, 200)
        let part = screen ? Array(all.dropFirst(20 * 200).dropLast(30 * 200)) : all
        return part.isEmpty ? 0 : part.filter(isOurGreen).count * 100 / part.count
    }
    /** Draws the screen with letters in the report, so that we understand a failure without the picture. */
    func sketch() {
        let width = 48, height = 40
        let all = dots(XCUIScreen.main.screenshot(), width, height)
        for row in 0..<(all.count / width) {
            let line = all[(row * width)..<((row + 1) * width)].map { dot -> String in
                if isOurGreen(dot) { return "#" }
                let light = dot.reduce(0, +) / 3
                return light > 225 ? "." : light > 150 ? "-" : light > 75 ? "+" : "@"
            }
            note("       " + line.joined())
        }
    }
    /** Our message has three big green buttons. Looks at the screen itself: Apple's test tool may not read a page that still loads. */
    func checkMessage(_ what: String, _ name: String) {
        let start = Date()
        var share = 0
        repeat { pause(3); share = green(XCUIScreen.main.screenshot(), screen: true) } while share < 2 && Date().timeIntervalSince(start) < 75
        if !check("\(what): our message with its green buttons is on the screen", (2...40).contains(share), "after \(Int(Date().timeIntervalSince(start))) seconds, they cover \(share)%") {
            note("     the phone asked: \(ask("log"))")
            sketch()
            // For our report: which of the hanging files keeps the phone from drawing the page? Our background is 234, 244, 241.
            for mode in ["hang", "no-manifest", "no-script", "no-both"] {
                note("     colour in the middle: \(dots(XCUIScreen.main.screenshot(), 21, 21).dropFirst(10 * 21 + 10).first ?? [])")
                ask(mode)
                page.terminate()
                page.open(URL(string: address)!)
                pause(30)
                note("     \"\(mode)\" after 30 seconds: the buttons cover \(green(XCUIScreen.main.screenshot(), screen: true))%")
            }
        }
        picture(name)
    }

    /** Asks site.mjs for a good or bad connection: "on", "off", "half", "hang" or "style" (explained there). */
    @discardableResult
    func ask(_ wish: String) -> String {
        Self.wishes += 1
        let number = "\(Self.wishes)"
        try? "\(number) \(wish)".write(to: file("wish"), atomically: true, encoding: .utf8)
        for _ in 0..<150 {
            pause(0.1)
            if let answer = try? String(contentsOf: file("answer"), encoding: .utf8), answer.hasPrefix(number + " ") {
                return String(answer.dropFirst(number.count + 1))
            }
        }
        return "no answer"
    }
    func picture(_ name: String) {
        try? XCUIScreen.main.screenshot().pngRepresentation.write(to: file("pictures/\(name).png"))
    }
    /** Shows what is on the screen, to understand a failure. Without "pages", our own website is left out. */
    func tree(_ app: XCUIApplication, pages: Bool = true) {
        var inside: Int? // how far the web page is indented, while we are inside it
        var lines: [String] = []
        for line in app.debugDescription.components(separatedBy: "\n") {
            let indent = line.prefix { $0 == " " }.count
            if let edge = inside, indent > edge { continue }
            inside = !pages && line.contains("WebView, ") ? indent : nil
            if line.contains("label:") || line.contains("identifier:") { lines.append(String(line.trimmingCharacters(in: .whitespaces).prefix(170))) }
        }
        for line in lines.prefix(90) { note("       " + line) }
    }

    // MARK: Reading and tapping our pages

    func one(_ text: String) -> XCUIElement {
        page.webViews.descendants(matching: .any).matching(NSPredicate(format: "label == %@", text)).firstMatch
    }
    /** Something to tap whose name begins with this text. An iPhone calls a button that can stay chosen a "switch". */
    func control(_ text: String) -> XCUIElement {
        let kinds = [XCUIElement.ElementType.button, .switch, .link].map { NSNumber(value: $0.rawValue) } as NSArray
        return page.webViews.descendants(matching: .any)
            .matching(NSPredicate(format: "elementType IN %@ AND label BEGINSWITH %@", kinds, text)).firstMatch
    }
    func isChosen(_ button: XCUIElement) -> Bool { button.exists && "\(button.value ?? "")" == "1" }
    /** While a page is still moving, iOS uses a tap only to stop it. */
    func waitUntilStill(_ button: XCUIElement) {
        var last = button.frame
        for _ in 0..<20 {
            pause(0.3)
            let now = button.frame
            if now == last { return }
            last = now
        }
    }
    @discardableResult
    func press(_ text: String) -> Bool {
        let button = control(text)
        guard button.waitForExistence(timeout: 15) else { note("     not found: \(text)"); return false }
        for _ in 0..<10 {
            waitUntilStill(button)
            let middle = button.frame.midY
            if middle > 0 && middle < home.frame.height && button.isHittable { break }
            if middle > home.frame.height / 2 { page.swipeUp(velocity: .slow) } else { page.swipeDown(velocity: .slow) }
        }
        button.tap()
        return true
    }
    /** Every text on the page, also below the edge of the screen, with its place. */
    func texts() -> [(label: String, frame: CGRect)] {
        guard let root = try? page.webViews.firstMatch.snapshot() else { return [] }
        var all: [(label: String, frame: CGRect)] = []
        func walk(_ one: any XCUIElementSnapshot) {
            if !one.label.isEmpty { all.append((label: one.label, frame: one.frame)) }
            for child in one.children { walk(child) }
        }
        walk(root)
        return all
    }
    func checkFits(_ screen: String) {
        let edge = page.webViews.firstMatch.frame
        let all = texts()
        // The link "Skip to main content" waits far to the left until a keyboard reaches it.
        let out = all.filter { $0.frame.width > 0 && $0.frame.maxX > 0 && ($0.frame.minX < edge.minX - 1 || $0.frame.maxX > edge.maxX + 1) }
        check("\(screen): nothing is wider than the screen", !all.isEmpty && out.isEmpty,
              "\(all.count) texts, \(Int(edge.width)) wide" + out.prefix(3).map { " | \($0.label.prefix(40)) \($0.frame)" }.joined())
    }
    /** Answers the five questions, beginning at the first screen. */
    func answer(_ family: [String], _ w: Words) -> Bool {
        guard press(w.agree) else { return false }
        for (field, id) in zip(["age_group", "occupation", "income_range", "need", "setting"], family) {
            guard one(w.questions[field]!).waitForExistence(timeout: 10), press(w.answers[field]![id]!) else { return false }
        }
        return one(w.results).waitForExistence(timeout: 10)
    }
    func checkFamily(_ name: String, _ family: [String], _ w: Words, suggested: [String], also: [String], says: String? = nil) {
        guard answer(family, w) else { check("\(name): five questions", false); picture("failed-\(name)"); tree(page); return }
        let all = texts()
        let line = all.first { $0.label == w.also }?.frame.minY ?? .infinity
        var above: [String] = [], below: [String] = []
        for (id, label) in w.details {
            guard let place = all.first(where: { $0.label == label })?.frame.minY else { continue }
            if place < line { above.append(id) } else { below.append(id) }
        }
        let message = says == nil || all.contains { $0.label == says }
        check("\(name): five questions with taps", above.sorted() == suggested && below.sorted() == also && message,
              "suggested \(above.sorted()), also \(below.sorted())" + (says == nil ? "" : ", honest message \(message)"))
    }

    // MARK: The installed app

    var icon: XCUIElement { home.icons.matching(NSPredicate(format: "label == 'Scheme Helper'")).firstMatch }

    /** Shows the page of the Home Screen that has our icon. */
    func goToIcon() -> Bool {
        XCUIDevice.shared.press(.home)
        guard icon.waitForExistence(timeout: 10) else { check("the icon is on the Home Screen", false); tree(home); return false }
        pause(2)
        if !icon.isHittable { XCUIDevice.shared.press(.home); pause(2) } // back to the first page of the Home Screen
        for _ in 0..<4 where !icon.isHittable { home.swipeLeft(); pause(1) }
        waitUntilStill(icon)
        return true
    }
    /** An empty grey square has no green, our picture has much of it. */
    func greenInIcon() -> Int { icon.isHittable ? green(icon.screenshot()) : 0 }

    /** Taps the icon on the Home Screen. */
    @discardableResult
    func openInstalled() -> Bool {
        guard Self.hasIcon else { check("it is installed", false); return false }
        let left = XCUIApplication(bundleIdentifier: "com.apple.webapp")
        if left.state != .notRunning { left.terminate(); pause(1) } // still open after a failure in an earlier part
        guard goToIcon() else { return false }
        icon.tap()
        pause(3)
        page = XCUIApplication(bundleIdentifier: "com.apple.webapp") // how iOS calls an installed website
        return check("a tap on the icon opens the app", page.wait(for: .runningForeground, timeout: 45))
    }
    /** Closes it completely, like swiping it away. */
    func closeInstalled() {
        pause(2)
        page.terminate()
        pause(1)
    }

    // MARK: The test, in this order

    func test1Safari() {
        note("\nIn Safari, with a very bad connection")
        for (mode, what) in [("hang", "only the start page arrives, the rest hangs"), ("style", "only the style file hangs"), ("half", "all but the start page breaks off")] {
            ask("log")
            check("the test website can do this", ask(mode) == mode)
            safari.open(URL(string: address)!)
            checkMessage(what, "0-\(mode)")
        }
        for (id, w) in words.sorted(by: { $0.key < $1.key }) {
            check("the message explains it (\(id))", one(w.stuck).waitForExistence(timeout: 60) && control(w.again).exists)
        }
        check("the test website is on", ask("on") == "on")
        let tip = safari.descendants(matching: .any).matching(identifier: "PopoverDismissRegion").firstMatch
        for _ in 0..<3 where tip.exists { note("     closed a tip of Safari on top of the page"); tip.tap(); pause(4) }
        ask("log")
        press(en.again)
        if !one(en.front).waitForExistence(timeout: 20) {
            let asked = ask("log")
            note("     after the first tap on \"Try again\", the phone asked: \(asked); a tip was open: \(tip.exists)")
            picture("0-first-tap")
            if asked == "nothing" { press(en.again) } // a tap that never reached our page; a person would tap again
        }
        guard check("the front page opens", one(en.front).waitForExistence(timeout: 60)) else {
            note("     the phone asked: \(ask("log"))")
            picture("failed-safari")
            return tree(safari)
        }
        check("it recognises the iPhone or iPad", isChosen(control(en.device)))
        check("\"\(en.offline)\" appears", one(en.offline).waitForExistence(timeout: 90))
        checkFits("front page")
        picture("1-safari")
    }

    func test2SafariWithoutInternet() {
        note("\nIn Safari, without the website's server")
        check("the test website is off", ask("off") == "off")
        defer { ask("on") }
        safari.terminate()
        pause(1)
        safari.open(URL(string: address + "#/start")!)
        guard check("the website opens", one(en.welcome).waitForExistence(timeout: 120)) else { picture("failed-safari-offline"); return tree(safari, pages: false) }
        checkFamily("farmer in English", farmer, en, suggested: ["pm_kisan"], also: ["pm_jay"])
        press(en.remove)
    }

    func test3Install() {
        note("\nInstall it with the steps of our guide")
        check("the test website is on", ask("on") == "on")
        safari.open(URL(string: address)!)
        _ = one(en.front).waitForExistence(timeout: 30)
        func button(_ names: [String]) -> XCUIElement {
            safari.buttons.matching(NSPredicate(format: "label IN %@ OR identifier IN %@", names as NSArray, names as NSArray)).firstMatch
        }
        let share = button(["Share", "ShareButton"])
        if !share.waitForExistence(timeout: 5) || !share.isHittable {
            let menu = button(["Page Menu", "PageFormatMenuButton", "PageMenuButton", "More", "MoreMenuButton"])
            guard check("there is a \"Share\" or a \"Page Menu\" button", menu.exists) else { picture("failed-menu"); return tree(safari, pages: false) }
            note("     \"Share\" is behind the button \"\(menu.label)\" (\(menu.identifier))")
            menu.tap()
        }
        guard check("\"Share\" is there", share.waitForExistence(timeout: 5)) else { picture("failed-share"); return tree(safari, pages: false) }
        share.tap()
        pause(2)
        picture("2-share")
        let add = safari.descendants(matching: .any).matching(NSPredicate(format: "label == 'Add to Home Screen'")).firstMatch
        let more = safari.descendants(matching: .any).matching(NSPredicate(format: "label == 'View More'")).firstMatch
        let copy = safari.descendants(matching: .any).matching(NSPredicate(format: "label == 'Copy'")).firstMatch
        for _ in 0..<30 { // the list comes from another part of iOS and needs a moment
            if add.exists || more.exists || copy.exists { break }
            pause(1)
        }
        pause(2)
        if UIDevice.current.userInterfaceIdiom == .phone { // on an iPad, the list is a small window that cannot be moved like this
            for _ in 0..<4 where !(add.exists && add.isHittable) { safari.swipeUp(); pause(1) }
        }
        if !add.exists && more.exists { note("     tapped \"View More\" first"); more.tap(); pause(2); picture("2-share-more") }
        for _ in 0..<6 where !(add.exists && add.isHittable) { safari.swipeUp(); pause(1) }
        guard check("\"Add to Home Screen\" is in the list", add.exists && add.isHittable) else { picture("failed-list"); return tree(safari, pages: false) }
        add.tap()
        let asApp = safari.switches.matching(NSPredicate(format: "label BEGINSWITH 'Open as Web App'")).firstMatch
        let shown = asApp.waitForExistence(timeout: 40)
        check("\"Open as Web App\" is already on", isChosen(asApp), shown ? "" : "not shown")
        picture("3-add")
        let name = safari.textFields.matching(NSPredicate(format: "value == 'Scheme Helper'")).firstMatch
        check("the suggested name is \"Scheme Helper\"", name.waitForExistence(timeout: 5))
        let ready = safari.buttons["Add"].firstMatch
        guard check("there is an \"Add\" button", ready.waitForExistence(timeout: 5)) else { return tree(safari, pages: false) }
        ready.tap()
        Self.hasIcon = check("the icon is on the Home Screen", icon.waitForExistence(timeout: 20))
        picture("4-icon")
        let start = Date()
        while greenInIcon() < 15 && Date().timeIntervalSince(start) < 60 { pause(2) } // iOS may first show an empty square
        note("     our dark green covers \(greenInIcon())% of the icon after \(Int(Date().timeIntervalSince(start))) seconds")
    }

    func test4InstalledApp() {
        note("\nThe installed app, first opening with the internet on")
        var there = false
        for opening in 1...2 {
            ask("log")
            guard openInstalled() else { return picture("failed-app") }
            let start = Date()
            there = one(en.welcome).waitForExistence(timeout: 120) // the very first opening can be slow on GitHub's Macs
            let asked = ask("log")
            note("     opening \(opening): \(there ? "first screen" : "NO first screen") after \(Int(Date().timeIntervalSince(start))) more seconds; the phone asked: \(asked)")
            if there { break }
            picture("failed-app-\(opening)")
            tree(page)
            closeInstalled()
            // Nobody asked for our website? Then iOS hung before our app began, and a person would open it again.
            // If the phone did ask, the fault may be ours, and it stays a failure.
            if asked.contains("asks") { break }
        }
        guard check("it opens straight into the assistant", there) else { return }
        check("there is no address bar", page.textFields.count == 0)
        let clock = home.statusBars.firstMatch.frame.maxY
        let top = control("Scheme Helper").frame.minY
        check("the clock does not cover our green bar", top >= clock - 1, "clock ends at \(clock), our name begins at \(top)")
        check("\"\(en.offline)\" appears", one(en.offline).waitForExistence(timeout: 90))
        checkFits("first screen")
        press(en.decline)
        check("\"\(en.decline)\" shows a kind message and no question", one(en.declined).waitForExistence(timeout: 5) && !one(en.questions["age_group"]!).exists)
        picture("5-app")
        closeInstalled()
    }

    func test5InstalledWithoutInternet() {
        note("\nThe installed app, without the website's server")
        check("the test website is off", ask("off") == "off")
        guard openInstalled() else { return }
        guard check("it opens", one(en.welcome).waitForExistence(timeout: 120)) else { picture("failed-offline"); return tree(page) }
        checkFamily("farmer in English", farmer, en, suggested: ["pm_kisan"], also: ["pm_jay"])
        checkFits("suggestions in English")
        picture("6-en")
        press(en.remove)
        checkFamily("student in English", student, en, suggested: ["scholarships"], also: ["pm_jay"])
        press(en.remove)
        checkFamily("housing in English", housing, en, suggested: [], also: ["pm_jay"], says: en.housing)
        press(en.remove)
        for (id, name) in [("ta", "தமிழ்"), ("hi", "हिन्दी"), ("ml", "മലയാളം")] {
            press(name)
            checkFamily("farmer in \(name)", farmer, words[id]!, suggested: ["pm_kisan"], also: ["pm_jay"])
            checkFits("suggestions in \(name)")
            picture("6-\(id)")
            press(words[id]!.remove)
        }
        press("English")
        closeInstalled()
    }

    func test6Privacy() {
        note("\nRemember and Delete, in the installed app")
        ask("off")
        func twoAnswers() {
            press(en.agree)
            press(en.answers["age_group"]!["36_59"]!)
            press(en.answers["occupation"]!["farming"]!)
            check("two questions answered", one(en.questions["income_range"]!).waitForExistence(timeout: 10))
        }
        /** The first screen has one main button: "Continue" if something was kept, "I agree, start" if nothing was. */
        func answersAreGone(_ when: String) {
            let start = Date()
            let opened = one(en.welcome).waitForExistence(timeout: 120) // GitHub's Macs are sometimes slow, and that is not our fault
            let seconds = Int(Date().timeIntervalSince(start))
            let fresh = opened && one(en.agree).waitForExistence(timeout: 10)
            let kept = one(en.goOn).exists
            if !check("\(when), the answers are gone", fresh && !kept, "first screen \(opened ? "after \(seconds) seconds" : "NEVER came"), \"\(en.agree)\" \(fresh), \"\(en.goOn)\" \(kept)") {
                picture("failed-answers")
                tree(page)
            }
        }
        guard openInstalled() else { return }
        guard check("it opens", one(en.agree).waitForExistence(timeout: 120)) else { return tree(page) }
        twoAnswers()
        closeInstalled()
        openInstalled()
        answersAreGone("\"Remember\" off: after closing")
        press(en.remember)
        check("\"Remember on this device\" can be switched on", isChosen(control(en.remember)))
        twoAnswers()
        closeInstalled()
        openInstalled()
        _ = one(en.remember).waitForExistence(timeout: 60) // GitHub's Macs are sometimes slow
        let kept = one(en.goOn).waitForExistence(timeout: 30)
        check("\"Remember\" on: after closing, it offers \"\(en.goOn)\"", kept)
        if !kept { tree(page) }
        press(en.goOn)
        check("and it goes on with the third question", one(en.questions["income_range"]!).waitForExistence(timeout: 10))
        press(en.remove)
        check("\"Delete my answers\" says that nothing is saved", one(en.removed).waitForExistence(timeout: 10))
        closeInstalled()
        openInstalled()
        answersAreGone("after Delete and closing")
    }

    func test7TurnAndLinks() {
        note("\nTurning the phone, and official links")
        ask("on")
        guard openInstalled() else { return }
        guard check("five questions with taps", answer(farmer, en)) else { return tree(page) }
        let upright = Dictionary(texts().map { ($0.label, $0.frame.height) }, uniquingKeysWith: max)
        XCUIDevice.shared.orientation = .landscapeLeft
        pause(3)
        check("turning the phone keeps the answers", one(en.results).exists)
        checkFits("sideways")
        // Text that fits on one line stays as high as it was, unless iOS makes the letters bigger by itself.
        // Our big headings are left out: they may grow a little on a wide screen (see "clamp" in styles.css).
        let sideways = Dictionary(texts().map { ($0.label, $0.frame.height) }, uniquingKeysWith: max)
        let lines = upright.filter { $0.value > 0 && $0.value < 30 && sideways[$0.key] != nil }
        let grown = sideways.filter { lines[$0.key] != nil && $0.value > lines[$0.key]! + 1 }
        check("normal text keeps its size", lines.count > 10 && grown.isEmpty, "\(lines.count) lines " + grown.prefix(4).map { "\($0.key.prefix(30)) \(upright[$0.key]!) -> \($0.value)" }.joined(separator: " | "))
        picture("7-sideways")
        XCUIDevice.shared.orientation = .portrait
        pause(2)
        press(en.details["pm_kisan"]!)
        guard check("the details open", control(en.official).waitForExistence(timeout: 10)) else { return tree(page) }
        // The link counts as opened when something else covers our page, so that the link cannot be tapped any more.
        func covered() -> Bool { page.state != .runningForeground || !control(en.official).isHittable }
        press(en.official)
        var seconds = 0
        while seconds < 60 && !covered() { pause(1); seconds += 1 }
        let opened = check("the official link opens outside our pages", covered(), "after about \(seconds) seconds, Safari itself in front: \(safari.state == .runningForeground)")
        pause(3)
        picture("8-link")
        let viewer = XCUIApplication(bundleIdentifier: "com.apple.SafariViewService") // Safari's window inside other apps
        if safari.state == .runningForeground {
            page.activate()
        } else if opened {
            let names = NSPredicate(format: "label IN {'Close', 'Done'}")
            let close = [viewer, page].map { $0.buttons.matching(names).firstMatch }.first { $0.exists }
            check("there is a button to come back", close != nil, close.map { "\"\($0.label)\"" } ?? "")
            if close == nil { tree(viewer, pages: false); tree(page, pages: false) }
            close?.tap()
        }
        pause(3)
        check("we can come back to our page", !covered())
        picture("9-back")
        check("and afterwards the details are still there", control(en.official).waitForExistence(timeout: 10))
    }

    func test8Icon() {
        note("\nThe icon on the Home Screen, at the end")
        guard Self.hasIcon else { check("it is installed", false); return }
        guard goToIcon() else { return }
        let green = greenInIcon()
        check("it shows our picture, not an empty square", green >= 15, "our dark green covers \(green)% of it")
        picture("10-icon")
    }
}
