export function quote(amount,months){
  const rate = .12 / 12
  const payment = amount * rate / (1 - (1 + rate) ** -months)
  return {payment,total:payment*months,interest:payment*months-amount}
}
