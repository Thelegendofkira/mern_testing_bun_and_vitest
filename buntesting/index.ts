type creditcard={
    id:number;
    cardnumber:string;
    amount:number;
    status:'success' | 'failed';
}
type paypal={
    id:number;
    email:string;
    amount:number;
    status:'success' | 'failed';

}
type payment=creditcard | paypal;

function formatPayment(payment:payment):string{
    if("email" in payment){
        return `Payment ${payment.id} is ${payment.status} for ${payment.amount} via paypal`;
    }
    return `Payment ${payment.id} is ${payment.status} for ${payment.amount} via creditcard`;
}

const payment:payment={
    id:1,
    cardnumber:'1234567890',
    amount:100,
    status:'success',
}

console.log(formatPayment(payment));