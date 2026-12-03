import { existsSync } from 'node:fs'
import { resolve } from 'node:path'

const validName = (value) =>
  /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/.test(value) ||
  'Use a kebab-case name starting with a letter, e.g. product-category.'
const validEndpoint = (value) =>
  /^\/[a-z0-9]+(?:[-/][a-z0-9]+)*$/.test(value) ||
  'Use a relative endpoint such as /product-categories, without a query or traversal.'

export default function configurePlop(plop) {
  const namePrompt = {
    type: 'input',
    name: 'name',
    message: 'Name (kebab-case):',
    validate: validName,
  }
  const endpointPrompt = {
    type: 'input',
    name: 'endpoint',
    message: 'Collection endpoint (e.g. /product-categories):',
    validate: validEndpoint,
  }

  function guard(data, folder) {
    if (validName(data.name) !== true) throw new Error(validName(data.name))
    if (data.endpoint !== undefined && validEndpoint(data.endpoint) !== true)
      throw new Error(validEndpoint(data.endpoint))
    if (existsSync(resolve(plop.getDestBasePath(), folder, data.name))) {
      throw new Error(
        `The target ${folder}/${data.name} already exists. Choose another name; existing modules are never overwritten.`,
      )
    }
  }

  const resourceActions = (data) => {
    guard(data, 'src/features')
    return [
      {
        type: 'add',
        path: 'src/features/{{name}}/schemas/{{name}}.schema.ts',
        templateFile: 'plop-templates/resource/schema.ts.hbs',
      },
      {
        type: 'add',
        path: 'src/features/{{name}}/services/{{name}}.service.ts',
        templateFile: 'plop-templates/resource/service.ts.hbs',
      },
      {
        type: 'add',
        path: 'src/features/{{name}}/hooks/use-{{name}}.ts',
        templateFile: 'plop-templates/resource/hook.ts.hbs',
      },
    ]
  }

  plop.setGenerator('component', {
    description: 'A shared component; Server Component by default',
    prompts: [
      namePrompt,
      {
        type: 'list',
        name: 'componentType',
        message: 'Component boundary:',
        choices: ['server', 'client'],
        default: 'server',
      },
    ],
    actions(data) {
      guard(data, 'src/components/shared')
      if (!['server', 'client'].includes(data.componentType))
        throw new Error('Component type must be server or client.')
      data.isClient = data.componentType === 'client'
      return [
        {
          type: 'add',
          path: 'src/components/shared/{{name}}/{{name}}.tsx',
          templateFile: 'plop-templates/component.tsx.hbs',
        },
      ]
    },
  })

  plop.setGenerator('resource', {
    description:
      'An API resource: schema, service, SWR hook, and public exports',
    prompts: [namePrompt, endpointPrompt],
    actions(data) {
      return [
        ...resourceActions(data),
        {
          type: 'add',
          path: 'src/features/{{name}}/index.ts',
          templateFile: 'plop-templates/resource/index.ts.hbs',
        },
      ]
    },
  })

  plop.setGenerator('feature', {
    description:
      'A complete read-only feature scaffold with loading, empty, and error states',
    prompts: [namePrompt, endpointPrompt],
    actions(data) {
      return [
        ...resourceActions(data),
        {
          type: 'add',
          path: 'src/features/{{name}}/components/{{name}}-list.tsx',
          templateFile: 'plop-templates/feature/list.tsx.hbs',
        },
        {
          type: 'add',
          path: 'src/features/{{name}}/index.ts',
          templateFile: 'plop-templates/feature/index.ts.hbs',
        },
      ]
    },
  })
}
