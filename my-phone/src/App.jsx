import { useState } from "react";
import Phone from "./components/Phone.jsx";
import PhoneField from "./components/PhoneField.jsx";
import PaginateCardList from "./components/PaginatedCardList.jsx";

function App() {
  const handlePhone = (info) => {
    console.log("📱 Phone Info:", info);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto" }}>
      <h4>Phone Input Example</h4>
      {/* <PhoneField initialCountry="US" onChange={handlePhone} /> */}
      <PaginateCardList />
    </div>
  );
}

export default App;
