import type { CardType } from "../../types/payment";
import { CreditCard } from "lucide-react";
export default function CardBrandLogo({brand,className="h-7 w-12"}:{brand:CardType;className?:string}) {
 if(brand==="unknown") return <CreditCard className={className} aria-label="Card"/>;
 if(brand==="mastercard") return <svg viewBox="0 0 64 40" className={className} role="img" aria-label="Mastercard"><circle cx="25" cy="20" r="15" fill="#EB001B"/><circle cx="39" cy="20" r="15" fill="#F79E1B"/><path d="M32 8.5a15 15 0 0 1 0 23 15 15 0 0 1 0-23" fill="#FF5F00"/></svg>;
 const labels:Record<string,string>={visa:"VISA",amex:"AMEX",rupay:"RuPay",discover:"DISCOVER",diners:"DINERS",jcb:"JCB",unionpay:"UnionPay"};
 const colors:Record<string,string>={visa:"#fff",amex:"#fff",rupay:"#fff",discover:"#fff",diners:"#fff",jcb:"#fff",unionpay:"#fff"};
 return <svg viewBox="0 0 90 40" className={className} role="img" aria-label={labels[brand]}><text x="45" y="27" textAnchor="middle" fontSize={brand==="unionpay"?15:brand==="discover"?14:19} fontWeight="800" fontStyle={brand==="visa"?"italic":"normal"} fill={colors[brand]}>{labels[brand]}</text>{brand==="rupay"&&<path d="M10 7h70" stroke="#F59E0B" strokeWidth="3"/>}</svg>;
}
