#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
VERSION="0.2.1"
CHECKSUM="e97a03c975f2e8b8b1395b7b99b789134d6a97d8f6cf2791f86d7d328a90c05d"
FRAMEWORK="NICardManagementSDKCore.xcframework"
DEST="${ROOT}/ios/Frameworks/${FRAMEWORK}"
TMP_DIR="$(mktemp -d "${TMPDIR:-/tmp}/nicard-core.XXXXXXXX")"
trap 'rm -rf "${TMP_DIR}"' EXIT

curl -fsSL "https://github.com/network-international/card-management-sdk-core/releases/download/${VERSION}/${FRAMEWORK}.zip" -o "${TMP_DIR}/core.zip"
ACTUAL_CHECKSUM="$(shasum -a 256 "${TMP_DIR}/core.zip" | awk '{print $1}')"
if [[ "${ACTUAL_CHECKSUM}" != "${CHECKSUM}" ]]; then
  echo "error: Core ${VERSION} archive checksum does not match" >&2
  exit 1
fi

unzip -q "${TMP_DIR}/core.zip" -d "${TMP_DIR}/extracted"
if [[ ! -d "${TMP_DIR}/extracted/${FRAMEWORK}" ]]; then
  echo "error: Core ${VERSION} archive does not contain ${FRAMEWORK}" >&2
  exit 1
fi

if [[ -e "${DEST}" || -L "${DEST}" ]]; then
  if ! diff -qr "${TMP_DIR}/extracted/${FRAMEWORK}" "${DEST}" >/dev/null; then
    echo "error: existing ${DEST} differs from verified Core ${VERSION}; remove it before retrying" >&2
    exit 1
  fi
else
  mkdir -p "$(dirname "${DEST}")"
  mv "${TMP_DIR}/extracted/${FRAMEWORK}" "${DEST}"
fi

echo "Core ${VERSION} is ready at ${DEST}"
