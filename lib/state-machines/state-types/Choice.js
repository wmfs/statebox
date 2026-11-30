'use strict'
const BaseStateType = require('./Base-state')
const debugPackage = require('debug')('statebox')
const aslChoiceProcessor = require('@wmfs/asl-choice-processor')
const States = require('./errors')

class Choice extends BaseStateType {
  constructor (stateName, stateMachine, stateDefinition, options) {
    super(stateName, stateMachine, stateDefinition, options)
    this.stateType = 'Choice'
    this.states = stateMachine.states
    this.calculateNextState = compileChoices(stateName, stateMachine.name, stateDefinition)
    this.debug()
  }

  process (executionDescription, input) {
    const nextStateName = this.calculateNextState(input)
    const nextState = this.states[nextStateName]

    if (!nextState) {
      return this.noMatchingChoice(executionDescription)
    } // if (!nextState) {

    const nextResource = nextState.definition.Resource
    this.updateCurrentStateName(nextStateName, nextResource, executionDescription)
  } // process

  async updateCurrentStateName (nextStateName, nextResource, executionDescription) {
    const executionName = executionDescription.executionName

    await this.dao.updateCurrentStateName(
      nextStateName,
      nextResource,
      executionName
    )
    // TODO:Error needs handling as per spec
    this.stateMachine.processState(executionName)
  } // updateCurrentStateName

  noMatchingChoice (executionDescription) {
    const error = `No matching choice in ${executionDescription.executionName}.${executionDescription.currentStateName}`
    debugPackage(error)
    this.processTaskFailure(
      States.NoChoiceMatched.error(error),
      executionDescription.executionName
    )
  } // noMatchingChoice
} // class Choice

// asl-choice-processor validates the Choices when they're compiled, but its
// errors only say where in the Choices the problem is. Add the state machine
// and state names so the problem can be found.
function compileChoices (stateName, stateMachineName, stateDefinition) {
  let calculateNextState
  try {
    calculateNextState = aslChoiceProcessor(stateDefinition)
  } catch (e) {
    const detail = e.message.replace(/^Invalid Choice state: /, '')
    throw choiceError(stateName, stateMachineName, detail, e)
  }

  // statebox doesn't provide a Context Object yet, so a "$$" Path would never
  // match and the rule would quietly fall through to Default. Fail at load instead.
  const contextPath = findContextPath(stateDefinition.Choices, 'Choices')
  if (contextPath) {
    const [location, field, value] = contextPath
    throw choiceError(stateName, stateMachineName, `${location}: ${field} ${JSON.stringify(value)} uses a $$ Context Object Path, which statebox doesn't support yet`)
  }

  return calculateNextState
} // compileChoices

function choiceError (stateName, stateMachineName, detail, cause) {
  const err = new Error(`Invalid Choice state '${stateName}' in state machine '${stateMachineName}': ${detail}`, { cause })
  err.name = 'ChoiceDefinitionError'
  err.stateMachineName = stateMachineName
  err.stateName = stateName
  return err
} // choiceError

// Returns [location, field, value] for the first Variable or ...Path value
// starting with "$$", searching nested And / Or / Not rules too
function findContextPath (rules, location) {
  if (Array.isArray(rules)) {
    for (const [i, rule] of rules.entries()) {
      const found = findContextPath(rule, `${location}[${i}]`)
      if (found) return found
    }
    return null
  }
  if (!rules || typeof rules !== 'object') return null

  for (const [field, value] of Object.entries(rules)) {
    if ((field === 'Variable' || field.endsWith('Path')) && typeof value === 'string' && value.startsWith('$$')) {
      return [location, field, value]
    }
  }
  for (const op of ['And', 'Or', 'Not']) {
    const found = rules[op] && findContextPath(rules[op], `${location}.${op}`)
    if (found) return found
  }
  return null
} // findContextPath

module.exports = Choice
