import type { Dependency } from "./Dependency.js"
import type { FieldValidationRule } from "./FieldValidationRule.js"

export interface Field<T> {
  id: string | number
  name: string
  type: string
  code: string
  label: string
  dependsOn?: Dependency[]
  required: boolean
  value: T | null | undefined
  validationRules?: FieldValidationRule[]
}