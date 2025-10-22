import type { Field } from "./Field.js"
import type { FormValidationRule } from "./FormValidationRule.js"

export type FormRow = Field<unknown>[]

export interface DynamicForm {
  id: string | number
  name: string
  description: string
  rows: FormRow[]
  validationRules: FormValidationRule[]
  values: Record<string, unknown> | null
}