"""Run the live Chrome/Playwright acceptance tour against disposable local data.

Run from backend: python -m scripts.browser_acceptance. Install frontend npm
dependencies first. Set KO14_CHROME_PATH for a system Chrome, or install the
Playwright Chromium browser using npx playwright install chromium in frontend.
"""

import os
import subprocess
import sys
import tempfile
import time
from pathlib import Path
from urllib.request import urlopen


def main() -> None:
    root = Path(__file__).resolve().parents[2]
    with tempfile.TemporaryDirectory(prefix="ko14-browser-") as temporary:
        processes = []
        try:
            processes.append(
                subprocess.Popen(
                    [
                        sys.executable,
                        "-m",
                        "uvicorn",
                        "app.main:app",
                        "--port",
                        "18999",
                    ],
                    cwd=root / "backend",
                    env=dict(
                        os.environ,
                        KO14_DATABASE_URL=f"sqlite:///{temporary}/test.db",
                        KO14_ADMIN_KEY="browser-test",
                        KO14_RULE_OUTPUT=str(Path(temporary) / "approved"),
                    ),
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            )
            processes.append(
                subprocess.Popen(
                    [
                        "npm",
                        "run",
                        "dev",
                        "--",
                        "--port",
                        "5189",
                        "--host",
                        "127.0.0.1",
                        "--strictPort",
                    ],
                    cwd=root / "frontend",
                    env=dict(
                        os.environ, VITE_DEV_PROXY_TARGET="http://127.0.0.1:18999"
                    ),
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                )
            )
            for url in [
                "http://127.0.0.1:18999/api/v1/health",
                "http://127.0.0.1:5189",
            ]:
                for _ in range(100):
                    if any(p.poll() is not None for p in processes):
                        raise RuntimeError(
                            "Acceptance server exited. Ports 18999 and 5189 must be free."
                        )
                    try:
                        with urlopen(url, timeout=1):
                            break
                    except OSError:
                        time.sleep(0.1)
                else:
                    raise RuntimeError(f"Acceptance server did not start: {url}")
            subprocess.run(
                ["node", str(root / "frontend/e2e/academic.js")],
                cwd=root,
                check=True,
            )
            subprocess.run(
                ["npm", "run", "test:e2e"],
                cwd=root / "frontend",
                env=dict(os.environ, KO14_FRONTEND_URL="http://127.0.0.1:5189"),
                check=True,
            )
        finally:
            for process in processes:
                process.terminate()
            for process in processes:
                process.wait()


if __name__ == "__main__":
    main()
