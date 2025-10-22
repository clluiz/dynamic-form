import type {
  DynamicForm as DynamicFormType,
  FormRow,
} from "../../types/Form.js";
import type { FormValidationRule } from "../../types/FormValidationRule.js";

class DynamicForm extends HTMLElement implements DynamicFormType {
  static get observedAttributes() {
    return ["id", "name", "description"];
  }

  private _id: string = "";
  private _name: string = "";
  private _description: string = "";
  private _rows: FormRow[] = [];
  private _validationRules: FormValidationRule[] = [];
  private _values: Record<string, unknown> | null = null;
  private container: HTMLElement;

  constructor() {
    super();

    const shadow = this.attachShadow({ mode: "open" });
    this.container = document.createElement("div");
    shadow.appendChild(this.container);
  }

  set id(value: string) {
    this._id = value;
  }

  get id(): string {
    return this._id;
  }

  set name(value: string) {
    this._name = value;
  }

  get name(): string {
    return this._name;
  }

  set description(value: string) {
    this._description = value;
  }

  get description(): string {
    return this._description;
  }

  set rows(value: FormRow[]) {
    this._rows = value;
  }

  get rows(): FormRow[] {
    return this._rows;
  }

  set validationRules(value: FormValidationRule[]) {
    this._validationRules = value;
  }

  get validationRules(): FormValidationRule[] {
    return this._validationRules;
  }

  get values(): Record<string, unknown> | null {
    return this._values;
  }

  set values(value: Record<string, unknown> | null) {
    this._values = value;
  }

  connectedCallback() {
    this.container.innerHTML = `id: ${this.id}, name: ${this._name}, description: ${this._description}`;
  }

  attributeChangedCallback(name: string, oldValue: unknown, newValue: unknown) {
    switch (name) {
      case "id":
        this.id = newValue as string;
        break;
      case "name":
        this.name = newValue as string;
        break;
      case "description":
        this.description = newValue as string;
        break;
    }
  }
}

customElements.define("dynamic-form", DynamicForm);

export { DynamicForm };

// example usage
// <dynamic-form id="form-id" name="form-name" description="Questionario dinamico" rows="" rules="" >
