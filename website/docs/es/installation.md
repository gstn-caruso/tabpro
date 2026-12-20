<script setup>
import { useDownloads } from '../.vitepress/downloads'
const packages = useDownloads()
</script>

# Instalación

Elegí la descarga para tu sistema. También podés [ver todos los archivos de la versión](https://github.com/gstn-caruso/tabpro/releases/latest).

## Windows (64 bits)

Ejecutá el archivo que termina en <a :href="packages.windows"><code>windows-x64.exe</code></a>. Abrí tabpro desde el menú Inicio o el acceso directo del escritorio.

Para usar la edición portátil, descomprimí todo el archivo <a :href="packages.portable"><code>windows-x64.zip</code></a> y ejecutá `tabpro/tabpro.exe` dentro de la carpeta extraída. Ambas ediciones incluyen Java 25.

## macOS

Abrí el archivo que termina en <a :href="packages.macos"><code>macos-universal.dmg</code></a> y arrastrá **tabpro** a **Aplicaciones**. El mismo paquete funciona en Mac con Apple silicon o Intel e incluye Java.

## Debian y Ubuntu

Descargá el <a :href="packages.linux"><code>.deb</code></a>. Abrí una terminal en la carpeta de descarga y reemplazá el nombre del ejemplo por el de tu archivo.

```sh
sudo apt install ./tabpro_0.67.0_all.deb
tabpro
```

Si apt no encuentra `openjdk-25-jre`, verificá que tu distribución ofrezca Java 25 con soporte de escritorio. El paquete headless por sí solo no permite mostrar el editor.

## Otras distribuciones de Linux

Con Java 25 para escritorio instalado, descargá el archivo <a :href="packages.jar"><code>.jar</code></a>. En la carpeta de descarga, reemplazá la versión del ejemplo y ejecutá lo siguiente.

```sh
java -jar tabpro-app-0.67.0.jar
```

## Comprobá la instalación

Abrí tabpro desde el menú de aplicaciones y pulsá `Ctrl+N`. Para cambiar de idioma, pulsá `F12`, elegí **Idioma**, seleccioná Español o English y reiniciá tabpro. [Escribí tu primer riff](./manual).
