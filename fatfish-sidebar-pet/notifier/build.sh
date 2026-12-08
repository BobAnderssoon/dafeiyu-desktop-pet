#!/bin/sh
# Rebuild notifier/bin/FatfishNotifier as a universal binary.
#
# Needs the Xcode command-line tools (swiftc, lipo). The binary is committed so
# the plugin works without them; run this only after editing main.swift.
set -eu
cd "$(dirname "$0")"

CACHE="$(mktemp -d)"
trap 'rm -rf "$CACHE"' EXIT

swiftc -O -module-cache-path "$CACHE/arm64" \
  -target arm64-apple-macos11 -o "$CACHE/FatfishNotifier-arm64" main.swift
swiftc -O -module-cache-path "$CACHE/x86_64" \
  -target x86_64-apple-macos11 -o "$CACHE/FatfishNotifier-x86_64" main.swift

mkdir -p bin
lipo -create "$CACHE/FatfishNotifier-arm64" "$CACHE/FatfishNotifier-x86_64" \
  -output bin/FatfishNotifier
chmod +x bin/FatfishNotifier
file bin/FatfishNotifier
