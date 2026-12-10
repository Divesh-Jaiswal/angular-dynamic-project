import { Pipe, PipeTransform } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { REGEX } from 'src/app/constants/validators';

@Pipe({
  name: 'errorMessage',
  standalone: true,
  pure: false
})
export class ErrorMessagePipe implements PipeTransform {
  transform(
    form: FormGroup,
    control: string,
    label: string,
    isTypeSelect: boolean = false
  ): string {
    if (form.get(control)?.touched || form.get(control)?.invalid) {
      const errors = form.get(control)?.errors;
      if (errors?.hasOwnProperty('required')) {
        return `Please ${isTypeSelect ? 'select' : 'enter'} the ${label}.`;
      } else if (errors?.hasOwnProperty('minlength')) {
        return `Minimum ${errors['minlength'].requiredLength} characters required.`;
      } else if (errors?.hasOwnProperty('maxlength')) {
        return `Maximum ${errors['maxlength'].requiredLength} characters required.`;
      } else if (errors?.hasOwnProperty('email')) {
        return `Invalid Email Address`;
      } else if (errors?.hasOwnProperty('min')) {
        return `${label} should be greater than ${errors['min'].min}`;
      } else if (errors?.hasOwnProperty('max')) {
        return `${label} should be less than ${errors['max'].max}`;
      } else if (errors?.hasOwnProperty('pattern')) {
        if (
          control === 'password' ||
          control === 'confirmPassword' ||
          control === 'oldPassword'
        ) {
          return `Invalid ${label}, ${label} must include 7 characters, at-least one upper case letter, one lower case letter and one numeric digit.`;
        } else {
          let pattern = errors['pattern'].requiredPattern;
          return this.PATTERN_ERRORS(pattern, label);
        }
      } else if (errors?.hasOwnProperty('passwordNotMatch')) {
        return 'Password & Confirm Password do not match';
      }  else if (errors?.hasOwnProperty('emailNotRegisteredForLogin')) {
        return `Seems like the Email is not registered with us. Please try to login using another Email.`;
      } else if (errors?.hasOwnProperty('emailNotRegistered')) {
        return 'Seems like the Email is not registered with us. Please try setting your password using another Email.';
      } else if (errors?.hasOwnProperty('invalidPassword')) {
        return `Email & password does not match, please try using another credentials.`;
      }
    }
    return '';
  }

  PATTERN_ERRORS(pattern: any, key: string) {
    let comment: any;
    if (pattern == REGEX.EMAIL) {
      comment = `Invalid ${key}.`;
    } else if (pattern == REGEX.PASSWORD) {
      comment = `${key} can not contain blank spaces`;
    } else if (pattern == REGEX.NAME) {
      comment = `Please enter a valid ${key}`;
    } else if (pattern == REGEX.NUMBER) {
      comment = `${key} can contain only digits`;
    }
    return comment;
  }
}
