const Profile = ({ formValue, setFormValue, errors, validate }) => {
  const { name, age, email } = formValue;

  const handleChange = (event, field) => {
    setFormValue((prevState) => ({
      ...prevState,
      [field]: event.target.value,
    }));
    validate();
  };

  return (
    <div>
      <div>
        <label>Name : </label>
        <input
          type="text"
          value={name}
          onChange={(e) => handleChange(e, "name")}
        />
        {errors.name && <span className="error-msg">{errors.name}</span>}
      </div>
      <div>
        <label>Age : </label>
        <input
          type="number"
          value={age}
          onChange={(e) => handleChange(e, "age")}
        />
        {errors.age && <span className="error-msg">{errors.age}</span>}
      </div>
      <div>
        <label>Email : </label>
        <input
          type="email"
          value={email}
          onChange={(e) => handleChange(e, "email")}
        />
        {errors.email && <span className="error-msg">{errors.email}</span>}
      </div>
    </div>
  );
};

export default Profile;
