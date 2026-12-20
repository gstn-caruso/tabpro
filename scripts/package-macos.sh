#!/usr/bin/env bash
# Build a native jpackage image on each Mac, then assemble a universal DMG.
set -euo pipefail

cd "$(dirname "$0")/.."
if [[ $(uname -s) != Darwin ]]; then
  echo 'macOS packages must be built on macOS.' >&2
  exit 1
fi

version=$(xmllint --xpath 'string(/*[local-name()="project"]/*[local-name()="version"])' pom.xml)
target="$PWD/tabpro-app/target"
macos="$target/macos"
mkdir -p "$macos"
work=$(mktemp -d "$macos/work.XXXXXX")
trap 'rm -rf "$work"' EXIT

case "${1:-}" in
  image)
    arch=$(uname -m)
    jar="tabpro-app-$version.jar"
    mkdir -p "$work/input" "$work/images"
    cp "$target/$jar" LICENSE "$work/input/"

    # CFBundleVersion requires a positive first component. Keep the actual
    # release version in the final bundle's CFBundleShortVersionString.
    major=${version%%.*}
    bundle_version="$((major + 1)).${version#*.}"

    jpackage --type app-image --name tabpro --app-version "$bundle_version" \
      --vendor gstn-caruso --description 'Guitar tablature and score editor' \
      --mac-package-identifier com.gstncaruso.tabpro \
      --input "$work/input" --main-jar "$jar" --dest "$work/images" \
      --add-modules java.se,jdk.unsupported,jdk.localedata \
      --java-options '--add-exports=java.desktop/com.sun.media.sound=ALL-UNNAMED' \
      --java-options '--enable-native-access=ALL-UNNAMED'

    lipo -verify_arch "$arch" "$work/images/tabpro.app/Contents/MacOS/tabpro"
    # Tar preserves executable permissions, symlinks and the signed bundle.
    tar -czf "$macos/$arch.tar.gz" -C "$work/images" tabpro.app
    ;;

  universal)
    # Use one copy of the platform-independent jar, but retain complete JVM
    # images: even some non-Mach-O runtime files are architecture-dependent.
    for arch in arm64 x86_64; do
      mkdir -p "$work/$arch"
      tar -xzf "$macos/$arch.tar.gz" -C "$work/$arch"
    done
    mkdir -p "$work/dmg" "$macos/dist"
    app="$work/dmg/tabpro.app"
    ditto "$work/arm64/tabpro.app" "$app"
    contents="$app/Contents"
    mkdir -p "$contents/PlugIns"

    for arch in arm64 x86_64; do
      native="$work/$arch/tabpro.app/Contents"
      runtime="$contents/PlugIns/runtime-$arch.jdk"
      ditto "$native/runtime" "$runtime"
      lipo -verify_arch "$arch" "$runtime/Contents/Home/lib/server/libjvm.dylib"
      cp "$native/MacOS/tabpro" "$contents/MacOS/tabpro-$arch"
      # Each jpackage launcher reads the cfg named after its own executable.
      # $ROOTDIR is expanded by jpackage to the enclosing app bundle.
      awk -v runtime="\$ROOTDIR/Contents/PlugIns/runtime-$arch.jdk" -v version="$version" '
        /^\[Application\]$/ { print; print "app.runtime=" runtime; next }
        /^app\.runtime=/ { next }
        /^java-options=-Djpackage\.app-version=/ { print "java-options=-Djpackage.app-version=" version; next }
        { print }
      ' \
        "$native/app/tabpro.cfg" > "$contents/app/tabpro-$arch.cfg"
      codesign --force --sign - "$contents/MacOS/tabpro-$arch"
    done

    rm -rf "$contents/runtime" "$contents/app/tabpro.cfg"
    /usr/libexec/PlistBuddy -c "Set :CFBundleShortVersionString $version" "$contents/Info.plist"
    clang -Wall -Wextra -Werror -arch arm64 -arch x86_64 -mmacosx-version-min=12.0 \
      scripts/macos-launcher.c -o "$contents/MacOS/tabpro"
    lipo -verify_arch arm64 x86_64 "$contents/MacOS/tabpro"
    codesign --force --sign - "$app"
    codesign --verify --deep --strict "$app"

    ln -s /Applications "$work/dmg/Applications"
    hdiutil create -ov -volname tabpro -srcfolder "$work/dmg" -format UDZO \
      "$macos/dist/tabpro_${version}_macos-universal.dmg"
    ;;

  *)
    echo "Usage: $0 {image|universal}" >&2
    exit 1
    ;;
esac
