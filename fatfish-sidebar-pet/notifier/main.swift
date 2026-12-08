// Fatfish notifier: posts one macOS notification with the pet's portrait, and
// brings DeepSeek Harness to the front when the notification is clicked.
//
// Run from inside FatfishNotifier.app/Contents/MacOS, so the bundle supplies the
// app identity and the icon. A message is read from `message.json` beside the
// bundle (title, body, image); argv is only a manual-test fallback. The file is
// removed once taken, so a launch caused by a click does not post a second banner.
//
// This has to be a real app bundle: macOS refuses notification authorization to a
// bare executable, and the bundle icon is what Notification Center shows.

import AppKit
import Foundation
import UserNotifications

/** The app a click brings forward. */
let dshBundleId = "com.deepseek.dsh"

let support = Bundle.main.bundleURL.deletingLastPathComponent()
let logURL = support.appendingPathComponent("notifier.log")
let messageURL = support.appendingPathComponent("message.json")

func log(_ line: String) {
    let stamp = ISO8601DateFormatter().string(from: Date())
    let text = "[\(stamp)] \(line)\n"
    if let handle = try? FileHandle(forWritingTo: logURL) {
        if (try? handle.seekToEnd()) == nil { return }
        handle.write(Data(text.utf8))
        try? handle.close()
    } else {
        try? text.write(to: logURL, atomically: true, encoding: .utf8)
    }
}

func bringDshForward() {
    if let app = NSRunningApplication.runningApplications(withBundleIdentifier: dshBundleId).first {
        app.unhide()
        let activated: Bool
        if #available(macOS 14.0, *) {
            activated = app.activate()
        } else {
            activated = app.activate(options: [.activateAllWindows, .activateIgnoringOtherApps])
        }
        log("activate \(dshBundleId) ok=\(activated)")
    }
    /* Launch Services reopen as a backstop: a background agent's activate() can be
       ignored, while an open request raises the app's windows. */
    guard let url = NSWorkspace.shared.urlForApplication(withBundleIdentifier: dshBundleId) else {
        log("dsh not found for activation")
        return
    }
    let configuration = NSWorkspace.OpenConfiguration()
    configuration.activates = true
    NSWorkspace.shared.openApplication(at: url, configuration: configuration) { _, error in
        log("opened dsh error=\(String(describing: error))")
    }
}

final class NotificationHandler: NSObject, UNUserNotificationCenterDelegate {
    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        log("click action=\(response.actionIdentifier)")
        bringDshForward()
        completionHandler()
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.4) { exit(0) }
    }

    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        completionHandler([.banner, .sound])
    }
}

struct Message: Decodable {
    let title: String?
    let body: String?
    let image: String?
}

/* A click response is delivered to an AppKit application, so the helper runs as
   one (accessory: no Dock icon, no menu bar) instead of a bare run loop. */
let application = NSApplication.shared
application.setActivationPolicy(.accessory)

let centre = UNUserNotificationCenter.current()
let handler = NotificationHandler()
centre.delegate = handler

/** Read and consume the pending message; nil means this launch is a click. */
func takeMessage() -> (title: String, body: String, image: String)? {
    guard let data = try? Data(contentsOf: messageURL),
          let message = try? JSONDecoder().decode(Message.self, from: data) else {
        return nil
    }
    try? FileManager.default.removeItem(at: messageURL)
    return (message.title ?? "大肥鱼", message.body ?? "", message.image ?? "")
}

var pending = takeMessage()
if pending == nil, CommandLine.arguments.count > 2 {
    /* Manual test: FatfishNotifier <title> <body> [image]. */
    let arguments = CommandLine.arguments
    pending = (arguments[1], arguments[2], arguments.count > 3 ? arguments[3] : "")
}

/**
 Copy the portrait before attaching it: UNNotificationAttachment moves the file
 it is handed into the notification data store, which consumes the original and
 breaks every later post.
 */
func attachmentCopy(_ path: String) -> String? {
    guard !path.isEmpty, FileManager.default.fileExists(atPath: path) else { return nil }
    let directory = support.appendingPathComponent("attachments", isDirectory: true)
    try? FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
    let source = URL(fileURLWithPath: path)
    let suffix = source.pathExtension.isEmpty ? "png" : source.pathExtension
    let destination = directory.appendingPathComponent(UUID().uuidString + "." + suffix)
    do {
        try FileManager.default.copyItem(at: source, to: destination)
        return destination.path
    } catch {
        log("copy failed \(error)")
        return nil
    }
}

func post(title: String, body: String, imagePath: String) {
    let content = UNMutableNotificationContent()
    content.title = title
    content.body = body
    content.sound = .default
    if let copy = attachmentCopy(imagePath) {
        if let attachment = try? UNNotificationAttachment(
            identifier: "pet",
            url: URL(fileURLWithPath: copy),
            options: nil
        ) {
            content.attachments = [attachment]
            log("attachment ok")
        } else {
            log("attachment failed")
        }
    }
    let request = UNNotificationRequest(
        identifier: UUID().uuidString,
        content: content,
        trigger: nil
    )
    centre.add(request) { error in
        log("add error=\(String(describing: error))")
        // Give the daemon a moment to take the banner, then leave. A later click
        // launches this bundle again and is handled by the delegate above.
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { exit(0) }
    }
}

if let message = pending {
    log("run title=\(message.title) body=\(message.body) image=\(message.image)")
    centre.getNotificationSettings { settings in
        log("status=\(settings.authorizationStatus.rawValue)")
        switch settings.authorizationStatus {
        case .authorized, .provisional:
            post(title: message.title, body: message.body, imagePath: message.image)
        case .notDetermined:
            centre.requestAuthorization(options: [.alert, .sound]) { granted, error in
                log("authorization granted=\(granted) error=\(String(describing: error))")
                if granted {
                    post(title: message.title, body: message.body, imagePath: message.image)
                } else {
                    exit(3)
                }
            }
        default:
            log("authorization refused")
            exit(3)
        }
    }
} else {
    log("no message: launched for a notification response")
    /* The response arrives through the delegate shortly after launch. */
    DispatchQueue.main.asyncAfter(deadline: .now() + 6) { exit(0) }
}

application.run()
