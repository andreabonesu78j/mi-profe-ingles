#!/bin/sh
# Builds luminanima-luna.zip for upload. Always installs vendor/ (the AI SDK) first:
# a zip without it breaks every AI reading and horoscope on the live site.
set -e
cd "$(dirname "$0")/luminanima-luna"
composer install --no-dev --optimize-autoloader --no-interaction -q
php -r 'require "vendor/autoload.php"; exit(class_exists("Anthropic\\Client") ? 0 : 1);'
cd ..
rm -f luminanima-luna.zip
zip -qr luminanima-luna.zip luminanima-luna -x "*/.DS_Store"
n=$(unzip -l luminanima-luna.zip | grep -c "luminanima-luna/vendor/autoload.php")
[ "$n" -eq 1 ] || { echo "vendor missing from zip"; exit 1; }
ls -la luminanima-luna.zip
