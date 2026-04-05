const Settings = ({ formValue, setFormValue }) => {
  const { darkTheme } = formValue;

  const handleClick = (event) => {
    setFormValue((prevState) => ({
      ...prevState,
      darkTheme: event.target.name,
    }));
  };

  return (
    <div>
      <div>
        <label>
          <input
            name="dark"
            checked={darkTheme == "dark"}
            onChange={(e) => handleClick(e)}
            type="radio"
          />
          Dark
        </label>
      </div>
      <div>
        <label>
          <input
            name="light"
            checked={darkTheme == "light"}
            onChange={(e) => handleClick(e)}
            type="radio"
          />
          Light
        </label>
      </div>
    </div>
  );
};

export default Settings;
