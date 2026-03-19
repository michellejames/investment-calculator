function UserInput({ userInput, onChange }) {
  return (
    <section id="user-input">
      <div className="input-group">
        <p>
          <label htmlFor="initial-investment">Initial Investment</label>
          <input
            onChange={
              (event) => onChange("initialInvestment", event.target.value) //this is a string, not a number
            }
            value={userInput.initialInvestment}
            type="number"
            required
            id="initial-investment"
          />
        </p>
        <p>
          <label htmlFor="annual-investment">Annual Investment</label>
          <input
            onChange={
              (event) => onChange("annualInvestment", event.target.value) //this is a string, not a number
            }
            value={userInput.annualInvestment}
            type="number"
            required
            id="annual-investment"
          />
        </p>
      </div>
      <div className="input-group">
        <p>
          <label htmlFor="expected-return">Expected Return</label>
          <input
            onChange={(event) => onChange("expectedReturn", event.target.value)} //this is a string, not a number
            value={userInput.expectedReturn}
            type="number"
            required
            id="expected-return"
          />
        </p>
        <p>
          <label htmlFor="duration">Duration</label>
          <input
            onChange={(event) => onChange("duration", event.target.value)} //this is a string, not a number
            value={userInput.duration}
            type="number"
            required
            id="duration"
          />
        </p>
      </div>
    </section>
  );
}

export default UserInput;
