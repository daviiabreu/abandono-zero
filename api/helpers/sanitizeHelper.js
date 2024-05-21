
module.exports = {
    sanitizeInput: function(input) {
        //Ajuda a prevenir Injections
        const sanitizedInput = input.replace(/<\/?[^>]+(>|$)/g, "");
        return sanitizedInput;
    }
}