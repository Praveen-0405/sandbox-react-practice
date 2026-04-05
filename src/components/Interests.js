const Interests = ({ formValue, setFormValue, errors, validate }) => {
  const { interests } = formValue;

  const handleChange = (e, field) => {
    setFormValue((prevState) => ({
      ...prevState,
      interests: e.target.checked
        ? [...prevState.interests, field]
        : prevState.interests.filter((item) => item != field),
    }));
    validate();
  };

  return (
    <div>
      <div>
        <label>
          <input
            checked={interests.includes("coding")}
            type="checkbox"
            name="coding"
            onChange={(e) => handleChange(e, "coding")}
          />
          Coding
        </label>
        <label>
          <input
            checked={interests.includes("games")}
            type="checkbox"
            name="games"
            onChange={(e) => handleChange(e, "games")}
          />
          Games
        </label>
        <label>
          <input
            checked={interests.includes("reading")}
            type="checkbox"
            name="reading"
            onChange={(e) => handleChange(e, "reading")}
          />
          Reading
        </label>
      </div>
      {errors.interests && (
        <span className="error-msg">{errors.interests}</span>
      )}
    </div>
  );
};

export default Interests;
