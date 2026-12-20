#include <mach-o/dyld.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>

#if defined(__arm64__)
#define NATIVE_LAUNCHER "tabpro-arm64"
#elif defined(__x86_64__)
#define NATIVE_LAUNCHER "tabpro-x86_64"
#else
#error Unsupported macOS architecture
#endif

/* Run the jpackage launcher built for this slice of the universal executable. */
int main(int argc, char *argv[]) {
    (void)argc;
    char path[PATH_MAX];
    char resolved[PATH_MAX];
    uint32_t size = sizeof(path);
    if (_NSGetExecutablePath(path, &size) != 0 || realpath(path, resolved) == NULL) {
        fputs("Cannot locate the tabpro application bundle\n", stderr);
        return EXIT_FAILURE;
    }

    *strrchr(resolved, '/') = '\0';
    char launcher[PATH_MAX];
    int length = snprintf(launcher, sizeof(launcher), "%s/%s", resolved, NATIVE_LAUNCHER);
    if (length < 0 || (size_t)length >= sizeof(launcher)) {
        fputs("tabpro launcher path is too long\n", stderr);
        return EXIT_FAILURE;
    }

    argv[0] = launcher;
    execv(launcher, argv);
    perror(launcher);
    return EXIT_FAILURE;
}
