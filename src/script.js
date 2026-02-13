document.addEventListener('DOMContentLoaded', function() {

    const registerForm = document.getElementById('registerForm');
    const registerBtn = document.getElementById('registerBtn');

    document.getElementById('firstName').addEventListener('input', function() {
        this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
        validateField('firstName');
    });

    document.getElementById('middleName').addEventListener('input', function() {
        this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
    });

    document.getElementById('lastName').addEventListener('input', function() {
        this.value = this.value.replace(/[^a-zA-Z\s]/g, '');
        validateField('lastName');
    });

    document.getElementById('phone').addEventListener('input', function() {
        this.value = this.value.replace(/\D/g, '').slice(0, 11);
        validateField('phone');
    });
    document.getElementById('email').addEventListener('input', function () {
    validateField('email');
    
    });

    document.getElementById('gender').addEventListener('change', function () {
        validateField('gender');
    });

    document.getElementById('homeAddress').addEventListener('input', function () {
        validateField('homeAddress');
    });


    document.getElementById('dob').addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');

        if (value.length > 2 && value.length <= 4) {
            value = value.replace(/(\d{2})(\d{1,2})/, '$1/$2');
        } else if (value.length > 4) {
            value = value.replace(/(\d{2})(\d{2})(\d{1,4})/, '$1/$2/$3');
        }

        e.target.value = value;
        validateField('dob');
    });

    document.getElementById('username').addEventListener('input', () => validateField('username'));
    document.getElementById('password').addEventListener('input', () => {
        validateField('password');
        validateField('confirmPassword');
    });
    document.getElementById('confirmPassword').addEventListener('input', () => validateField('confirmPassword'));
    document.getElementById('terms').addEventListener('change', function () {
    if (this.checked) hideError('termsError');
});


    function togglePassword(fieldId, toggleId) {
        const field = document.getElementById(fieldId);
        const icon = document.querySelector(`#${toggleId} i`);
        if (field.type === 'password') {
            field.type = 'text';
            icon.classList.replace('fa-eye-slash', 'fa-eye');
        } else {
            field.type = 'password';
            icon.classList.replace('fa-eye', 'fa-eye-slash');
        }
    }

    document.getElementById('togglePassword').onclick =
        () => togglePassword('password', 'togglePassword');

    document.getElementById('toggleConfirmPassword').onclick =
        () => togglePassword('confirmPassword', 'toggleConfirmPassword');


    function validateField(fieldId) {
        const field = document.getElementById(fieldId);
        const errorElement = document.getElementById(`${fieldId}Error`);
        if (!field || !errorElement) return true;

        const value = field.value.trim();
        let isValid = false;

        switch(fieldId) {
            case 'firstName':
            case 'lastName':
                isValid = /^[a-zA-Z\s]{2,}$/.test(value);
                break;

            case 'username':
                isValid = /^[A-Za-z0-9!@#$%^&*()_\-+=.]{5,15}$/.test(value);
                break;


            case 'phone':
                isValid = /^\d{11}$/.test(value);
                break;

            case 'email':
                isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                break;

            case 'gender':
                isValid = value !== '';
                break;

            case 'dob':
                isValid = validateDateOfBirth(value);
                break;

            case 'homeAddress':
                isValid = value !== '';
                break;

            case 'password':
                isValid = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=.]).{8,20}$/.test(value);
                break;


            case 'confirmPassword':
                isValid = value === document.getElementById('password').value && value !== '';
                break;
        }

        if (value === '') {
            field.classList.remove('is-valid', 'is-invalid');
            hideError(`${fieldId}Error`);
        } else if (isValid) {
            field.classList.add('is-valid');
            field.classList.remove('is-invalid');
            hideError(`${fieldId}Error`);
        } else {
            field.classList.add('is-invalid');
            field.classList.remove('is-valid');
            showError(`${fieldId}Error`);
        }

        return isValid;
    }

    function validateDateOfBirth(value) {
        const regex = /^(0[1-9]|1[0-2])\/(0[1-9]|[12]\d|3[01])\/\d{4}$/;
        if (!regex.test(value)) return false;

        const [month, day, year] = value.split('/').map(Number);
        const inputDate = new Date(year, month - 1, day);
        const today = new Date();

        return inputDate <= today &&
               inputDate.getMonth() === month - 1 &&
               inputDate.getDate() === day;
    }

    function showError(id) {
        document.getElementById(id).classList.add('show');
    }

    function hideError(id) {
        document.getElementById(id).classList.remove('show');
    }


    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const requiredFields = [
            'firstName','lastName','username','gender',
            'dob','email','phone','homeAddress',
            'password','confirmPassword'
        ];

        let allValid = true;

        requiredFields.forEach(id => {
            if (!validateField(id)) allValid = false;
        });

        if (!document.getElementById('terms').checked) {
            showError('termsError');
            allValid = false;
        }

        if (!allValid) {
            alert("Please correct the highlighted fields.");
            return;
        }

        registerBtn.disabled = true;
        registerBtn.innerHTML =
            '<i class="fas fa-spinner fa-spin"></i> Processing...';

        setTimeout(() => {
            alert("Registration successfully processed.");

            registerForm.reset();
            document.querySelectorAll('.is-valid, .is-invalid')
                .forEach(el => el.classList.remove('is-valid','is-invalid'));

            registerBtn.disabled = false;
            registerBtn.innerHTML =
                '<i class="fas fa-user-plus"></i> Register Account';
        }, 1200);
    });

});
