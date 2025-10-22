import { DynamicForm } from "./dynamic-form.js";

function createForm(
  id: string = "",
  name: string = "",
  description: string = ""
): Element | null {
  const htmlString = `<dynamic-form id="${id}" name="${name}" description="${description}">`;

  const template = document.createElement("template");
  template.innerHTML = htmlString.trim();
  return template.content.firstElementChild;
}

describe("DynamicForm", () => {
  afterEach(() => {
    // Clean up the DOM after each test
    document.body.innerHTML = "";
  });

  it("should have a shadow DOM", () => {
    const f = createForm();
    document.body.appendChild(f);
    expect(f?.shadowRoot).not.toBeNull();
  });

  it("should initialize with default values", () => {
    const form = new DynamicForm();

    expect(form.name).toBe("");
    expect(form.description).toBe("");
    expect(form.rows).toEqual([]);
    expect(form.validationRules).toEqual([]);
    expect(form.values).toBeNull();
  });

  it("attribute changes must reflect on properties changes", () => {
    const element = createForm("form-id", "form-name", "Questionário dinâmico");
    if (element) document.body.appendChild(element);

    const form: DynamicForm = document.getElementById("form-id") as DynamicForm;
    expect(form).to.not.toBeNull();
    expect(form?.name).toBe("form-name");
    expect(form?.description).toBe("Questionário dinâmico");
  });

  it("should render content in connectedCallback", () => {
    const element = createForm("Form id", "Form name", "Form description");
    if (element) document.body.appendChild(element);
    const form: DynamicForm = document.getElementById("Form id") as DynamicForm;

    // connectedCallback is called when the element is appended to the DOM
    // We need to ensure it's called after properties are set for this test
    // In a real browser, this happens automatically. For testing, we can re-trigger or check after initial append.
    // For simplicity, we'll check the state after initial append and property assignment.
    expect(form.shadowRoot?.textContent).toContain(
      `id: Form id, name: Form name, description: Form description`
    );
  });
});
