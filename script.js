// GST Calculator
function calculateGST() {
  let amount = parseFloat(document.getElementById('gstAmount').value);
  let rate = parseFloat(document.getElementById('gstRate').value);
  if(isNaN(amount) || isNaN(rate)){
    document.getElementById('gstResult').innerText="Enter valid numbers";
    return;
  }
  let gst = (amount*rate)/100;
  document.getElementById('gstResult').innerText=`GST: ₹${gst.toFixed(2)}, Total: ₹${(amount+gst).toFixed(2)}`;
}

// EMI Calculator
function calculateEMI() {
  let P=parseFloat(document.getElementById('loanAmount').value);
  let R=parseFloat(document.getElementById('interestRate').value)/(12*100);
  let N=parseFloat(document.getElementById('loanTerm').value)*12;
  if(isNaN(P) || isNaN(R) || isNaN(N) || N==0){
    document.getElementById('emiResult').innerText="Enter valid numbers";
    return;
  }
  let emi = P*R*Math.pow(1+R,N)/(Math.pow(1+R,N)-1);
  document.getElementById('emiResult').innerText=`EMI: ₹${emi.toFixed(2)}`;
}

// Calendar
document.getElementById('calendarInput').addEventListener('change', function(){
  document.getElementById('calendarResult').innerText=`Selected Date: ${this.value}`;
});

// Multi-Currency Converter
let currencyFrom=document.getElementById('currencyFrom');
let currencyTo=document.getElementById('currencyTo');
let currencies=["USD","EUR","INR","GBP","JPY","AUD","CAD","CHF","CNY","SGD"];
currencies.forEach(c=>{
  currencyFrom.innerHTML+=`<option value="${c}">${c}</option>`;
  currencyTo.innerHTML+=`<option value="${c}">${c}</option>`;
});

function convertCurrency(){
  let amount=parseFloat(document.getElementById('amount').value);
  let from=currencyFrom.value;
  let to=currencyTo.value;
  if(isNaN(amount)){ document.getElementById('currencyResult').innerText="Enter valid number"; return;}
  let rates={"USD":1,"EUR":0.92,"INR":83,"GBP":0.82,"JPY":145,"AUD":1.5,"CAD":1.35,"CHF":0.91,"CNY":6.9,"SGD":1.35};
  let converted=(amount/rates[from])*rates[to];
  document.getElementById('currencyResult').innerText=`Converted: ${converted.toFixed(2)} ${to}`;
}
