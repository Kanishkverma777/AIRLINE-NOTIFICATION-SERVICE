const { EmailService } = require('../services') ;
const { StatusCodes } = require('http-status-codes');
const { successResponse , errorResponse } = require ('../utils/common');

async function create(req, res) {
    try {
        const ticket = await EmailService.createTicket({
            subject: req.body.subject,
            content: req.body.content,
            recepientEmail: req.body.recepientEmail
        });

        successResponse.data = ticket;
        return res
                .status(StatusCodes.CREATED)
                .json( successResponse );

      
    } catch (error) {

        errorResponse.error = error;
        return res
                .status(error.statusCode)
                .json( errorResponse );
        
    }
}

module.exports = { 
    create
 }