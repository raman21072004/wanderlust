const Joi=require('joi');
module.exports.listingSchema=Joi.object({
    listings:Joi.object({
        title:Joi.string().required(),
        description:Joi.string().required(),
         location:Joi.string().required(),
         county:Joi.string().required(),
        price:Joi.number().required().min(0), 
        image:Joi.string().required()
    }).required()
});