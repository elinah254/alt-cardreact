function CardForm() {
  return (
    <form className="form">
      <label className="form-group">
        CARDHOLDER NAME
        <input type="text" placeholder="e.g. Jane Appleseed" />
      </label>

      <label className="form-group">
        CARD NUMBER
        <input type="text" placeholder="e.g. 1234 5678 9123 0000" />
      </label>

      <div className="form-row">
        <div className="form-group">
          EXP. DATE (MM/YY)
          <div className="form-subrow">
            <input type="text" placeholder="MM" maxLength={2} />
            <input type="text" placeholder="YY" maxLength={2} />
          </div>
        </div>

        <div className="form-group">
          CVC
          <input type="text" placeholder="e.g. 123" maxLength={3} />
        </div>
      </div>

      <button type="submit">Confirm</button>
    </form>
  );
}

export default CardForm;
