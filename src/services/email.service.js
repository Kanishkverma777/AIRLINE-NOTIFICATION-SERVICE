const { TicketRepository } = require('../repositories') ;
const MAILER = require('../config/email.config');
const AppError = require('../utils/errors/app.error');
const { StatusCodes } = require('http-status-codes');
const ticketRepo = new TicketRepository() ;


// send email function
async function sendEmail(mailFrom, mailTo, subject, text) {

    try{
        const response = await MAILER.sendMail({
            from: mailFrom,
            to: mailTo,
            subject: subject,
            text: text
        });

        return response ;


    }catch(error){
        console.error("Error in sending email", error);
        throw new AppError("Not able to send the email", StatusCodes.INTERNAL_SERVER_ERROR );
    }
}

// create ticket function
async function createTicket(data) {
    try {
        const ticket = await ticketRepo.create(data);
        return ticket;

    } catch (error) {
        console.error("Error in creating ticket", error);
        throw new AppError("Not able to create the ticket", StatusCodes.INTERNAL_SERVER_ERROR );
    }
}

// getting pending emails function
async function getPendingEmails() {
    try {
        const response = await ticketRepo.getPendingTickets();
        return response;

    } catch (error) {
        console.error("Error in getting pending emails", error);
        throw new AppError("Not able to get the pending emails", StatusCodes.INTERNAL_SERVER_ERROR );
    }
}


module.exports = {
    sendEmail,
    createTicket,
    getPendingEmails
}