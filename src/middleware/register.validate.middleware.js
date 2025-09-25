import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
  try {
    req.body = schema.parse(req.body);
    next();
  } catch (err) {
    if (err instanceof ZodError) {
      return res.status(400).json({
        msg: "Validation error",
        errors: err.errors.map((e) => e.message),
      });
    }
    // kalau error lain
    console.error("Unexpected error in validation:", err);
    return res.status(500).json({ msg: "Internal Server Error" });
  }
};
