/*
 * Prints the words that can be seen in each picture of the iPhone test. So the report also shows what was really
 * on the screen, not only what the iPhone says about it. It uses the text recognition that is part of macOS.
 */
import Foundation
import Vision

for path in CommandLine.arguments.dropFirst() {
    let request = VNRecognizeTextRequest()
    try? VNImageRequestHandler(url: URL(fileURLWithPath: path)).perform([request])
    let words = (request.results ?? []).compactMap { $0.topCandidates(1).first?.string }
    print("\(URL(fileURLWithPath: path).lastPathComponent): \(words.joined(separator: " | "))\n")
}
