// This function is used to capitalize the first letter of each word.
export const titleCase = (str) => {
  return str
    .trim()
    .toLowerCase()
    .split(" ")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};
// This function validates the transaction form data and returns an object containing any errors found, a boolean indicating if the form is valid, and the formatted description.
export const validateTransactionForm = (formData) => {
  // Initialize an empty object to store any validation errors
  const errors = {};
  // Trim the description and amount fields to remove any leading or trailing whitespace
  const descriptionTrimmed = formData.description.trim();
  // const amountTrimmed = formData.amount.trim();
  // Convert the amount to a number for validation
  const amount = Number(formData.amount);
  // Validate the description field to ensure it is not empty
  if (!descriptionTrimmed) {
    errors.description = "Description is required.";
  }
  // Validate the amount field to ensure it is a positive number
  if (!formData.amount) {
    errors.amount = "Amount is required.";
  } else if (amount === 0) {
    errors.amount = "Amount should be greater than zero.";
  } else if (amount < 0) {
    errors.amount = "Amount must be a positive number.";
  }

  // Validate the type field to ensure it is not empty
  if (!formData.type) {
    errors.type = "Type is required.";
  }
  // Validate the category field to ensure it is not empty
  if (!formData.category) {
    errors.category = "Category is required.";
  }

  // Check if the date is empty or in the future, and add appropriate error messages
  if (!formData.date) {
    errors.date = "Date is required.";
  } else {
    // Validate the date field to ensure it is not empty and not in the future
    const selectedDate = new Date(formData.date);
    // Get today's date and set the time to midnight for accurate comparison
    const today = new Date();
    // Set the time to midnight for accurate comparison
    // today.setHours(0, 0, 0, 0);
    today.setHours(23, 59, 59, 999);

    if (isNaN(selectedDate.getTime())) {
      errors.date = "Please enter a valid date e.g. YYYY-MM-DD.";
    } else if (selectedDate > today) {
      errors.date = "Date cannot be in the future.";
    }
  }

  // Return an object containing the errors, a boolean indicating if the form is valid, and the formatted description
  return {
    errors,
    isValid: Object.keys(errors).length === 0,
    formattedDescription: titleCase(descriptionTrimmed),
  };
};

export const validateLoginInput = (formInputs) => {
  // Initialize an empty object to store any validation errors
  const errors = {};
  // Trim the description and amount fields to remove any leading or trailing whitespace
  const userNameTrimmed = formInputs.userName.trim();
  const passwordTrimmed = formInputs.password.trim();

  // Validate the username field to ensure it is not empty
  if (!userNameTrimmed) {
    errors.userName = "Username is required.";
  }
  // Validate the password field to ensure it is not empty
  if (!passwordTrimmed) {
    errors.password = "Password is required.";
  }

  // Return an object containing the errors, a boolean indicating if the form is valid, and the formatted description
  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
};

export function validateEmail(email) {
  // Valid the pattern of the email input using Regex Pattern
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // const emailPattern = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,8}$/;
  return emailRegex.test(email);
}
export function validatePassword(password) {
  // Valid the pattern of the password input using Regex Pattern
  const passwordRegex = /^(?=.*[a-zA-Z])(?=.*\d)[a-zA-Z\d@$!%*#?&]{8,}$/;
  // return passwordRegex.test(password);
  return passwordRegex.test(password);
}
export function validateFullName(name) {
  // Valid the pattern of the password input using Regex Pattern
  const fullNameRegex = /^[a-zA-Z '.-]{2,}$/;
  // return passwordRegex.test(password);
  return fullNameRegex.test(name);
}
