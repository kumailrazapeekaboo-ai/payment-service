import { Controller, Get, Post } from '@nestjs/common';
import { StripeService } from './providers/stripe/stripe.service.js';

@Controller('payments')
export class PaymentsController {

    constructor(private stripeService: StripeService) {}
    @Get('test')
    testPayment() {
        return 'Test payment endpoint';
    }

    @Post('create-payment-intent')
    async createPaymentIntent() {
        const amount = 1000; // Amount in cents (e.g., $10.00)
        return await this.stripeService.createPaymentIntent(amount);
    }
}
