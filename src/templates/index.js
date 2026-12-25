const bookingConfirmationTemplate = require('./bookingConfirmation.template');

const templates = {
    BOOKING_CONFIRMATION: bookingConfirmationTemplate,
};

function renderTemplate(type, data) {
    if (!type || !Object.prototype.hasOwnProperty.call(templates, type)) {
        return null;
    }
    return templates[type](data);
}

module.exports = {
    templates,
    renderTemplate,
};
