# Installation

Open the [latest release](https://github.com/gstn-caruso/tabpro/releases/latest) and expand **Assets**. The version number in the filenames changes with each release.

## Windows (64-bit)

Run the file ending in `windows-x64.exe`. Open tabpro from the Start menu or the desktop shortcut.

For a portable copy, extract the complete `windows-x64.zip` archive and run `tabpro/tabpro.exe` inside it. Both editions include Java 25.

## Debian and Ubuntu

Download the `.deb`. In a terminal in the download folder, replace the example filename with yours.

```sh
sudo apt install ./tabpro_0.66.1_all.deb
tabpro
```

If apt cannot resolve `openjdk-25-jre`, check that your distribution offers Java 25 with desktop support. The headless package alone cannot display the editor.

## Check the installation

Open tabpro from the applications menu and press `Ctrl+N`. To change languages, press `F12`, choose **Language**, select English or Español and restart. [Write your first riff](./).
