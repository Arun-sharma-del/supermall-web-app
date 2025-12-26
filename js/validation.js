// js/validation.js
// Form validation functions

class Validator {
  // Email validation
  static isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  }

  // Password validation
  static isValidPassword(password) {
    return password.length >= 6;
  }

  // Strong password validation
  static isStrongPassword(password) {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /\d/.test(password);
    const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const isLongEnough = password.length >= 8;

    return hasUpperCase && hasLowerCase && hasNumbers && hasSpecialChar && isLongEnough;
  }

  // Phone number validation
  static isValidPhone(phone) {
    const re = /^[\d\s\-\+\(\)]+$/;
    return re.test(phone) && phone.replace(/\D/g, '').length >= 10;
  }

  // URL validation
  static isValidURL(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  }

  // ZIP/Postal code validation
  static isValidZipCode(zip) {
    const re = /^\d{5}(-\d{4})?$/;
    return re.test(zip);
  }

  // Required field validation
  static isRequired(value) {
    return value !== null && value !== undefined && String(value).trim() !== '';
  }

  // Number validation
  static isValidNumber(value) {
    return !isNaN(parseFloat(value)) && isFinite(value);
  }

  // Positive number validation
  static isPositiveNumber(value) {
    return this.isValidNumber(value) && parseFloat(value) > 0;
  }

  // Integer validation
  static isInteger(value) {
    return Number.isInteger(Number(value));
  }

  // Min length validation
  static hasMinLength(value, minLength) {
    return String(value).length >= minLength;
  }

  // Max length validation
  static hasMaxLength(value, maxLength) {
    return String(value).length <= maxLength;
  }

  // Range validation
  static isInRange(value, min, max) {
    const num = parseFloat(value);
    return num >= min && num <= max;
  }

  // Date validation
  static isValidDate(dateString) {
    const date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
  }

  // Future date validation
  static isFutureDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    return date > now;
  }

  // Past date validation
  static isPastDate(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    return date < now;
  }

  // Credit card validation (Luhn algorithm)
  static isValidCreditCard(cardNumber) {
    const digits = cardNumber.replace(/\D/g, '');
    let sum = 0;
    let isEven = false;

    for (let i = digits.length - 1; i >= 0; i--) {
      let digit = parseInt(digits[i]);

      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  }

  // Validate form field
  static validateField(value, rules) {
    const errors = [];

    if (rules.required && !this.isRequired(value)) {
      errors.push('This field is required');
      return errors;
    }

    if (rules.email && value && !this.isValidEmail(value)) {
      errors.push('Invalid email format');
    }

    if (rules.password && value && !this.isValidPassword(value)) {
      errors.push('Password must be at least 6 characters');
    }

    if (rules.strongPassword && value && !this.isStrongPassword(value)) {
      errors.push('Password must contain uppercase, lowercase, number, and special character');
    }

    if (rules.phone && value && !this.isValidPhone(value)) {
      errors.push('Invalid phone number');
    }

    if (rules.url && value && !this.isValidURL(value)) {
      errors.push('Invalid URL format');
    }

    if (rules.minLength && value && !this.hasMinLength(value, rules.minLength)) {
      errors.push(`Minimum length is ${rules.minLength} characters`);
    }

    if (rules.maxLength && value && !this.hasMaxLength(value, rules.maxLength)) {
      errors.push(`Maximum length is ${rules.maxLength} characters`);
    }

    if (rules.number && value && !this.isValidNumber(value)) {
      errors.push('Must be a valid number');
    }

    if (rules.positive && value && !this.isPositiveNumber(value)) {
      errors.push('Must be a positive number');
    }

    if (rules.integer && value && !this.isInteger(value)) {
      errors.push('Must be an integer');
    }

    if (rules.min !== undefined && value && parseFloat(value) < rules.min) {
      errors.push(`Minimum value is ${rules.min}`);
    }

    if (rules.max !== undefined && value && parseFloat(value) > rules.max) {
      errors.push(`Maximum value is ${rules.max}`);
    }

    if (rules.date && value && !this.isValidDate(value)) {
      errors.push('Invalid date format');
    }

    if (rules.futureDate && value && !this.isFutureDate(value)) {
      errors.push('Date must be in the future');
    }

    if (rules.pastDate && value && !this.isPastDate(value)) {
      errors.push('Date must be in the past');
    }

    if (rules.match && value !== rules.match) {
      errors.push('Values do not match');
    }

    if (rules.custom && typeof rules.custom === 'function') {
      const customError = rules.custom(value);
      if (customError) {
        errors.push(customError);
      }
    }

    return errors;
  }

  // Validate entire form
  static validateForm(formId, validationRules) {
    const form = document.getElementById(formId);
    if (!form) return { isValid: false, errors: { form: ['Form not found'] } };

    const errors = {};
    let isValid = true;

    Object.keys(validationRules).forEach(fieldName => {
      const field = form.querySelector(`[name="${fieldName}"]`);
      if (!field) return;

      const fieldErrors = this.validateField(field.value, validationRules[fieldName]);
      
      if (fieldErrors.length > 0) {
        errors[fieldName] = fieldErrors;
        isValid = false;
        
        // Add error class to field
        field.classList.add('error');
        
        // Display error message
        this.showFieldError(field, fieldErrors[0]);
      } else {
        // Remove error class
        field.classList.remove('error');
        this.clearFieldError(field);
      }
    });

    return { isValid, errors };
  }

  // Show field error
  static showFieldError(field, message) {
    this.clearFieldError(field);
    
    const errorDiv = document.createElement('div');
    errorDiv.className = 'field-error';
    errorDiv.style.color = '#e74c3c';
    errorDiv.style.fontSize = '0.85rem';
    errorDiv.style.marginTop = '0.25rem';
    errorDiv.textContent = message;
    
    field.parentNode.appendChild(errorDiv);
  }

  // Clear field error
  static clearFieldError(field) {
    const existingError = field.parentNode.querySelector('.field-error');
    if (existingError) {
      existingError.remove();
    }
  }

  // Clear all form errors
  static clearFormErrors(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.querySelectorAll('.error').forEach(field => {
      field.classList.remove('error');
    });

    form.querySelectorAll('.field-error').forEach(error => {
      error.remove();
    });
  }

  // Sanitize input
  static sanitize(input) {
    const div = document.createElement('div');
    div.textContent = input;
    return div.innerHTML;
  }

  // Sanitize HTML
  static sanitizeHTML(html) {
    const temp = document.createElement('div');
    temp.textContent = html;
    return temp.innerHTML;
  }
}

// Real-time validation
function setupRealtimeValidation(formId, validationRules) {
  const form = document.getElementById(formId);
  if (!form) return;

  Object.keys(validationRules).forEach(fieldName => {
    const field = form.querySelector(`[name="${fieldName}"]`);
    if (!field) return;

    field.addEventListener('blur', () => {
      const errors = Validator.validateField(field.value, validationRules[fieldName]);
      
      if (errors.length > 0) {
        field.classList.add('error');
        Validator.showFieldError(field, errors[0]);
      } else {
        field.classList.remove('error');
        Validator.clearFieldError(field);
      }
    });

    field.addEventListener('input', () => {
      if (field.classList.contains('error')) {
        const errors = Validator.validateField(field.value, validationRules[fieldName]);
        if (errors.length === 0) {
          field.classList.remove('error');
          Validator.clearFieldError(field);
        }
      }
    });
  });
}

// Export
if (typeof window !== 'undefined') {
  window.Validator = Validator;
  window.setupRealtimeValidation = setupRealtimeValidation;
}
