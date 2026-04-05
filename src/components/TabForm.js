import { useState } from "react";
import Interests from "./Interests";
import Profile from "./Profile";
import Settings from "./settings";

const TabForm = () => {
  const [currentTab, setCurrentTab] = useState(0);
  const [errors, setErrors] = useState({});

  const [formValue, setFormValue] = useState({
    name: "praveen",
    age: 25,
    email: "praveen@gmail.com",
    interests: ["games", "coding"],
    darkTheme: "dark",
  });

  const data = [
    {
      name: "Profile",
      component: Profile,
      validate: () => {
        const errors = {};
        const { name, age, email } = formValue;
        if (!name || name.length < 3 || name.length > 10) {
          errors.name = "Name is Invalid";
        }
        if (!age || age < 18 || name.length > 40) {
          errors.age = "Age is Invalid";
        }
        if (!email) {
          errors.email = "Email is Invalid";
        }
        setErrors(errors);
        return errors.name || errors.age || errors.email ? false : true;
      },
    },
    {
      name: "Integerst",
      component: Interests,
      validate: () => {
        const errors = {};
        if (!formValue.interests.length) {
          errors.interests = "Select Atleast One Interests";
        }
        setErrors(errors);
        return errors.interests ? false : true;
      },
    },
    {
      name: "Settings",
      component: Settings,
      validate: () => {
        if (formValue.darkTheme) {
          return true;
        }
        return false;
      },
    },
  ];

  const TabData = data[currentTab]["component"];
  const validate = data[currentTab]["validate"];

  const submitForm = () => {
    console.log("form value", formValue);
  };

  const prevTab = () => {
    console.log(validate());
    validate() && setCurrentTab((prev) => prev - 1);
  };

  const nextTab = () => {
    console.log(validate());
    validate() && setCurrentTab((prev) => prev + 1);
  };

  return (
    <>
      <div className="tabs">
        {data.map((tab, index) => {
          const { name } = tab;
          return (
            <div
              key={index}
              onClick={() => validate() && setCurrentTab(index)}
              className="tab"
            >
              {name}
            </div>
          );
        })}
      </div>
      <div className="tab-container">
        <TabData
          errors={errors}
          formValue={formValue}
          setFormValue={setFormValue}
        />
      </div>
      {currentTab != 0 && (
        <button style={{ margin: "1px" }} onClick={prevTab}>
          Prev
        </button>
      )}
      {data.length - 1 !== currentTab && (
        <button style={{ margin: "1px" }} onClick={nextTab}>
          Next
        </button>
      )}
      {data[currentTab]["name"] == "Settings" && (
        <button style={{ margin: "1px" }} onClick={submitForm}>
          Submit
        </button>
      )}
    </>
  );
};

export default TabForm;
