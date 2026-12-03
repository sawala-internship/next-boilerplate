import assert from 'node:assert/strict'
import {
  existsSync,
  mkdtempSync,
  readFileSync,
  readdirSync,
  rmSync,
} from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'
import { spawnSync } from 'node:child_process'

const destination = mkdtempSync(join(tmpdir(), 'sawala-plop-'))
const plopfile = resolve('plopfile.mjs')

function run(...args) {
  return spawnSync(
    'pnpm',
    ['exec', 'plop', '--plopfile', plopfile, '--dest', destination, ...args],
    { encoding: 'utf8', timeout: 15_000 },
  )
}

try {
  for (const args of [
    ['component', 'sample-panel', 'server'],
    ['component', 'sample-control', 'client'],
    ['resource', 'sample-category', '/sample-categories'],
    ['feature', 'sample-product', '/sample-products'],
  ]) {
    const result = run(...args)
    assert.equal(
      result.status,
      0,
      `${args.join(' ')}\n${result.stdout}\n${result.stderr}`,
    )
  }
  const server = readFileSync(
    join(destination, 'src/components/shared/sample-panel/sample-panel.tsx'),
    'utf8',
  )
  const client = readFileSync(
    join(
      destination,
      'src/components/shared/sample-control/sample-control.tsx',
    ),
    'utf8',
  )
  assert.ok(!server.includes("'use client'"))
  assert.ok(client.includes("'use client'"))
  assert.ok(
    existsSync(
      join(
        destination,
        'src/features/sample-product/components/sample-product-list.tsx',
      ),
    ),
  )

  const repeated = run('feature', 'sample-product', '/changed')
  assert.notEqual(
    repeated.status,
    0,
    'Duplicate generation must fail without overwriting files',
  )
  assert.ok(
    readFileSync(
      join(
        destination,
        'src/features/sample-product/services/sample-product.service.ts',
      ),
      'utf8',
    ).includes('/sample-products'),
  )
  for (const args of [
    ['feature', '../escape', '/safe'],
    ['resource', 'unsafe-endpoint', '//evil.example'],
  ]) {
    const result = run(...args)
    assert.notEqual(result.status, 0, 'Invalid input must fail')
  }
  assert.ok(!existsSync(join(destination, 'src/features/unsafe-endpoint')))

  // Compile every generated TS/TSX file against this repository's real dependencies.
  const files = []
  function walk(directory) {
    for (const entry of readdirSync(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name)
      if (entry.isDirectory()) walk(path)
      else if (/\.tsx?$/.test(entry.name)) files.push(path)
    }
  }
  walk(destination)
  const ts = (await import('typescript')).default
  const configFile = ts.readConfigFile(
    resolve('tsconfig.json'),
    ts.sys.readFile,
  )
  const parsed = ts.parseJsonConfigFileContent(
    configFile.config,
    ts.sys,
    process.cwd(),
  )
  const host = ts.createCompilerHost(parsed.options)
  const originalResolve = ts.resolveModuleName
  host.resolveModuleNames = (names, containingFile) =>
    names.map(
      (name) =>
        originalResolve(
          name,
          containingFile.startsWith(destination) && !name.startsWith('.')
            ? resolve('src/__generator_check__.tsx')
            : containingFile,
          parsed.options,
          host,
        ).resolvedModule,
    )
  const program = ts.createProgram(
    [...parsed.fileNames, ...files],
    { ...parsed.options, incremental: false },
    host,
  )
  const errors = ts.getPreEmitDiagnostics(program)
  assert.equal(
    errors.length,
    0,
    ts.formatDiagnosticsWithColorAndContext(errors, {
      getCurrentDirectory: () => process.cwd(),
      getCanonicalFileName: (file) => file,
      getNewLine: () => '\n',
    }),
  )
  console.log(
    'All generators pass: output, boundaries, duplicate protection, invalid input, and TypeScript compilation.',
  )
} finally {
  rmSync(destination, { recursive: true, force: true })
}
