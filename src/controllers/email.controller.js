const { EmailService } = require('../services') ;
const { StatusCodes } = require('http-status-codes');
const { successResponse , errorResponse } = require ('../utils/common');

async function create(req, res) {
    try {
        const ticket = await EmailService.createTicket({
            subject: req.body.subject,
            content: req.body.content,
            recipientEmail: req.body.recipientEmail
        });

        return res
                .status(StatusCodes.CREATED)
                .json({ ...successResponse, data: ticket });

      
    } catch (error) {

        return res
                .status(error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR)
                .json({ ...errorResponse, error });
        
    }
}

module.exports = { 
    create
 }