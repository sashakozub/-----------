document.addEventListener('DOMContentLoaded', () => {

    const calcButtons = document.querySelectorAll('.calc-btn');

    calcButtons.forEach(button => {
        button.addEventListener('click', () => {
            window.location.href = '../index.html#calculator';
        });
    });

});