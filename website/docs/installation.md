<script setup>
import { useDownloads } from './.vitepress/downloads'
const packages = useDownloads()
</script>

# Installation

Choose a download for your system below. You can also [browse all release files](https://github.com/gstn-caruso/tabpro/releases/latest).

## Windows (64-bit)

Run the file ending in <a :href="packages.windows"><code>windows-x64.exe</code></a>. Open tabpro from the Start menu or the desktop shortcut.

For a portable copy, extract the complete <a :href="packages.portable"><code>windows-x64.zip</code></a> archive and run `tabpro/tabpro.exe` inside it. Both editions include Java 25.

## macOS

Open the file ending in <a :href="packages.macos"><code>macos-universal.dmg</code></a> and drag **tabpro** to **Applications**. The same package works on both Apple silicon and Intel Macs and includes Java.

## Debian and Ubuntu

Download the <a :href="packages.linux"><code>.deb</code></a>. In a terminal in the download folder, replace the example filename with yours.

```sh
sudo apt install ./tabpro_0.67.0_all.deb
tabpro
```

If apt cannot resolve `openjdk-25-jre`, check that your distribution offers Java 25 with desktop support. The headless package alone cannot display the editor.

## Other Linux distributions

Install a Java 25 desktop runtime and download the <a :href="packages.jar"><code>.jar</code></a>. In the download folder, replace the version in this example with yours.

```sh
java -jar tabpro-app-0.67.0.jar
```

## Check the installation

Open tabpro from the applications menu and press `Ctrl+N`. To change languages, press `F12`, choose **Language**, select English or Español and restart. [Write your first riff](./manual).
