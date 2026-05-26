import { cpSync, existsSync, mkdirSync, readdirSync, statSync, copyFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';

const SRC_DIR = 'src';
const DIST_DIR = 'dist';

const copyDeclarationFiles = (sourceDir) => {
  const entries = readdirSync(sourceDir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = join(sourceDir, entry.name);
    if (entry.isDirectory()) {
      copyDeclarationFiles(fullPath);
      continue;
    }

    if (!entry.isFile() || !entry.name.endsWith('.d.ts')) {
      continue;
    }

    const targetPath = join(DIST_DIR, relative(SRC_DIR, fullPath));
    mkdirSync(dirname(targetPath), { recursive: true });
    copyFileSync(fullPath, targetPath);
  }
};

if (!existsSync(DIST_DIR)) {
  mkdirSync(DIST_DIR, { recursive: true });
}

if (existsSync(SRC_DIR) && statSync(SRC_DIR).isDirectory()) {
  copyDeclarationFiles(SRC_DIR);
}

cpSync(join(SRC_DIR, 'theme.css'), join(DIST_DIR, 'theme.css'));
