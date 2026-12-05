function CurrencySelector({label,currency,onChange}) {

  const currencies = [
    { code: "KES", name: "Kenyan Shilling" },
    { code: "USD", name: "United States Dollar" },
    { code: "EUR", name: "Euro" },
    { code: "GBP", name: "British Pound" },
    { code: "JPY", name: "Japanese Yen" },
    {code: "CAD", name: "Canadian Dollar"},
    {code: "AUD", name: "Australian Dollar"},
    {code: "CHF", name: "Swiss Franc"},
    {code: "INR", name: "Indian Rupee"},
    {code: "ZAR", name: "South African Rand"}
  ];

  return (
    <div className="currency-field">
      <label>{label}</label>
      <select value={currency} onChange={onChange}>
        {currencies.map((item) => (
          <option key={item.code} value={item.code}>
            {item.code} - {item.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default CurrencySelector;