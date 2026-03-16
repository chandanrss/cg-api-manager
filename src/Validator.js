import Ajv from "ajv";

const ajv = new Ajv();

export function validate(schema, data) {
  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (!valid) {
    throw new Error(
      "Validation Error: " + JSON.stringify(validate.errors)
    );
  }

  return true;
}