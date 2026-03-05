import Joi from "joi";

export const getAllProductValidationSchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  sort: Joi.string().valid("ASC", "DESC").default("DESC"),
  sortBy: Joi.string()
    .default("created_on")
    .valid("price", "name", "created_on"),

  search: Joi.string().allow("").optional(),

  filterType: Joi.string()
    .valid("price", "quantity_in_stock", "expiry")
    .optional(),

  min: Joi.string().when("filterType", {
    is: Joi.exist(),
    then: Joi.required(),
    otherwise: Joi.forbidden()
  }),

  max: Joi.string().when("filterType", {
    is: Joi.exist(),
    then: Joi.string()
      .required(),
    otherwise: Joi.forbidden()
  })
});

export const changeActiveStatusValidationSchema = Joi.object({
  id: Joi.number().min(1).required(),
  status: Joi.boolean().required(),
  socketId:Joi.string()
}).required();


export const uploadProductAssetValidation = Joi.object({
  id:Joi.number().required().messages({
      "number.base": "Product id must be a number",
      "any.required": "Product id is required",
    }),
})
