# Instalación

Abrí la [última versión](https://github.com/gstn-caruso/tabpro/releases/latest) y desplegá **Assets**. El número de versión en los archivos cambia con cada lanzamiento.

## Windows (64 bits)

Ejecutá el archivo que termina en `windows-x64.exe`. Abrí tabpro desde el menú Inicio o el acceso directo del escritorio.

Para usar la edición portátil, descomprimí todo el archivo `windows-x64.zip` y ejecutá `tabpro/tabpro.exe` dentro de la carpeta extraída. Ambas ediciones incluyen Java 25.

## Debian y Ubuntu

Descargá el `.deb`. Abrí una terminal en la carpeta de descarga y reemplazá el nombre del ejemplo por el de tu archivo.

```sh
sudo apt install ./tabpro_0.66.1_all.deb
tabpro
```

Si apt no encuentra `openjdk-25-jre`, verificá que tu distribución ofrezca Java 25 con soporte de escritorio. El paquete headless por sí solo no permite mostrar el editor.

## Comprobá la instalación

Abrí tabpro desde el menú de aplicaciones y pulsá `Ctrl+N`. Para cambiar de idioma, pulsá `F12`, elegí **Idioma**, seleccioná Español o English y reiniciá tabpro. [Escribí tu primer riff](./).
