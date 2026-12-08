export class AppError extends Error {constructor(public status:number, public code:string,message:string){super(message)}}
export function assert(condition:unknown,status:number,code:string,message:string): asserts condition {if(!condition)throw new AppError(status,code,message)}
export const paise=(value:unknown)=>{const n=Number(value);assert(Number.isFinite(n)&&n>=0,422,'INVALID_AMOUNT','Invalid monetary amount');return Math.round(n*100)};
export const rupees=(n:number)=>(n/100).toFixed(2);
export function totals(lines:{price:number;quantity:number;taxRate:number}[],coupon?:{type:string;value:number;cap?:number},shipping=0){
 const subtotal=lines.reduce((s,l)=>s+l.price*l.quantity,0);let discount=coupon?(coupon.type==='PERCENT'?Math.round(subtotal*coupon.value/100):Math.round(coupon.value*100)):0;
 discount=Math.max(0,Math.min(subtotal,discount,coupon?.cap==null?Infinity:Math.round(coupon.cap*100)));let remaining=discount, remainingBase=subtotal;
 const items=lines.map(l=>{const base=l.price*l.quantity;const off=remainingBase?Math.min(base,remaining,Math.round(remaining*base/remainingBase)):0;remaining-=off;remainingBase-=base;const tax=Math.round((base-off)*l.taxRate/100);return {base,discount:off,tax,total:base-off+tax}});
 const tax=items.reduce((s,l)=>s+l.tax,0);return {subtotal,discount,tax,shipping,total:subtotal-discount+tax+shipping,items};
}
export const nextStatuses:Record<string,string[]>={PENDING_PAYMENT:['CANCELLED'],CONFIRMED:['PROCESSING','CANCELLED'],PROCESSING:['PACKED','CANCELLED'],PACKED:['SHIPPED','CANCELLED'],SHIPPED:['OUT_FOR_DELIVERY','DELIVERED'],OUT_FOR_DELIVERY:['DELIVERED'],DELIVERED:[],CANCELLED:[],PAYMENT_REVIEW:[]};
export function canTransition(from:string,to:string){return (nextStatuses[from]??[]).includes(to)}
