const { spawnSync } = require('node:child_process');
const {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} = require('node:fs');
const { tmpdir } = require('node:os');
const path = require('node:path');

const checksum =
  '7e6d466bec1f7a7bbf3bef4d5ce46bbbb2d7f3f104da616b69cbde57587ff4f0';

(process.platform === 'win32' ? describe.skip : describe)(
  'prepare-core-ios',
  () => {
    let root;
    let framework;
    let curlLog;

    beforeEach(() => {
      root = mkdtempSync(path.join(tmpdir(), 'ni-core-test-'));
      mkdirSync(path.join(root, 'scripts'));
      mkdirSync(path.join(root, 'bin'));
      copyFileSync(
        path.join(__dirname, '..', 'prepare-core-ios.sh'),
        path.join(root, 'scripts', 'prepare-core-ios.sh')
      );
      framework = path.join(
        root,
        'ios',
        'Frameworks',
        'NICardManagementSDKCore.xcframework'
      );
      curlLog = path.join(root, 'curl-url');

      const commands = {
        curl: 'printf "%s" "$2" > "$FAKE_CURL_LOG"; printf archive > "$4"',
        shasum: 'printf "%s  %s\\n" "$FAKE_CHECKSUM" "$3"',
        unzip:
          'mkdir -p "$4/NICardManagementSDKCore.xcframework"; printf verified > "$4/NICardManagementSDKCore.xcframework/Info.plist"',
      };
      for (const [command, body] of Object.entries(commands)) {
        writeFileSync(path.join(root, 'bin', command), `#!/bin/sh\n${body}\n`, {
          mode: 0o755,
        });
      }
    });

    afterEach(() => {
      rmSync(root, { recursive: true, force: true });
    });

    function prepare(fakeChecksum = checksum) {
      return spawnSync(
        'bash',
        [path.join(root, 'scripts', 'prepare-core-ios.sh')],
        {
          encoding: 'utf8',
          env: {
            ...process.env,
            FAKE_CHECKSUM: fakeChecksum,
            FAKE_CURL_LOG: curlLog,
            PATH: `${path.join(root, 'bin')}:${process.env.PATH}`,
          },
        }
      );
    }

    it('installs a verified framework and accepts an identical cached copy', () => {
      expect(prepare().status).toBe(0);
      expect(readFileSync(curlLog, 'utf8')).toBe(
        'https://github.com/network-international/card-management-sdk-core/releases/download/0.2.2/NICardManagementSDKCore.xcframework.zip'
      );
      expect(readFileSync(path.join(framework, 'Info.plist'), 'utf8')).toBe(
        'verified'
      );
      expect(prepare().status).toBe(0);
    });

    it('rejects an incorrect archive checksum', () => {
      const result = prepare('incorrect');
      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain('archive checksum does not match');
    });

    it('does not overwrite a different cached framework', () => {
      mkdirSync(framework, { recursive: true });
      writeFileSync(path.join(framework, 'Info.plist'), 'existing');
      const result = prepare();
      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain('differs from verified Core');
      expect(readFileSync(path.join(framework, 'Info.plist'), 'utf8')).toBe(
        'existing'
      );
    });

    it('does not replace a dangling framework symlink', () => {
      mkdirSync(path.dirname(framework), { recursive: true });
      symlinkSync(path.join(root, 'missing-framework'), framework);
      const result = prepare();
      expect(result.status).not.toBe(0);
      expect(result.stderr).toContain('differs from verified Core');
    });
  }
);
