function ConversionResult({result}){
  if(!result){
    return (
      <div className="result-placeholder">
        Your conversion result will appear here.
      </div>
    );
  }

  return (
    <div className="conversion-result">
      <p>Conversion Amount</p>
<h2>{result.convertedAmount}</h2> 
  <p>Exchange Rate: 1 {result.from} =  {result.exchangeRate} {result.to}</p>   
    </div>
  );
}

export default ConversionResult;