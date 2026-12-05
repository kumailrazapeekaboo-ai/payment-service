import { Controller, Get } from '@nestjs/common';

@Controller('payments')
export class PaymentsController {
    @Get('test')
    testPayment() {
        return 'Test payment endpoint';
    }
}
